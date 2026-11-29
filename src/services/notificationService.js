/**
 * Service Notification
 * Logique métier des notifications :
 *  - creerNotification() : fonction que les AUTRES fonctionnalités appellent
 *    (abonnement, like, commentaire, message...) pour créer une notification ;
 *  - lecture groupée avec le texte et le lien prêts à afficher ;
 *  - compteur de non lues et marquage en lu.
 */
const notificationModel = require('../models/notificationModel');

const TYPES_VALIDES = [
  'nouvel_abonne',
  'like',
  'like_commentaire',
  'reaction_message',
  'commentaire',
  'reponse_commentaire'
];

// Pour ces types, on ne notifie qu'une fois par personne (évite like / unlike / like)
const TYPES_SANS_DOUBLON = [
  'nouvel_abonne', 
  'like',
  'like_commentaire'
];

// Pour ces types, pas de nouvelle notification tant que la précédente
// (même personne, même source) n'a pas été lue (évite réaction / retrait / réaction)
const TYPES_SANS_DOUBLON_NON_LU = [
  'reaction_message'
];

/**
 * Erreur dont le message peut être renvoyé tel quel au client (saisie invalide)
 */
function erreurValidation(message) {
  const err = new Error(message);
  err.estValidation = true;
  return err;
}

/**
 * Crée une notification. Volontairement SYNCHRONE (pas de await nécessaire)
 * et qui ne plante JAMAIS : une notification ratée ne doit pas empêcher
 * un like ou un message de fonctionner chez les autres.
 *
 * @param {number} idDestinataire  qui reçoit la notification
 * @param {number} idActeur        qui a fait l'action
 * @param {string} type            un des types de TYPES_VALIDES
 * @param {number|null} idSource   id de la page où mène la notification
 */
function creerNotification(idDestinataire, idActeur, type, idSource = null) {
  try {
    if (!TYPES_VALIDES.includes(type)) {
      throw new Error(`Type de notification inconnu : ${type}`);
    }

    // On ne se notifie pas soi-même
    if (!idDestinataire || idDestinataire === idActeur) {
      return null;
    }

    // Aucune notification entre deux utilisateurs dont l'un a bloqué l'autre
    if (notificationModel.sontBloques(idDestinataire, idActeur)) {
      return null;
    }

    // Notifications désactivées par le destinataire : on ne crée rien
    if (!notificationModel.isEnabled(idDestinataire)) {
      return null;
    }

    if (
      TYPES_SANS_DOUBLON.includes(type) &&
      notificationModel.exists(idDestinataire, idActeur, type, idSource)
    ) {
      return null;
    }

    if (
      TYPES_SANS_DOUBLON_NON_LU.includes(type) &&
      notificationModel.existsUnread(idDestinataire, idActeur, type, idSource)
    ) {
      return null;
    }

    return notificationModel.createNotification(idDestinataire, idActeur, type, idSource);
  } catch (err) {
    console.error('Erreur création notification :', err.message);
    return null;
  }
}

/**
 * Construit le texte affiché pour un groupe de notifications
 */
function construireTexte(groupe) {
  const acteur = groupe.dernierActeur || 'Quelqu’un';
  const autres = groupe.nbActeurs - 1;
  const pluriel = autres > 0;
  const sujet = pluriel
    ? `${acteur} et ${autres} autre${autres > 1 ? 's' : ''}`
    : acteur;

  switch (groupe.type) {
    case 'nouvel_abonne':
      return `${sujet} ${pluriel ? 'vous suivent' : 'vous suit'} maintenant`;
    case 'like':
      return `${sujet} ${pluriel ? 'ont aimé' : 'a aimé'} votre publication`;
    case 'like_commentaire':
      return `${sujet} ${pluriel ? 'ont aimé' : 'a aimé'} votre commentaire`;
    case 'commentaire':
      return `${sujet} ${pluriel ? 'ont commenté' : 'a commenté'} votre publication`;
    case 'reponse_commentaire':
      return `${sujet} ${pluriel ? 'ont répondu' : 'a répondu'} à votre commentaire`;
    case 'reaction_message':
      return `${sujet} ${pluriel ? 'ont réagi' : 'a réagi'} à votre message`;
    default:
      return 'Nouvelle notification';
  }
}

/**
 * Construit le lien vers lequel mène un groupe de notifications
 */
function construireLien(groupe) {
  switch (groupe.type) {
    case 'nouvel_abonne':
      return groupe.dernierActeur
        ? `/profile/${encodeURIComponent(groupe.dernierActeur)}`
        : '/profile';
    case 'like':
    case 'like_commentaire':
    case 'commentaire':
    case 'reponse_commentaire':
      return `/publication/${groupe.idSource}`;
    case 'reaction_message':
      return `/messages/${groupe.idSource}`;
    default:
      return '/home';
  }
}

/**
 * Notifications de l'utilisateur connecté, groupées, avec texte et lien
 */
