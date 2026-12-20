/**
 * @file reportModel.js
 * @description Requêtes SQL sur la table Signalement.
 * Certaines fonctions vérifient d'abord les colonnes présentes,
 * pour rester compatibles avec les anciennes bases.
 * @module models/reportModel
 */

/**
 * Vérifie si une colonne existe dans une table.
 * @param {import('better-sqlite3').Database} db
 * @param {string} table
 * @param {string} nomColonne
 * @returns {boolean}
 */
function colonneExiste(db, table, nomColonne) {
    try {
        const colonnes = db.prepare(`PRAGMA table_info(${table})`).all();
        return colonnes.some(c => c.name === nomColonne);
    } catch {
        return false;
    }
}

/**
 * Enregistre un signalement, quel que soit le type de contenu.
 * @param {import('better-sqlite3').Database} db
 * @param {number} idUserAuteur
 * @param {string} typeContenu
 * @param {number} idContenu
 * @param {string} motif
 * @returns {number|bigint} Id du signalement créé.
 */
function creerSignalement(db, idUserAuteur, typeContenu, idContenu, motif) {
    const requete = db.prepare(`
        INSERT INTO Signalement (
            idUserAuteur,
            typeContenu,
            idContenu,
            motif
        )
        VALUES (?, ?, ?, ?)
    `);

    const resultat = requete.run(
        idUserAuteur,
        typeContenu,
        idContenu,
        motif
    );

    return resultat.lastInsertRowid;
}

/**
 * Signalement par son id, avec le pseudo de son auteur.
 * @param {import('better-sqlite3').Database} db
 * @param {number} idSignalement
 * @returns {Object|undefined}
 */
function trouverSignalementParId(db, idSignalement) {
    const avecPseudo = colonneExiste(db, 'Utilisateur', 'pseudo');

    if (avecPseudo) {
        return db.prepare(`
            SELECT
                s.*,
                u.pseudo AS auteurPseudo
            FROM Signalement s
            LEFT JOIN Utilisateur u ON s.idUserAuteur = u.idUser
            WHERE s.idSignalement = ?
        `).get(idSignalement);
    }

    return db.prepare(`
        SELECT *
        FROM Signalement
        WHERE idSignalement = ?
    `).get(idSignalement);
}

/**
 * Tous les signalements : ceux en attente d'abord, puis du plus récent au plus ancien.
 * @param {import('better-sqlite3').Database} db
 * @returns {Object[]}
 */
function trouverSignalements(db) {
    const avecPseudo = colonneExiste(db, 'Utilisateur', 'pseudo');

    if (avecPseudo) {
        return db.prepare(`
            SELECT
                s.*,
                u.pseudo AS auteurPseudo
            FROM Signalement s
            LEFT JOIN Utilisateur u ON s.idUserAuteur = u.idUser
            ORDER BY 
                CASE s.statut 
                    WHEN 'en_attente' THEN 1 
                    ELSE 2 
                END,
                s.dateSignalement DESC
        `).all();
    }

    return db.prepare(`
        SELECT *
        FROM Signalement
        ORDER BY 
            CASE statut 
                WHEN 'en_attente' THEN 1 
                ELSE 2 
            END,
            dateSignalement DESC
    `).all();
}

/**
 * Signalements créés par un utilisateur, du plus récent au plus ancien.
 * @param {import('better-sqlite3').Database} db
 * @param {number} idUserAuteur
 * @returns {Object[]}
 */
function trouverSignalementsParAuteur(db, idUserAuteur) {
    return db.prepare(`
        SELECT *
        FROM Signalement
        WHERE idUserAuteur = ?
        ORDER BY dateSignalement DESC
    `).all(idUserAuteur);
}

/**
 * Cherche si l'utilisateur a déjà signalé ce contenu (évite les doublons).
 * @param {import('better-sqlite3').Database} db
 * @param {number} idUserAuteur
 * @param {string} typeContenu
 * @param {number} idContenu
 * @returns {Object|undefined}
 */
function trouverSignalementExistant(db, idUserAuteur, typeContenu, idContenu) {
    return db.prepare(`
        SELECT idSignalement
        FROM Signalement
        WHERE idUserAuteur = ?
          AND typeContenu = ?
          AND idContenu = ?
    `).get(idUserAuteur, typeContenu, idContenu);
}

/**
 * Met à jour le statut d'un signalement.
 * Si la base a la colonne idModerateur, enregistre aussi qui l'a traité et quand.
 * @param {import('better-sqlite3').Database} db
 * @param {number} idSignalement
 * @param {string} statut
 * @param {number|null} [idModerateur=null]
 * @returns {import('better-sqlite3').RunResult}
 */
function modifierStatutSignalement(db, idSignalement, statut, idModerateur = null) {
    const supporteModerateur = colonneExiste(db, 'Signalement', 'idModerateur');

    if (supporteModerateur && idModerateur !== null) {
        return db.prepare(`
            UPDATE Signalement
            SET statut = ?,
                idModerateur = ?,
                dateTraitement = CURRENT_TIMESTAMP
            WHERE idSignalement = ?
        `).run(statut, idModerateur, idSignalement);
    }

    return db.prepare(`
        UPDATE Signalement
        SET statut = ?
        WHERE idSignalement = ?
    `).run(statut, idSignalement);
}

/**
 * Retrouve l'id de l'auteur du contenu signalé.
 * Pour un message, le nom de la colonne de l'expéditeur est détecté,
 * car il a changé selon les versions de la base.
 * @param {import('better-sqlite3').Database} db
 * @param {string} typeContenu
 * @param {number} idContenu
 * @returns {number|null}
 */
function trouverAuteurContenu(db, typeContenu, idContenu) {
    try {
        switch (typeContenu) {
            case 'publication': {
                const row = db.prepare('SELECT idUser FROM Publication WHERE idPubli = ?').get(idContenu);
                return row ? row.idUser : null;
            }
            case 'commentaire': {
                const row = db.prepare('SELECT idUser FROM Commentaire WHERE idComm = ?').get(idContenu);
                return row ? row.idUser : null;
            }
            case 'utilisateur':
                return idContenu;
            case 'media': {
                const row = db.prepare(`
                    SELECT p.idUser 
                    FROM Media m 
                    JOIN Publication p ON m.idPubli = p.idPubli 
                    WHERE m.idMedia = ?
                `).get(idContenu);
                return row ? row.idUser : null;
            }
            case 'message': {
                // Détection de la colonne d'expéditeur existante dans la table Message
                const colonnes = db.prepare('PRAGMA table_info(Message)').all().map(c => c.name);
                let colNom = null;

                if (colonnes.includes('idUser')) {
                    colNom = 'idUser';
                } else if (colonnes.includes('idUserExpediteur')) {
                    colNom = 'idUserExpediteur';
                } else if (colonnes.includes('idExpediteur')) {
                    colNom = 'idExpediteur';
                }

                if (!colNom) return null;

                const row = db.prepare(`SELECT ${colNom} AS idUser FROM Message WHERE idMessage = ?`).get(idContenu);
                return row ? row.idUser : null;
            }
            default:
                return null;
        }
    } catch (err) {
        console.error(`Erreur lors de la récupération de l'auteur pour ${typeContenu} #${idContenu} :`, err);
        return null;
    }
}

module.exports = {
    creerSignalement,
    trouverSignalementParId,
    trouverSignalements,
    trouverSignalementsParAuteur,
    trouverSignalementExistant,
    modifierStatutSignalement,
    trouverAuteurContenu
};