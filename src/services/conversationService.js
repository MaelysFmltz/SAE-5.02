/**
 * Service Conversation
 * Logique métier pour la création et la consultation des conversations :
 * réutilisation d'une conversation à 2 déjà existante, création de groupe,
 * vérification d'appartenance à une conversation (utilisée par messageService).
 *
 * @module services/conversationService
 */

const db = require('../config/database');
const conversationModel = require('../models/conversationModel');
const conversationMemberModel = require('../models/conversationMemberModel');
const userModel = require('../models/userModel');
const { sanitizeText } = require('../utils/validationUtils');

const TITRE_GROUPE_MAX_LENGTH = 100;
const MAX_MEMBRES_GROUPE = 50;
const TITRE_GROUPE_DEFAUT = 'Nouveau groupe';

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
 * Convertit une valeur en identifiant utilisateur valide (entier positif),
 * ou lève une erreur explicite sinon.
 *
 * @param {*} valeur Valeur reçue du client
 * @returns {number} L'identifiant (erreur 400 si invalide)
 */
function toValidUserId(valeur) {
  const id = Number(valeur);

  if (!Number.isInteger(id) || id <= 0) {
    throw httpError('Identifiant utilisateur invalide', 400);
  }

  return id;
}

/**
 * Vérifie qu'un utilisateur existe bien en base, lève une erreur sinon.
 *
 * @param {number} idUser Utilisateur à vérifier
 * @returns {void}
 */
function ensureUserExists(idUser) {
  if (!userModel.findById(idUser)) {
    throw httpError(`Utilisateur introuvable (id ${idUser})`, 404);
  }
}

/**
 * Vérifie si deux utilisateurs se sont bloqués mutuellement.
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

// Transaction atomique : la conversation et ses membres sont créés ensemble,
// ou pas du tout (même logique que executeRegisterTransaction dans authService)
const executeCreateDirectTransaction = db.transaction((idUserA, idUserB) => {
  const idConversation = conversationModel.createConversation(null);
  conversationMemberModel.addMembers(idConversation, [idUserA, idUserB]);
  return idConversation;
});

/**
 * Transaction atomique de création d'un groupe : la conversation, ses membres et
 * le marquage du créateur (chef du groupe) sont enregistrés ensemble, ou pas du tout.
 *
 * @param {string} titreGroupe Titre du groupe (déjà nettoyé)
 * @param {number[]} idUsers Tous les membres, chef compris
 * @param {number} idCreateur Le chef du groupe
 * @returns {number} L'identifiant du groupe créé
 */
const executeCreateGroupTransaction = db.transaction((titreGroupe, idUsers, idCreateur) => {
  const idConversation = conversationModel.createConversation(titreGroupe);
  conversationMemberModel.addMembers(idConversation, idUsers);
  conversationMemberModel.setCreateur(idConversation, idCreateur);
  return idConversation;
});

/**
 * Crée une conversation privée entre 2 utilisateurs, ou réutilise celle
 * qui existe déjà entre eux s'il y en a une
 *
 * @param {number} idUserCourant Identifiant de l'utilisateur connecté
 * @param {number|string} idUserDestinataire L'autre personne
 * @returns {Promise<number>} L'identifiant de la conversation (nouvelle ou existante)
 */
async function createDirectConversation(idUserCourant, idUserDestinataire) {
  if (idUserDestinataire === undefined || idUserDestinataire === null) {
    throw httpError('Destinataire manquant', 400);
  }

  const idDestinataire = toValidUserId(idUserDestinataire);

  if (idUserCourant === idDestinataire) {
    throw httpError('Impossible de démarrer une conversation avec soi-même', 400);
  }

  ensureUserExists(idDestinataire);

  if (sontBloques(idUserCourant, idDestinataire)) {
    throw httpError('Impossible d’interagir avec cet utilisateur (compte bloqué)', 403);
  }

  const existante = conversationModel.findDirectConversationBetween(
    idUserCourant,
    idDestinataire
  );

  if (existante) {
    // Si l'utilisateur l'avait retirée de sa liste, elle y revient (sans l'ancien historique)
    conversationMemberModel.afficherPourMembre(existante.idConversation, idUserCourant);
    return existante.idConversation;
  }

  return executeCreateDirectTransaction(idUserCourant, idDestinataire);
}

