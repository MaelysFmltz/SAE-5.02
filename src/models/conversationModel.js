/**
 * Modèle Conversation
 * Accès direct à la base pour la table Conversation :
 * création, recherche d'une conversation à 2 déjà existante,
 * liste des conversations d'un utilisateur, gestion des membres.
 *
 * @module models/conversationModel
 */

const db = require('../config/database');

/**
 * Crée une conversation vide (sans membres) et retourne son id
 *
 * @param {string|null} [titreGroupe=null] Titre du groupe, ou null pour une conversation à 2
 * @returns {number} L'identifiant de la conversation créée
 */
function createConversation(titreGroupe = null) {
  const info = db.prepare(
    'INSERT INTO Conversation (titreGroupe) VALUES (?)'
  ).run(titreGroupe);
  return info.lastInsertRowid;
}

/**
 * Cherche une conversation à 2 (sans titre de groupe) qui contient EXACTEMENT
 * ces deux utilisateurs, ni plus ni moins. Sert à éviter de dupliquer une
 * conversation privée déjà existante entre deux personnes.
 *
 * @param {number} idUserA Premier utilisateur
 * @param {number} idUserB Second utilisateur
 * @returns {Object|undefined} { idConversation } si elle existe, sinon undefined
 */
function findDirectConversationBetween(idUserA, idUserB) {
  const query = `
    SELECT c.idConversation
    FROM Conversation c
    JOIN ConversationMembre cm ON cm.idConversation = c.idConversation
    WHERE c.titreGroupe IS NULL
    GROUP BY c.idConversation
    HAVING COUNT(DISTINCT cm.idUser) = 2
       AND SUM(CASE WHEN cm.idUser IN (?, ?) THEN 1 ELSE 0 END) = 2
  `;
  return db.prepare(query).get(idUserA, idUserB);
}

/**
 * Liste les conversations d'un utilisateur, avec un aperçu du dernier message.
 * Pour une conversation à 2 (sans titre de groupe), inclut le pseudo de
 * l'autre membre (autrePseudo) pour l'affichage.
 *
 * - nonLu : message(s) reçus après le marque-page de lecture de CE membre
 *   (idDernierMessageLu), pas le flag global Message.lu partagé par tout le groupe.
 * - Les messages effacés par ce membre (idMessageMasqueJusqua) sont ignorés.
 * - Les conversations masquées (« supprimées de sa liste ») sont exclues,
 *   sauf si options.inclureMasquees est vrai.
 *
 * @param {number} idUser Utilisateur dont on veut la liste
 * @param {Object} [options] Options
 * @param {boolean} [options.inclureMasquees=false] Inclure les conversations masquées
 * @returns {Object[]} Les conversations, la plus récemment active en premier
 */
function getConversationsForUser(idUser, options = {}) {
  const inclureMasquees = options.inclureMasquees === true;
  const query = `
    SELECT
      c.idConversation,
      c.titreGroupe,
      c.dateCreation,
      cm.masquee,
      m.contenu   AS dernierMessage,
      m.supprime  AS dernierMessageSupprime,
      m.dateEnvoi AS dateDernierMessage,
      (
        SELECT u2.pseudo
        FROM ConversationMembre cm2
        JOIN Utilisateur u2 ON u2.idUser = cm2.idUser
        WHERE cm2.idConversation = c.idConversation
          AND cm2.idUser != ?
        LIMIT 1
      ) AS autrePseudo,
      (
        SELECT am.nomMedia
        FROM ConversationMembre cm3
        JOIN Profil ap ON ap.idUser = cm3.idUser
        JOIN Media am ON am.idMedia = ap.idMedia
        WHERE cm3.idConversation = c.idConversation
          AND cm3.idUser != ?
        LIMIT 1
      ) AS autreAvatarNomMedia,
      EXISTS (
        SELECT 1 FROM Message m2
        WHERE m2.idConversation = c.idConversation
          AND m2.idUser != ?
          AND m2.idMessage > cm.idDernierMessageLu
          AND m2.idMessage > cm.idMessageMasqueJusqua
      ) AS nonLu
    FROM Conversation c
    JOIN ConversationMembre cm ON cm.idConversation = c.idConversation
    LEFT JOIN Message m ON m.idMessage = (
      SELECT idMessage FROM Message
      WHERE idConversation = c.idConversation
        AND idMessage > cm.idMessageMasqueJusqua
      ORDER BY dateEnvoi DESC, idMessage DESC
      LIMIT 1
    )
    WHERE cm.idUser = ?
      ${inclureMasquees ? '' : 'AND cm.masquee = 0'}
    ORDER BY dateDernierMessage DESC, c.dateCreation DESC
  `;
  return db.prepare(query).all(idUser, idUser, idUser, idUser);
}

