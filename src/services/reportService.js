/**
 * @file reportService.js
 * @description Règles métier des signalements : vérifications avant création,
 * filtrage pour les modérateurs et changement de statut.
 * Les fonctions renvoient un objet `{ succes, erreur }` au lieu de lever une erreur.
 * @module services/reportService
 */

const reportModel = require('../models/reportModel');

/**
 * Types de contenu qu'on peut signaler.
 * @constant {string[]}
 */
const TYPES_CONTENU_AUTORISES = [
    'publication',
    'commentaire',
    'utilisateur',
    'media',
    'message'
];

/**
 * Vérifie la demande puis enregistre le signalement.
 *
 * Refusé si : type inconnu, motif vide ou de plus de 500 caractères,
 * contenu déjà signalé par la même personne, contenu introuvable,
 * ou message d'une conversation dont on ne fait pas partie.
 * @param {import('better-sqlite3').Database} db
 * @param {number} idUserAuteur - Utilisateur qui signale.
 * @param {string} typeContenu - publication, commentaire, utilisateur, media ou message.
 * @param {number} idContenu - Id du contenu signalé.
 * @param {string} motif - Raison du signalement.
 * @returns {{succes: boolean, idSignalement?: number, erreur?: string}}
 */
function creerSignalement(db, idUserAuteur, typeContenu, idContenu, motif) {
    if (!Number.isInteger(idUserAuteur) || idUserAuteur <= 0) {
        return {
            succes: false,
            erreur: 'Utilisateur invalide'
        };
    }

    if (!TYPES_CONTENU_AUTORISES.includes(typeContenu)) {
        return {
            succes: false,
            erreur: 'Type de contenu invalide'
        };
    }

    if (!Number.isInteger(idContenu) || idContenu <= 0) {
        return {
            succes: false,
            erreur: 'Identifiant du contenu invalide'
        };
    }

    if (typeof motif !== 'string' || motif.trim() === '') {
        return {
            succes: false,
            erreur: 'Le motif est obligatoire'
        };
    }

    const motifNettoye = motif.trim();

    if (motifNettoye.length > 500) {
        return {
            succes: false,
            erreur: 'Le motif ne doit pas dépasser 500 caractères'
        };
    }

    const utilisateur = db.prepare(`
        SELECT idUser
        FROM Utilisateur
        WHERE idUser = ?
    `).get(idUserAuteur);

    if (!utilisateur) {
        return {
            succes: false,
            erreur: 'Utilisateur introuvable'
        };
    }

    const signalementExistant = reportModel.trouverSignalementExistant(
        db,
        idUserAuteur,
        typeContenu,
        idContenu
    );

    if (signalementExistant) {
        return {
            succes: false,
            erreur: 'Ce contenu a déjà été signalé par cet utilisateur'
        };
    }

    // Vérification de l'existence de l'entité signalée
    if (typeContenu === 'publication') {
        const publication = db.prepare('SELECT idPubli FROM Publication WHERE idPubli = ?').get(idContenu);
        if (!publication) {
            return { succes: false, erreur: 'Publication introuvable' };
        }
    }

    if (typeContenu === 'commentaire') {
        const commentaire = db.prepare('SELECT idComm FROM Commentaire WHERE idComm = ?').get(idContenu);
        if (!commentaire) {
            return { succes: false, erreur: 'Commentaire introuvable' };
        }
    }

    if (typeContenu === 'utilisateur') {
        const utilisateurSignale = db.prepare('SELECT idUser FROM Utilisateur WHERE idUser = ?').get(idContenu);
        if (!utilisateurSignale) {
            return { succes: false, erreur: 'Utilisateur introuvable' };
        }
    }

    if (typeContenu === 'media') {
        const media = db.prepare('SELECT idMedia FROM Media WHERE idMedia = ?').get(idContenu);
        if (!media) {
            return { succes: false, erreur: 'Media introuvable' };
        }
    }

    if (typeContenu === 'message') {
        const message = db.prepare('SELECT idMessage, idConversation FROM Message WHERE idMessage = ?').get(idContenu);
        if (!message) {
            return { succes: false, erreur: 'Message introuvable' };
        }

        const estMembreConversation = db.prepare(`
            SELECT 1 FROM ConversationMembre
            WHERE idConversation = ? AND idUser = ?
        `).get(message.idConversation, idUserAuteur);

        if (!estMembreConversation) {
            return { succes: false, erreur: 'Vous ne pouvez signaler que les messages de vos propres conversations' };
        }
    }

    const idSignalement = reportModel.creerSignalement(
        db,
        idUserAuteur,
        typeContenu,
        idContenu,
        motifNettoye
    );

    return {
        succes: true,
        idSignalement
    };
}

