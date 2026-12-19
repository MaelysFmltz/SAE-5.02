/**
 * Service Message
 * Logique métier pour l'envoi et la lecture des messages :
 * validation du contenu, vérification d'appartenance à la conversation
 * (via conversationService), blocages, marquage en lu, modification,
 * suppression « douce » et réactions emoji.
 * Chaque fonction lève une erreur avec un code HTTP (httpError) si l'action
 * est refusée ; le contrôleur la transforme en réponse JSON.
 *
 * @module services/messageService
 */
const messageModel = require('../models/messageModel');
const conversationModel = require('../models/conversationModel');
const conversationService = require('./conversationService');
const { sanitizeText } = require('../utils/validationUtils');
const db = require('../config/database');
const conversationMemberModel = require('../models/conversationMemberModel');
const messageReactionModel = require('../models/messageReactionModel');
const notificationService = require('./notificationService');

const CONTENU_MAX_LENGTH = 2000;

// Liste fermée des réactions possibles (l'ordre est celui de l'affichage)
const EMOJIS_AUTORISES = ['❤️', '😂', '😮', '😢', '😡', '👍'];

/**
 * Crée une erreur portant un code HTTP (err.status). Le contrôleur la transmet
 * à repondreErreur, qui renvoie ce code et le message au client.
 *
 * @param {string} message Message d'erreur renvoyé au client
 * @param {number} status Code HTTP (400, 403, 404...)
 * @returns {Error} L'erreur, avec err.status
 */
function httpError(message, status) {
  const err = new Error(message);
  err.status = status;
  return err;
}

/**
 * Vérifie si deux utilisateurs se sont bloqués.
 *
 * @param {number} idUser1 Premier utilisateur
 * @param {number} idUser2 Second utilisateur
 * @returns {boolean} true si l'un a bloqué l'autre
 */
function sontBloques(idUser1, idUser2) {
  if (!idUser1 || !idUser2) return false;
  const blocage = db.prepare(`
    SELECT 1 FROM Blocage
    WHERE (idUserBloqueur = ? AND idUserBloque = ?)
       OR (idUserBloqueur = ? AND idUserBloque = ?)
  `).get(idUser1, idUser2, idUser2, idUser1);

  return !!blocage;
}

/**
 * Récupère un message et vérifie qu'il appartient bien à la conversation
 * et qu'il n'a pas été effacé de l'historique de cet utilisateur.
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idMessage Identifiant du message
 * @param {number} [idUser] Utilisateur qui demande (pour l'historique effacé)
 * @returns {Object} Le message (404 sinon)
 */
function getMessageDeLaConversation(idConversation, idMessage, idUser) {
  const message = messageModel.getMessageById(idMessage);

  if (!message || message.idConversation !== idConversation) {
    throw httpError('Message introuvable', 404);
  }

  if (idUser && message.idMessage <= conversationMemberModel.getIdMessageMasqueJusqua(idConversation, idUser)) {
    throw httpError('Message introuvable', 404);
  }

  return message;
}

/**
 * Dans une conversation directe, refuse toute interaction si l'un a bloqué l'autre.
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Identifiant de l'utilisateur connecté
 * @param {string} messageErreur Message de l'erreur 403 si blocage
 * @returns {void}
 */
function verifierBlocageConversationDirecte(idConversation, idUser, messageErreur) {
  const conversation = conversationModel.getConversationById(idConversation);
  if (!conversation || conversation.titreGroupe) return;

  const membres = conversationModel.getMembers(idConversation);
  if (!membres || membres.length !== 2) return;

  const autreMembre = membres.find(m => m.idUser !== idUser);
  if (autreMembre && sontBloques(idUser, autreMembre.idUser)) {
    throw httpError(messageErreur, 403);
  }
}

/**
 * Regroupe des lignes de réaction par emoji : [{ emoji, total, parMoi, pseudos }]
 *
 * @param {Object[]} lignes Lignes { idMessage, idUser, emoji, pseudo }
 * @param {number} idUserCourant Utilisateur connecté (pour parMoi)
 * @returns {Object[]} [{ emoji, total, parMoi, pseudos }] dans l'ordre de EMOJIS_AUTORISES
 */
function regrouperReactions(lignes, idUserCourant) {
  const parEmoji = new Map();

  lignes.forEach((ligne) => {
    if (!parEmoji.has(ligne.emoji)) {
      parEmoji.set(ligne.emoji, { emoji: ligne.emoji, total: 0, parMoi: false, pseudos: [] });
    }
    const groupe = parEmoji.get(ligne.emoji);
    groupe.total += 1;
    groupe.pseudos.push(ligne.pseudo);
    if (ligne.idUser === idUserCourant) groupe.parMoi = true;
  });

  return EMOJIS_AUTORISES
    .filter(emoji => parEmoji.has(emoji))
    .map(emoji => parEmoji.get(emoji));
}

