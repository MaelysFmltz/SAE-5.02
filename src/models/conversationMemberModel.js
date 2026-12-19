/**
 * Modèle ConversationMembre
 * Accès direct à la base pour la table de liaison ConversationMembre :
 * ajout d'un ou plusieurs membres à une conversation existante.
 *
 * @module models/conversationMemberModel
 */

const db = require('../config/database');

/**
 * Ajoute un membre à une conversation
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Utilisateur à ajouter
 * @returns {Object} Résultat better-sqlite3
 */
function addMember(idConversation, idUser) {
  return db.prepare(
    'INSERT INTO ConversationMembre (idConversation, idUser) VALUES (?, ?)'
  ).run(idConversation, idUser);
}

/**
 * Ajoute plusieurs membres d'un coup (utilisé à la création d'un groupe)
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number[]} idUsers Utilisateurs à ajouter
 * @returns {void}
 */
function addMembers(idConversation, idUsers) {
  const stmt = db.prepare(
    'INSERT INTO ConversationMembre (idConversation, idUser) VALUES (?, ?)'
  );
  for (const idUser of idUsers) {
    stmt.run(idConversation, idUser);
  }
}

/**
 * Marque un membre comme créateur/chef de la conversation de groupe
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Futur chef du groupe
 * @returns {Object} Résultat better-sqlite3
 */
function setCreateur(idConversation, idUser) {
  return db.prepare(
    'UPDATE ConversationMembre SET estCreateur = 1 WHERE idConversation = ? AND idUser = ?'
  ).run(idConversation, idUser);
}

/**
 * Retire un membre d'une conversation
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Utilisateur à retirer
 * @returns {Object} Résultat better-sqlite3
 */
function removeMember(idConversation, idUser) {
  return db.prepare(
    'DELETE FROM ConversationMembre WHERE idConversation = ? AND idUser = ?'
  ).run(idConversation, idUser);
}

/**
 * Avance le "marque-page" de lecture d'UN membre : tous les messages actuels de la
 * conversation sont considérés comme lus pour lui seul, pas pour les autres membres.
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Membre qui a lu
 * @returns {Object} Résultat better-sqlite3
 */
function markAsReadForMember(idConversation, idUser) {
  return db.prepare(
    `UPDATE ConversationMembre
     SET idDernierMessageLu = COALESCE(
       (SELECT MAX(idMessage) FROM Message WHERE idConversation = ?), 0)
     WHERE idConversation = ? AND idUser = ?`
  ).run(idConversation, idConversation, idUser);
}

/**
 * Retire la conversation de la liste d'UN membre et efface son historique pour lui seul :
 * les messages actuels ne lui seront plus jamais renvoyés, et ils sont considérés comme lus.
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Membre qui retire la conversation de sa liste
 * @returns {Object} Résultat better-sqlite3
 */
function masquerPourMembre(idConversation, idUser) {
  return db.prepare(
    `UPDATE ConversationMembre
     SET masquee = 1,
         idMessageMasqueJusqua = COALESCE(
           (SELECT MAX(idMessage) FROM Message WHERE idConversation = ?), 0),
         idDernierMessageLu = COALESCE(
           (SELECT MAX(idMessage) FROM Message WHERE idConversation = ?), 0)
     WHERE idConversation = ? AND idUser = ?`
  ).run(idConversation, idConversation, idConversation, idUser);
}

/**
 * Fait réapparaître la conversation dans la liste d'un membre (historique effacé conservé).
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Membre concerné
 * @returns {Object} Résultat better-sqlite3
 */
function afficherPourMembre(idConversation, idUser) {
  return db.prepare(
    'UPDATE ConversationMembre SET masquee = 0 WHERE idConversation = ? AND idUser = ?'
  ).run(idConversation, idUser);
}

/**
 * Un nouveau message fait réapparaître la conversation chez tous ses membres.
 *
 * @param {number} idConversation Identifiant de la conversation
 * @returns {Object} Résultat better-sqlite3
 */
function afficherPourTous(idConversation) {
  return db.prepare(
    'UPDATE ConversationMembre SET masquee = 0 WHERE idConversation = ? AND masquee = 1'
  ).run(idConversation);
}

/**
 * Identifiant du dernier message effacé par ce membre (0 si aucun).
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Membre concerné
 * @returns {number} Id du dernier message effacé, 0 si aucun
 */
function getIdMessageMasqueJusqua(idConversation, idUser) {
  const row = db.prepare(
    'SELECT idMessageMasqueJusqua FROM ConversationMembre WHERE idConversation = ? AND idUser = ?'
  ).get(idConversation, idUser);
  return row ? Number(row.idMessageMasqueJusqua) || 0 : 0;
}

module.exports = {
  addMember,
  addMembers,
  setCreateur,
  removeMember,
  markAsReadForMember,
  masquerPourMembre,
  afficherPourMembre,
  afficherPourTous,
  getIdMessageMasqueJusqua
};