async function getMyNotifications(idUser) {
  if (!idUser) {
    throw new Error('Identifiant utilisateur manquant');
  }

  return notificationModel.getGroupedByUser(idUser).map((groupe) => ({
    ...groupe,
    texte: construireTexte(groupe),
    lien: construireLien(groupe)
  }));
}

async function countUnread(idUser) {
  return notificationModel.countUnreadGroups(idUser);
}

async function markAllAsRead(idUser) {
  return notificationModel.markAllAsRead(idUser);
}

/**
 * Marque un groupe comme lu (type + idSource) ; sans type, marque tout comme lu
 */
async function markAsRead(idUser, type, idSource) {
  if (!type) {
    return notificationModel.markAllAsRead(idUser);
  }

  if (!TYPES_VALIDES.includes(type)) {
    throw erreurValidation('Type de notification invalide');
  }

  const source = idSource === undefined || idSource === null ? null : Number(idSource);
  if (source !== null && !Number.isInteger(source)) {
    throw erreurValidation('Identifiant de source invalide');
  }

  return notificationModel.markGroupAsRead(idUser, type, source);
}

/**
 * À appeler après chaque réaction sur une publication (like, dislike ou retrait).
 * Notifie l'auteur uniquement si l'état actuel est un LIKE.
 */
function notifierLike(idPubli, idActeur) {
  try {
    if (!notificationModel.isLikedBy(idPubli, idActeur)) {
      return;
    }

    const idAuteur = notificationModel.getPublicationAuthor(idPubli);
    if (idAuteur) {
      creerNotification(idAuteur, idActeur, 'like', idPubli);
    }
  } catch (err) {
    console.error('Erreur notification like :', err.message);
  }
}

/**
 * À appeler après chaque réaction sur un commentaire (like, dislike ou retrait).
 * Notifie l'auteur du commentaire uniquement si l'état actuel est un LIKE.
 * idSource = la publication, pour que la notification mène à la bonne page.
 */
function notifierLikeCommentaire(idComm, idActeur) {
  try {
    if (!notificationModel.isCommentLikedBy(idComm, idActeur)) {
      return;
    }

    const commentaire = notificationModel.getCommentInfo(idComm);
    if (commentaire) {
      creerNotification(commentaire.idUser, idActeur, 'like_commentaire', commentaire.idPubli);
    }
  } catch (err) {
    console.error('Erreur notification like commentaire :', err.message);
  }
}

/**
 * À appeler après la création d'un commentaire.
 * Sans idParent : notifie l'auteur de la publication ('commentaire').
 * Avec idParent : notifie l'auteur du commentaire parent ('reponse_commentaire').
 */
function notifierCommentaire(idPubli, idActeur, idParent = null) {
  try {
    if (idParent) {
      const idAuteurParent = notificationModel.getCommentAuthor(idParent);
      if (idAuteurParent) {
        creerNotification(idAuteurParent, idActeur, 'reponse_commentaire', idPubli);
      }
    } else {
      const idAuteur = notificationModel.getPublicationAuthor(idPubli);
      if (idAuteur) {
        creerNotification(idAuteur, idActeur, 'commentaire', idPubli);
      }
    }
  } catch (err) {
    console.error('Erreur notification commentaire :', err.message);
  }
}

/**
 * À appeler après une réaction posée sur un message.
 * Notifie l'auteur du message (idSource = la conversation), sauf s'il a quitté
 * la conversation ou effacé cette partie de l'historique pour lui-même.
 */
function notifierReactionMessage(idConversation, idMessage, idActeur) {
  try {
    const cible = notificationModel.getMessageAuthorIfVisible(idConversation, idMessage);
    if (cible) {
      creerNotification(cible, idActeur, 'reaction_message', idConversation);
    }
  } catch (err) {
    console.error('Erreur notification réaction message :', err.message);
  }
}

/**
 * Nombre de conversations avec des messages non lus (pastille du bouton Messagerie)
 */
async function countUnreadMessages(idUser) {
  return notificationModel.countUnreadMessageConversations(idUser);
}

/**
 * Vrai si l'utilisateur reçoit des notifications (activées par défaut)
 */
function isEnabled(idUser) {
  return notificationModel.isEnabled(idUser);
}

/**
 * Active ou désactive les notifications de l'utilisateur.
 * Désactivées : plus aucune NOUVELLE notification n'est créée ; celles déjà reçues restent.
 */
function setEnabled(idUser, enabled) {
  if (typeof enabled !== 'boolean') {
    throw erreurValidation('Le réglage doit être true ou false');
  }
  notificationModel.setEnabled(idUser, enabled);
  return enabled;
}

module.exports = {
  TYPES_VALIDES,
  creerNotification,
  notifierLike,
  notifierLikeCommentaire,
  notifierCommentaire,
  getMyNotifications,
  countUnread,
  countUnreadMessages,
  markAllAsRead,
  markAsRead,
  notifierReactionMessage,
  isEnabled,
  setEnabled
};