/**
 * Crée une conversation de groupe. idUserCourant est automatiquement ajouté
 * s'il n'est pas déjà dans la liste des membres
 *
 * @param {number} idUserCourant Identifiant de l'utilisateur connecté
 * @param {Array<number|string>} membres Les autres membres (au moins 2)
 * @param {string} [titreGroupe] Titre (« Nouveau groupe » par défaut)
 * @returns {Promise<number>} L'identifiant du groupe créé
 */
async function createGroupConversation(idUserCourant, membres, titreGroupe) {
  if (!Array.isArray(membres) || membres.length < 2) {
    throw httpError('Un groupe nécessite au moins 2 autres membres', 400);
  }

  if (membres.length > MAX_MEMBRES_GROUPE) {
    throw httpError(`Un groupe ne peut pas dépasser ${MAX_MEMBRES_GROUPE} membres`, 400);
  }

  const idsMembres = membres.map(toValidUserId);
  const idUsers = Array.from(new Set([idUserCourant, ...idsMembres]));

  idsMembres.forEach(ensureUserExists);

  // Un groupe a toujours un titre affichable : "Nouveau groupe" par défaut
  let titreNettoye = TITRE_GROUPE_DEFAUT;

  if (titreGroupe !== undefined && titreGroupe !== null) {
    if (typeof titreGroupe !== 'string') {
      throw httpError('Le titre du groupe doit être une chaîne de caractères', 400);
    }

    const nettoye = sanitizeText(titreGroupe);

    if (nettoye.length > TITRE_GROUPE_MAX_LENGTH) {
      throw httpError(`Le titre du groupe ne peut pas dépasser ${TITRE_GROUPE_MAX_LENGTH} caractères`, 400);
    }

    if (nettoye.length > 0) {
      titreNettoye = nettoye;
    }
  }

  return executeCreateGroupTransaction(titreNettoye, idUsers, idUserCourant);
}

/**
 * Liste des conversations de idUser pour la page /messages (sans celles qu'il a
 * retirées de sa liste). Chaque élément contient notamment le titre du groupe ou
 * le pseudo de l'autre personne, le dernier message et l'indicateur de non-lu.
 *
 * @param {number} idUser Identifiant de l'utilisateur connecté
 * @returns {Promise<Object[]>} Les conversations de l'utilisateur
 */
async function getMyConversations(idUser) {
  return conversationModel.getConversationsForUser(idUser);
}

/**
 * Conversation vue par un membre, même s'il l'a retirée de sa liste
 * (utile pour afficher son titre quand il la rouvre).
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Identifiant de l'utilisateur connecté
 * @returns {Promise<Object|null>} La conversation, ou null
 */
async function getConversationPourMembre(idConversation, idUser) {
  ensureIsMember(idConversation, idUser);
  const conversations = conversationModel.getConversationsForUser(idUser, { inclureMasquees: true });
  return conversations.find(c => c.idConversation === idConversation) || null;
}

/**
 * Vérifie qu'un utilisateur a le droit d'agir dans une conversation.
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Identifiant de l'utilisateur connecté
 * @returns {void}
 */
function ensureIsMember(idConversation, idUser) {
  if (!conversationModel.isMember(idConversation, idUser)) {
    throw httpError('Conversation introuvable ou accès non autorisé', 403);
  }
}

/**
 * Vérifie qu'un utilisateur est bien le créateur/chef d'une conversation.
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUser Identifiant de l'utilisateur connecté
 * @returns {void}
 */
function ensureEstCreateur(idConversation, idUser) {
  if (!conversationModel.isCreateur(idConversation, idUser)) {
    throw httpError('Seul le créateur du groupe peut effectuer cette action', 403);
  }
}