/**
 * Retrouve l'auteur du contenu signalé.
 * @param {import('better-sqlite3').Database} db
 * @param {string} typeContenu
 * @param {number} idContenu
 * @returns {{idUser: number}|null} null si l'auteur est introuvable.
 */
function obtenirUtilisateurCible(db, typeContenu, idContenu) {
    const idUser = reportModel.trouverAuteurContenu(db, typeContenu, idContenu);
    return idUser ? { idUser } : null;
}

/**
 * Renvoie un signalement, sauf s'il vise l'utilisateur connecté :
 * un modérateur ne doit pas voir les signalements qui le concernent.
 * @param {import('better-sqlite3').Database} db
 * @param {number} idSignalement
 * @param {number} idUserConnecte
 * @returns {Object|null}
 */
function obtenirSignalement(db, idSignalement, idUserConnecte) {
    if (!Number.isInteger(idSignalement) || idSignalement <= 0) {
        return null;
    }

    const signalement = reportModel.trouverSignalementParId(db, idSignalement);
    if (!signalement) {
        return null;
    }

    const utilisateurCible = obtenirUtilisateurCible(
        db,
        signalement.typeContenu,
        signalement.idContenu
    );

    if (utilisateurCible && utilisateurCible.idUser === idUserConnecte) {
        return null;
    }

    return signalement;
}

/**
 * Tous les signalements, sans ceux qui visent l'utilisateur connecté.
 * @param {import('better-sqlite3').Database} db
 * @param {number} idUserConnecte
 * @returns {Object[]}
 */
function obtenirSignalements(db, idUserConnecte) {
    const signalements = reportModel.trouverSignalements(db);

    return signalements.filter((signalement) => {
        const utilisateurCible = obtenirUtilisateurCible(
            db,
            signalement.typeContenu,
            signalement.idContenu
        );

        return !utilisateurCible || utilisateurCible.idUser !== idUserConnecte;
    });
}

/**
 * Signalements créés par un utilisateur.
 * @param {import('better-sqlite3').Database} db
 * @param {number} idUserConnecte
 * @returns {Object[]} Liste vide si l'id n'est pas valide.
 */
function obtenirMesSignalements(db, idUserConnecte) {
    if (!Number.isInteger(idUserConnecte) || idUserConnecte <= 0) {
        return [];
    }
    return reportModel.trouverSignalementsParAuteur(db, idUserConnecte);
}

/**
 * Change le statut d'un signalement.
 * Refusé (code 403) si le modérateur est lui-même visé par le signalement.
 * @param {import('better-sqlite3').Database} db
 * @param {number} idSignalement
 * @param {string} statut - en_attente, traite ou rejete.
 * @param {number} idUserConnecte - Modérateur qui traite le signalement.
 * @returns {{succes: boolean, erreur?: string, code?: number}}
 */
function modifierStatutSignalement(db, idSignalement, statut, idUserConnecte) {
    const STATUTS_AUTORISES = ['traite', 'rejete', 'en_attente'];

    if (!Number.isInteger(idSignalement) || idSignalement <= 0) {
        return {
            succes: false,
            erreur: 'Identifiant du signalement invalide'
        };
    }

    if (!STATUTS_AUTORISES.includes(statut)) {
        return {
            succes: false,
            erreur: 'Statut invalide'
        };
    }

    const signalement = reportModel.trouverSignalementParId(db, idSignalement);
    if (!signalement) {
        return {
            succes: false,
            erreur: 'Signalement introuvable'
        };
    }

    const utilisateurCible = obtenirUtilisateurCible(
        db,
        signalement.typeContenu,
        signalement.idContenu
    );

    if (utilisateurCible && utilisateurCible.idUser === idUserConnecte) {
        return {
            succes: false,
            erreur: 'Vous ne pouvez pas traiter un signalement qui vous concerne',
            code: 403
        };
    }

    reportModel.modifierStatutSignalement(
        db,
        idSignalement,
        statut,
        idUserConnecte
    );

    return {
        succes: true
    };
}

module.exports = {
    creerSignalement,
    obtenirSignalement,
    obtenirSignalements,
    obtenirMesSignalements,
    modifierStatutSignalement,
    obtenirUtilisateurCible
};