/**
 * Ajoute à un message la liste de ses réactions regroupées par emoji
 * (voir regrouperReactions). Un message supprimé n'a jamais de réactions.
 *
 * @param {Object} message Le message (peut être undefined)
 * @param {number} idUserCourant Utilisateur connecté
 * @returns {Object} Le message avec un champ reactions
 */
function avecReactions(message, idUserCourant) {
  if (!message) return message;
  const lignes = message.supprime ? [] : messageReactionModel.getReactionsForMessage(message.idMessage);
  return { ...message, reactions: regrouperReactions(lignes, idUserCourant) };
}

/**
 * Nettoie et valide le texte d'un message avant de l'enregistrer.
 * Renvoie le texte nettoyé (sanitizeText), ou lève une erreur 400 s'il n'est pas
 * une chaîne, s'il est vide après nettoyage, ou s'il dépasse CONTENU_MAX_LENGTH.
 *
 * @param {*} contenu Texte reçu du client
 * @returns {string} Le texte nettoyé
 */
function validerContenu(contenu) {
  if (typeof contenu !== 'string') {
    throw httpError('Le message ne peut pas être vide', 400);
  }

  const contenuNettoye = sanitizeText(contenu);

  if (contenuNettoye.length === 0) {
    throw httpError('Le message ne peut pas être vide', 400);
  }

  if (contenuNettoye.length > CONTENU_MAX_LENGTH) {
    throw httpError(`Le message ne peut pas dépasser ${CONTENU_MAX_LENGTH} caractères`, 400);
  }

  return contenuNettoye;
}

/**
 * Envoie un message dans une conversation.
 * Vérifie : appartenance à la conversation (403), blocage en conversation directe (403),
 * contenu valide (400). L'enregistrement et la réapparition de la conversation chez
 * ceux qui l'avaient masquée se font dans une même transaction.
 * Renvoie le message créé, avec une liste de réactions vide.
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Identifiant de l'utilisateur connecté
 * @param {string} contenu Texte du message
 * @returns {Promise<Object>} Le message créé (reactions: [])
 */
async function sendMessage(idConversation, idUser, contenu) {
  conversationService.ensureIsMember(idConversation, idUser);

  // Conversation directe : pas d'envoi si l'un a bloqué l'autre
  verifierBlocageConversationDirecte(
    idConversation, idUser, 'Impossible d’envoyer un message : cet utilisateur est bloqué'
  );

  const contenuNettoye = validerContenu(contenu);

  const message = db.transaction(() => {
    const cree = messageModel.createMessage(idConversation, idUser, contenuNettoye);
    // Un nouveau message fait réapparaître la conversation chez ceux qui l'avaient retirée de leur liste
    conversationMemberModel.afficherPourTous(idConversation);
    return cree;
  })();

  return { ...message, reactions: [] };
}

/**
 * Renvoie les messages d'une conversation vus par idUser, du plus ancien au plus
 * récent, chacun avec ses réactions regroupées. Les messages que ce membre a effacés
 * de son historique (idMessageMasqueJusqua) sont exclus.
 * Les réactions sont chargées en une seule requête puis réparties par message.
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Identifiant de l'utilisateur connecté
 * @returns {Promise<Object[]>} Les messages avec leurs réactions
 */
async function getMessages(idConversation, idUser) {
  conversationService.ensureIsMember(idConversation, idUser);

  // L'historique effacé par ce membre n'est jamais renvoyé
  const apres = conversationMemberModel.getIdMessageMasqueJusqua(idConversation, idUser);
  const messages = messageModel.getMessagesByConversation(idConversation, apres);
  const lignes = messageReactionModel.getReactionsForConversation(idConversation, apres);

  const lignesParMessage = new Map();
  lignes.forEach((ligne) => {
    if (!lignesParMessage.has(ligne.idMessage)) lignesParMessage.set(ligne.idMessage, []);
    lignesParMessage.get(ligne.idMessage).push(ligne);
  });

  return messages.map(message => ({
    ...message,
    reactions: message.supprime ? [] : regrouperReactions(lignesParMessage.get(message.idMessage) || [], idUser)
  }));
}

/**
 * Marque la conversation comme lue pour idUser : pose « lu » sur les messages des
 * autres (indicateur global) ET avance son marque-page personnel
 * (idDernierMessageLu), qui sert au compteur de messages non lus.
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Identifiant de l'utilisateur connecté
 * @returns {Promise<Object>} Résultat better-sqlite3 du marquage
 */
async function markAsRead(idConversation, idUser) {
  conversationService.ensureIsMember(idConversation, idUser);
  const result = messageModel.markConversationAsRead(idConversation, idUser);
  conversationMemberModel.markAsReadForMember(idConversation, idUser);
  return result;
}