/**
 * Récupère une conversation par son id (sans les membres)
 *
 * @param {number} idConversation Identifiant de la conversation
 * @returns {Object|undefined} { idConversation, titreGroupe, dateCreation } ou undefined
 */
function getConversationById(idConversation) {
  return db.prepare(
    'SELECT idConversation, titreGroupe, dateCreation FROM Conversation WHERE idConversation = ?'
  ).get(idConversation);
}

/**
 * Met à jour le titre d'une conversation de groupe
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {string} titreGroupe Nouveau titre (déjà nettoyé)
 * @returns {Object} Résultat better-sqlite3
 */
function updateTitre(idConversation, titreGroupe) {
  return db.prepare(
    'UPDATE Conversation SET titreGroupe = ? WHERE idConversation = ?'
  ).run(titreGroupe, idConversation);
}

/**
 * Récupère les membres (pseudo + statut de créateur/chef inclus) d'une conversation
 *
 * @param {number} idConversation Identifiant de la conversation
 * @returns {Object[]} Membres { idUser, pseudo, estCreateur }, le chef en premier
 */
function getMembers(idConversation) {
  const query = `
    SELECT u.idUser, u.pseudo, cm.estCreateur
    FROM ConversationMembre cm
    JOIN Utilisateur u ON u.idUser = cm.idUser
    WHERE cm.idConversation = ?
    ORDER BY cm.estCreateur DESC, u.pseudo ASC
  `;
  return db.prepare(query).all(idConversation);
}

/**
 * Supprime définitivement une conversation (cascade sur ConversationMembre
 * et Message via ON DELETE CASCADE)
 *
 * @param {number} idConversation Identifiant de la conversation
 * @returns {Object} Résultat better-sqlite3
 */
function deleteConversation(idConversation) {
  return db.prepare(
    'DELETE FROM Conversation WHERE idConversation = ?'
  ).run(idConversation);
}

/**
 * Vérifie qu'un utilisateur fait bien partie d'une conversation
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Identifiant de l'utilisateur
 * @returns {boolean} true si l'utilisateur est membre
 */
function isMember(idConversation, idUser) {
  const row = db.prepare(
    'SELECT 1 FROM ConversationMembre WHERE idConversation = ? AND idUser = ?'
  ).get(idConversation, idUser);
  return !!row;
}

/**
 * Vérifie qu'un utilisateur est le créateur/chef d'une conversation de groupe
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Identifiant de l'utilisateur
 * @returns {boolean} true si l'utilisateur est le chef du groupe
 */
function isCreateur(idConversation, idUser) {
  const row = db.prepare(
    'SELECT 1 FROM ConversationMembre WHERE idConversation = ? AND idUser = ? AND estCreateur = 1'
  ).get(idConversation, idUser);
  return !!row;
}

module.exports = {
  createConversation,
  findDirectConversationBetween,
  getConversationsForUser,
  getConversationById,
  updateTitre,
  deleteConversation,
  getMembers,
  isMember,
  isCreateur
};