/**
 * Vérifie qu'une conversation existe et est bien une conversation de groupe.
 *
 * @param {number} idConversation Identifiant de la conversation
 * @returns {Object} La conversation (404 ou 400 sinon)
 */
function ensureConversationDeGroupe(idConversation) {
  const conversation = conversationModel.getConversationById(idConversation);

  if (!conversation) {
    throw httpError('Conversation introuvable', 404);
  }

  if (!conversation.titreGroupe) {
    throw httpError('Cette action n’est possible que sur une conversation de groupe', 400);
  }

  return conversation;
}

/**
 * Liste des membres d'une conversation (pseudo, estCreateur...).
 * Réservé aux membres de la conversation (403 sinon).
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUserCourant Identifiant de l'utilisateur connecté
 * @returns {Object[]} Les membres { idUser, pseudo, estCreateur }
 */
function getConversationMembers(idConversation, idUserCourant) {
  ensureIsMember(idConversation, idUserCourant);
  return conversationModel.getMembers(idConversation);
}

/**
 * Ajoute des participants à un groupe.
 * Conditions : être membre ET chef du groupe, la conversation doit être un groupe,
 * les utilisateurs doivent exister. Les doublons et les personnes déjà membres sont
 * ignorés ; s'il ne reste personne à ajouter, erreur 400.
 * Renvoie la nouvelle liste des membres.
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUserCourant Identifiant de l'utilisateur connecté
 * @param {Array<number|string>} idUsers Utilisateurs à ajouter
 * @returns {Promise<Object[]>} La nouvelle liste des membres
 */
async function addParticipants(idConversation, idUserCourant, idUsers) {
  ensureIsMember(idConversation, idUserCourant);
  ensureConversationDeGroupe(idConversation);
  ensureEstCreateur(idConversation, idUserCourant);

  if (!Array.isArray(idUsers) || idUsers.length === 0) {
    throw httpError('Aucun participant à ajouter', 400);
  }

  const idsUniques = Array.from(new Set(idUsers.map(toValidUserId)));
  idsUniques.forEach(ensureUserExists);

  const membresActuels = new Set(
    conversationModel.getMembers(idConversation).map((m) => m.idUser)
  );

  const nouveaux = idsUniques.filter((id) => !membresActuels.has(id));

  if (nouveaux.length === 0) {
    throw httpError('Ces utilisateurs sont déjà membres de la conversation', 400);
  }

  conversationMemberModel.addMembers(idConversation, nouveaux);

  return conversationModel.getMembers(idConversation);
}

/**
 * Retire un membre d'un groupe (action du chef uniquement).
 * Le chef ne peut pas se retirer lui-même : il doit supprimer le groupe.
 * Renvoie la nouvelle liste des membres.
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUserCourant Identifiant de l'utilisateur connecté
 * @param {number} idUserARetirer Membre à retirer
 * @returns {Promise<Object[]>} La nouvelle liste des membres
 */
async function removeParticipant(idConversation, idUserCourant, idUserARetirer) {
  ensureIsMember(idConversation, idUserCourant);
  ensureConversationDeGroupe(idConversation);
  ensureEstCreateur(idConversation, idUserCourant);

  const idCible = toValidUserId(idUserARetirer);

  if (idCible === idUserCourant) {
    throw httpError('Le créateur du groupe ne peut pas se retirer lui-même', 400);
  }

  if (!conversationModel.isMember(idConversation, idCible)) {
    throw httpError('Cet utilisateur ne fait pas partie de la conversation', 400);
  }

  conversationMemberModel.removeMember(idConversation, idCible);

  return conversationModel.getMembers(idConversation);
}

/**
 * Renomme un groupe (action du chef uniquement).
 * Le titre est nettoyé (sanitizeText), ne doit pas être vide et ne doit pas dépasser
 * TITRE_GROUPE_MAX_LENGTH caractères. Renvoie le titre enregistré.
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUserCourant Identifiant de l'utilisateur connecté
 * @param {string} nouveauTitre Titre demandé
 * @returns {Promise<string>} Le titre enregistré (nettoyé)
 */
