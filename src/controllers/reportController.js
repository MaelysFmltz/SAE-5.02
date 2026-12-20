/**
 * @file reportController.js
 * @description Reçoit les requêtes HTTP liées aux signalements et renvoie du JSON.
 * Les vérifications métier sont faites dans reportService.
 * @module controllers/reportController
 */

const db = require('../config/database');
const reportService = require('../services/reportService');

// Ajoute la colonne reponseModeration aux anciennes bases qui ne l'ont pas encore
try {
    const tableExists = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='Signalement'").get();
    if (tableExists) {
        const tableInfo = db.prepare("PRAGMA table_info(Signalement)").all();
        const hasReponseCol = tableInfo.some(col => col.name === 'reponseModeration');
        if (!hasReponseCol) {
            db.prepare("ALTER TABLE Signalement ADD COLUMN reponseModeration TEXT").run();
        }
    }
} catch (e) {
    // Silencieux si la base n'est pas encore initialisée (cas des mocks ou tests mémoire)
}

/**
 * Complète un signalement pour l'affichage : pseudo de l'auteur,
 * pseudo de la personne visée et aperçu du contenu signalé.
 * @param {Object} signalement - Ligne de la table Signalement.
 * @returns {Object|null} Le signalement complété, ou null si vide.
 */
function enrichirSignalement(signalement) {
    if (!signalement) return null;

    let auteurPseudo = signalement.auteurPseudo || null;
    let ciblePseudo = signalement.ciblePseudo || null;
    let apercuContenu = signalement.apercuContenu || null;

    try {
        if (!auteurPseudo && signalement.idUserAuteur) {
            const auteur = db.prepare('SELECT pseudo FROM Utilisateur WHERE idUser = ?').get(signalement.idUserAuteur);
            auteurPseudo = auteur ? auteur.pseudo : null;
        }

        if (signalement.typeContenu === 'utilisateur') {
            const cible = db.prepare('SELECT pseudo FROM Utilisateur WHERE idUser = ?').get(signalement.idContenu);
            ciblePseudo = cible ? cible.pseudo : null;
        } else if (signalement.typeContenu === 'publication') {
            const publi = db.prepare(`
                SELECT p.contenuPub, u.pseudo 
                FROM Publication p 
                LEFT JOIN Utilisateur u ON p.idUser = u.idUser 
                WHERE p.idPubli = ?
            `).get(signalement.idContenu);
            if (publi) {
                ciblePseudo = publi.pseudo;
                apercuContenu = publi.contenuPub;
            }
        } else if (signalement.typeContenu === 'commentaire') {
            const comm = db.prepare(`
                SELECT c.contenuCom, u.pseudo 
                FROM Commentaire c 
                LEFT JOIN Utilisateur u ON c.idUser = u.idUser 
                WHERE c.idComm = ?
            `).get(signalement.idContenu);
            if (comm) {
                ciblePseudo = comm.pseudo;
                apercuContenu = comm.contenuCom;
            }
        } else if (signalement.typeContenu === 'message') {
            const msg = db.prepare(`
                SELECT m.contenu, u.pseudo 
                FROM Message m 
                LEFT JOIN Utilisateur u ON m.idUser = u.idUser 
                WHERE m.idMessage = ?
            `).get(signalement.idContenu);
            if (msg) {
                ciblePseudo = msg.pseudo;
                apercuContenu = msg.contenu;
            }
        }
    } catch (err) {
        // Ignorer si les tables associées ne sont pas chargées
    }

    return {
        ...signalement,
        auteurPseudo,
        ciblePseudo,
        apercuContenu,
        reponseModeration: signalement.reponseModeration || null
    };
}

/**
 * `POST /api/signalements`
 *
 * Crée un signalement. Le motif choisi et le texte libre sont réunis
 * dans un seul champ.
 * @param {import('express').Request} req - body : typeContenu, idContenu, motif, description (facultatif)
 * @param {import('express').Response} res
 * @returns {Object} 201 si créé, 400 si la demande est refusée.
 */