/**
 * Modifie le texte d'un message.
 * Seul l'auteur peut modifier (403), et pas un message supprimé (400).
 * Le nouveau texte passe par la même validation qu'à l'envoi.
 * Renvoie le message mis à jour (date de modification remplie) avec ses réactions.
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Identifiant de l'utilisateur connecté
 * @param {number} idMessage Identifiant du message
 * @param {string} contenu Nouveau texte
 * @returns {Promise<Object>} Le message modifié avec ses réactions
 */
async function editMessage(idConversation, idUser, idMessage, contenu) {
  conversationService.ensureIsMember(idConversation, idUser);

  const message = getMessageDeLaConversation(idConversation, idMessage, idUser);

  if (message.idUser !== idUser) {
    throw httpError('Vous ne pouvez modifier que vos propres messages', 403);
  }

  if (message.supprime) {
    throw httpError('Un message supprimé ne peut pas être modifié', 400);
  }

  const contenuNettoye = validerContenu(contenu);

  return avecReactions(messageModel.updateContenu(idMessage, contenuNettoye), idUser);
}

/**
 * Supprime un message « en douceur » : la ligne reste en base, mais son texte est
 * effacé et il s'affiche « Ce message a été supprimé ».
 * Autorisé pour l'auteur du message, ou pour le chef (créateur) d'un groupe
 * qui modère ; sinon 403. Un message déjà supprimé renvoie 400.
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Identifiant de l'utilisateur connecté
 * @param {number} idMessage Identifiant du message
 * @returns {Promise<Object>} Le message marqué supprimé
 */
async function deleteMessage(idConversation, idUser, idMessage) {
  conversationService.ensureIsMember(idConversation, idUser);

  const message = getMessageDeLaConversation(idConversation, idMessage, idUser);

  const estAuteur = message.idUser === idUser;
  const estChefDuGroupe = conversationService.isCreateur(idConversation, idUser);

  if (!estAuteur && !estChefDuGroupe) {
    throw httpError('Vous n’avez pas le droit de supprimer ce message', 403);
  }

  if (message.supprime) {
    throw httpError('Ce message est déjà supprimé', 400);
  }

  return avecReactions(messageModel.softDeleteMessage(idMessage), idUser);
}

/**
 * Pose une réaction sur un message. Re-choisir le même emoji retire la réaction,
 * en choisir un autre la remplace (une seule réaction par personne et par message).
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Identifiant de l'utilisateur connecté
 * @param {number} idMessage Identifiant du message
 * @param {string} emoji Emoji choisi (parmi EMOJIS_AUTORISES)
 * @returns {Promise<Object>} Le message avec ses réactions à jour
 */
async function reagirMessage(idConversation, idUser, idMessage, emoji) {
  conversationService.ensureIsMember(idConversation, idUser);

  if (typeof emoji !== 'string' || !EMOJIS_AUTORISES.includes(emoji)) {
    throw httpError('Réaction invalide', 400);
  }

  const message = getMessageDeLaConversation(idConversation, idMessage, idUser);

  if (message.supprime) {
    throw httpError('Impossible de réagir à un message supprimé', 400);
  }

  verifierBlocageConversationDirecte(
    idConversation, idUser, 'Impossible de réagir : cet utilisateur est bloqué'
  );

  const existante = messageReactionModel.getReaction(idMessage, idUser);

  if (existante && existante.emoji === emoji) {
    messageReactionModel.removeReaction(idMessage, idUser);
  } else {
    messageReactionModel.setReaction(idMessage, idUser, emoji);
    // Nouvelle réaction (pas un simple changement d'emoji) : on prévient l'auteur
    if (!existante) {
      notificationService.notifierReactionMessage(idConversation, idMessage, idUser);
    }
  }

  return avecReactions(messageModel.getMessageById(idMessage), idUser);
}

/**
 * Retire la réaction de idUser sur un message (route DELETE .../reaction).
 * Vérifie l'appartenance à la conversation et que le message est visible pour lui.
 * Renvoie le message avec ses réactions à jour.
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Identifiant de l'utilisateur connecté
 * @param {number} idMessage Identifiant du message
 * @returns {Promise<Object>} Le message avec ses réactions à jour
 */
async function retirerReaction(idConversation, idUser, idMessage) {
  conversationService.ensureIsMember(idConversation, idUser);
  getMessageDeLaConversation(idConversation, idMessage, idUser);

  messageReactionModel.removeReaction(idMessage, idUser);

  return avecReactions(messageModel.getMessageById(idMessage), idUser);
}

module.exports = {
  EMOJIS_AUTORISES,
  sendMessage,
  getMessages,
  markAsRead,
  editMessage,
  deleteMessage,
  reagirMessage,
  retirerReaction
};