async function renameGroup(idConversation, idUserCourant, nouveauTitre) {
  ensureIsMember(idConversation, idUserCourant);
  ensureConversationDeGroupe(idConversation);
  ensureEstCreateur(idConversation, idUserCourant);

  if (typeof nouveauTitre !== 'string') {
    throw httpError('Le titre du groupe doit être une chaîne de caractères', 400);
  }

  const titreNettoye = sanitizeText(nouveauTitre);

  if (titreNettoye.length === 0) {
    throw httpError('Le titre du groupe ne peut pas être vide', 400);
  }

  if (titreNettoye.length > TITRE_GROUPE_MAX_LENGTH) {
    throw httpError(`Le titre du groupe ne peut pas dépasser ${TITRE_GROUPE_MAX_LENGTH} caractères`, 400);
  }

  conversationModel.updateTitre(idConversation, titreNettoye);

  return titreNettoye;
}

/**
 * Supprime une conversation.
 * - Groupe : réservé au chef, supprimé pour TOUT le monde.
 * - Conversation directe : supprimée de la liste de l'utilisateur seulement
 *   (l'autre personne garde son historique) — voir masquerConversation.
 * Retourne 'supprimee' ou 'masquee' selon ce qui a été fait.
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUserCourant Identifiant de l'utilisateur connecté
 * @returns {Promise<'supprimee'|'masquee'>} Ce qui a été fait
 */
async function deleteConversation(idConversation, idUserCourant) {
  ensureIsMember(idConversation, idUserCourant);

  const conversation = conversationModel.getConversationById(idConversation);

  if (!conversation) {
    throw httpError('Conversation introuvable', 404);
  }

  if (!conversation.titreGroupe) {
    conversationMemberModel.masquerPourMembre(idConversation, idUserCourant);
    return 'masquee';
  }

  ensureEstCreateur(idConversation, idUserCourant);
  conversationModel.deleteConversation(idConversation);
  return 'supprimee';
}

/**
 * Retire une conversation (directe ou groupe) de SA propre liste et efface son
 * historique pour soi seul. Les autres membres ne voient aucun changement ;
 * la conversation réapparaît (vide de l'ancien historique) au prochain message.
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUserCourant Identifiant de l'utilisateur connecté
 * @returns {Promise<void>}
 */
async function masquerConversation(idConversation, idUserCourant) {
  ensureIsMember(idConversation, idUserCourant);

  if (!conversationModel.getConversationById(idConversation)) {
    throw httpError('Conversation introuvable', 404);
  }

  conversationMemberModel.masquerPourMembre(idConversation, idUserCourant);
}

/**
 * Fait quitter un groupe à l'utilisateur courant.
 * Le chef ne peut pas quitter son groupe (400) : il doit le supprimer.
 * Ne s'applique pas aux conversations directes (voir masquerConversation).
 *
 * @param {number} idConversation Identifiant de la conversation
 * @param {number} idUserCourant Identifiant de l'utilisateur connecté
 * @returns {Promise<void>}
 */
async function leaveGroup(idConversation, idUserCourant) {
  ensureIsMember(idConversation, idUserCourant);
  ensureConversationDeGroupe(idConversation);

  if (conversationModel.isCreateur(idConversation, idUserCourant)) {
    throw httpError('Le créateur du groupe doit le supprimer plutôt que le quitter', 400);
  }

  conversationMemberModel.removeMember(idConversation, idUserCourant);
}

module.exports = {
  createDirectConversation,
  createGroupConversation,
  getMyConversations,
  getConversationPourMembre,
  ensureIsMember,
  isCreateur: conversationModel.isCreateur,
  getConversationMembers,
  addParticipants,
  removeParticipant,
  renameGroup,
  deleteConversation,
  masquerConversation,
  leaveGroup
};