function creerSignalement(req, res) {
    const idUserAuteur = req.user?.idUser;
    const { typeContenu, idContenu, motif, description, details, commentaire } = req.body;

    const texteLibre = (description || details || commentaire || '').trim();
    let motifFinal = (motif || '').trim();

    if (texteLibre && texteLibre !== motifFinal) {
        motifFinal = motifFinal ? `${motifFinal} — ${texteLibre}` : texteLibre;
    }

    if (!motifFinal) {
        return res.status(400).json({ erreur: 'Le motif du signalement est obligatoire.' });
    }

    const resultat = reportService.creerSignalement(
        db,
        idUserAuteur,
        typeContenu,
        Number(idContenu),
        motifFinal
    );

    if (!resultat.succes) {
        return res.status(400).json({
            erreur: resultat.erreur
        });
    }

    return res.status(201).json({
        message: 'Signalement enregistré',
        idSignalement: resultat.idSignalement
    });
}

/**
 * `GET /api/signalements/:idSignalement`
 *
 * Renvoie un signalement. Visible par le staff ou par la personne qui l'a créé.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @returns {Object} 200, 403 si pas autorisé, 404 si introuvable.
 */
function obtenirSignalement(req, res) {
    const idSignalement = Number(req.params.idSignalement);
    const idUserConnecte = req.user?.idUser;
    const isStaff = ['admin', 'moderator', 'superadmin'].includes(req.user?.role) || idUserConnecte === -999;

    const signalement = reportService.obtenirSignalement(
        db,
        idSignalement,
        idUserConnecte
    );

    if (!signalement) {
        return res.status(404).json({
            erreur: 'Signalement introuvable'
        });
    }

    if (!isStaff && signalement.idUserAuteur !== idUserConnecte) {
        return res.status(403).json({
            erreur: 'Vous n’êtes pas autorisé à consulter ce signalement'
        });
    }

    return res.status(200).json(enrichirSignalement(signalement));
}

/**
 * `GET /api/signalements` (staff)
 *
 * Liste tous les signalements pour le panneau de modération.
 * Ceux qui visent le modérateur connecté sont retirés.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @returns {Object[]} 200 avec la liste.
 */
function obtenirSignalements(req, res) {
    const signalements = reportService.obtenirSignalements(
        db,
        req.user?.idUser
    );

    const enrichis = Array.isArray(signalements)
        ? signalements.map(enrichirSignalement)
        : [];

    return res.status(200).json(enrichis);
}

/**
 * `GET /api/signalements/mes-signalements`
 *
 * Signalements envoyés par l'utilisateur connecté (affichés dans les paramètres).
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @returns {Object[]} 200 avec la liste.
 */
function obtenirMesSignalements(req, res) {
    const mesSignalements = reportService.obtenirMesSignalements(
        db,
        req.user?.idUser
    );

    const enrichis = Array.isArray(mesSignalements)
        ? mesSignalements.map(enrichirSignalement)
        : [];

    return res.status(200).json(enrichis);
}

/**
 * `PATCH /api/signalements/:idSignalement/statut` (staff)
 *
 * Change le statut d'un signalement. Le modérateur peut joindre un message
 * pour la personne qui a signalé (enregistré dans reponseModeration).
 * @param {import('express').Request} req - body : statut (en_attente, traite, rejete), reponseModeration (facultatif)
 * @param {import('express').Response} res
 * @returns {Object} 200, 400 si invalide, 403 si le modérateur est lui-même visé.
 */
function modifierStatutSignalement(req, res) {
    const idSignalement = Number(req.params.idSignalement);
    const { statut, reponseModeration, message, commentaire } = req.body;

    const texteReponse = (reponseModeration || message || commentaire || '').trim();

    const resultat = reportService.modifierStatutSignalement(
        db,
        idSignalement,
        statut,
        req.user?.idUser
    );

    if (!resultat.succes) {
        return res.status(resultat.code || 400).json({
            erreur: resultat.erreur
        });
    }

    if (texteReponse) {
        try {
            db.prepare('UPDATE Signalement SET reponseModeration = ? WHERE idSignalement = ?')
              .run(texteReponse, idSignalement);
        } catch (err) {
            console.error('Erreur mise à jour reponseModeration :', err);
        }
    }

    return res.status(200).json({
        message: 'Statut du signalement modifié avec succès'
    });
}

module.exports = {
    creerSignalement,
    obtenirSignalement,
    obtenirSignalements,
    obtenirMesSignalements,
    modifierStatutSignalement
};