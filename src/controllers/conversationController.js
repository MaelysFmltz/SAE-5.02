/**
 * Controller Conversation
 * Reçoit les requêtes HTTP liées aux conversations, délègue à
 * conversationService, et renvoie le code de statut approprié.
 * Les erreurs (err.status) sont converties en réponse par repondreErreur.
 *
 * @module controllers/conversationController
 */

const { repondreErreur } = require('../utils/httpErrors');
const conversationService = require('../services/conversationService');

/**
 * Parse un idConversation de route en entier valide, ou lève une erreur 400.
 *
 * @param {string} raw Valeur de req.params.idConversation
 * @returns {number} L'identifiant (erreur 400 si invalide)
 */
function parseIdConversation(raw) {
  const idConversation = Number(raw);

  if (!Number.isInteger(idConversation) || idConversation <= 0) {
    const err = new Error('Identifiant de conversation invalide');
    err.status = 400;
    throw err;
  }

  return idConversation;
}

/**
 * GET /api/conversations
 * Liste des conversations de l'utilisateur connecté.
 *
 * @param {Object} req Requête Express (req.params, req.body, req.user.idUser posé par authMiddleware)
 * @param {Object} res Réponse Express
 * @returns {Promise<Object>} La réponse JSON envoyée (ou l'erreur via repondreErreur)
 */
async function getMyConversations(req, res) {
  try {
    const conversations = await conversationService.getMyConversations(req.user.idUser);
    return res.status(200).json(conversations);
  } catch (err) {
    return repondreErreur(res, err, 'Erreur conversation');
  }
}

/**
 * POST /api/conversations/direct   corps : { idUserDestinataire }
 * Ouvre une conversation privée (ou réutilise celle qui existe déjà) ;
 * répond 201 avec { idConversation }.
 *
 * @param {Object} req Requête Express (req.params, req.body, req.user.idUser posé par authMiddleware)
 * @param {Object} res Réponse Express
 * @returns {Promise<Object>} La réponse JSON envoyée (ou l'erreur via repondreErreur)
 */
async function createDirect(req, res) {
  try {
    const { idUserDestinataire } = req.body;
    const idConversation = await conversationService.createDirectConversation(
      req.user.idUser,
      idUserDestinataire
    );
    return res.status(201).json({ idConversation });
  } catch (err) {
    return repondreErreur(res, err, 'Erreur conversation');
  }
}

/**
 * POST /api/conversations/group   corps : { membres: [idUser...], titreGroupe? }
 * Crée un groupe dont l'utilisateur connecté devient le chef ;
 * répond 201 avec { idConversation }.
 *
 * @param {Object} req Requête Express (req.params, req.body, req.user.idUser posé par authMiddleware)
 * @param {Object} res Réponse Express
 * @returns {Promise<Object>} La réponse JSON envoyée (ou l'erreur via repondreErreur)
 */
async function createGroup(req, res) {
  try {
    const { membres, titreGroupe } = req.body;
    const idConversation = await conversationService.createGroupConversation(
      req.user.idUser,
      membres,
      titreGroupe
    );
    return res.status(201).json({ idConversation });
  } catch (err) {
    return repondreErreur(res, err, 'Erreur conversation');
  }
}

/**
 * GET /api/conversations/:idConversation/members
 * Renvoie { membres } (réservé aux membres de la conversation).
 *
 * @param {Object} req Requête Express (req.params, req.body, req.user.idUser posé par authMiddleware)
 * @param {Object} res Réponse Express
 * @returns {Promise<Object>} La réponse JSON envoyée (ou l'erreur via repondreErreur)
 */
async function getMembers(req, res) {
  try {
    const idConversation = parseIdConversation(req.params.idConversation);
    const membres = await conversationService.getConversationMembers(idConversation, req.user.idUser);
    return res.status(200).json({ membres });
  } catch (err) {
    return repondreErreur(res, err, 'Erreur conversation');
  }
}

/**
 * POST /api/conversations/:idConversation/members   corps : { idUsers: [...] }
 * Ajoute des participants au groupe (chef uniquement) ; renvoie { membres }.
 *
 * @param {Object} req Requête Express (req.params, req.body, req.user.idUser posé par authMiddleware)
 * @param {Object} res Réponse Express
 * @returns {Promise<Object>} La réponse JSON envoyée (ou l'erreur via repondreErreur)
 */
async function addParticipants(req, res) {
  try {
    const idConversation = parseIdConversation(req.params.idConversation);
    const { idUsers } = req.body;

    const membres = await conversationService.addParticipants(
      idConversation,
      req.user.idUser,
      idUsers
    );

    return res.status(200).json({ membres });
  } catch (err) {
    return repondreErreur(res, err, 'Erreur conversation');
  }
}

/**
 * DELETE /api/conversations/:idConversation/members/:idUser
 * Retire un membre du groupe (chef uniquement) ; renvoie { membres }.
 *
 * @param {Object} req Requête Express (req.params, req.body, req.user.idUser posé par authMiddleware)
 * @param {Object} res Réponse Express
 * @returns {Promise<Object>} La réponse JSON envoyée (ou l'erreur via repondreErreur)
 */
async function removeParticipant(req, res) {
  try {
    const idConversation = parseIdConversation(req.params.idConversation);
    const idUser = Number(req.params.idUser);

    const membres = await conversationService.removeParticipant(
      idConversation,
      req.user.idUser,
      idUser
    );

    return res.status(200).json({ membres });
  } catch (err) {
    return repondreErreur(res, err, 'Erreur conversation');
  }
}

/**
 * PUT /api/conversations/:idConversation   corps : { titreGroupe }
 * Renomme le groupe (chef uniquement) ; renvoie { titreGroupe } nettoyé.
 *
 * @param {Object} req Requête Express (req.params, req.body, req.user.idUser posé par authMiddleware)
 * @param {Object} res Réponse Express
 * @returns {Promise<Object>} La réponse JSON envoyée (ou l'erreur via repondreErreur)
 */
async function renameGroup(req, res) {
  try {
    const idConversation = parseIdConversation(req.params.idConversation);
    const { titreGroupe } = req.body;

    const nouveauTitre = await conversationService.renameGroup(
      idConversation,
      req.user.idUser,
      titreGroupe
    );

    return res.status(200).json({ titreGroupe: nouveauTitre });
  } catch (err) {
    return repondreErreur(res, err, 'Erreur conversation');
  }
}

/**
 * DELETE /api/conversations/:idConversation
 * Groupe : le chef le supprime pour tout le monde.
 * Conversation directe : retirée de la liste de l'utilisateur seulement.
 * Le champ « resultat » ('supprimee' ou 'masquee') indique ce qui a été fait.
 *
 * @param {Object} req Requête Express (req.params, req.body, req.user.idUser posé par authMiddleware)
 * @param {Object} res Réponse Express
 * @returns {Promise<Object>} La réponse JSON envoyée (ou l'erreur via repondreErreur)
 */
async function deleteConversation(req, res) {
  try {
    const idConversation = parseIdConversation(req.params.idConversation);
    const resultat = await conversationService.deleteConversation(idConversation, req.user.idUser);
    return res.status(200).json({
      message: resultat === 'masquee'
        ? 'Conversation supprimée de votre liste'
        : 'Conversation supprimée',
      resultat
    });
  } catch (err) {
    return repondreErreur(res, err, 'Erreur conversation');
  }
}

/**
 * POST /api/conversations/:idConversation/masquer
 * Retire la conversation de sa propre liste et efface l'historique pour soi seul
 * (les autres membres ne voient aucun changement).
 *
 * @param {Object} req Requête Express (req.params, req.body, req.user.idUser posé par authMiddleware)
 * @param {Object} res Réponse Express
 * @returns {Promise<Object>} La réponse JSON envoyée (ou l'erreur via repondreErreur)
 */
async function masquerConversation(req, res) {
  try {
    const idConversation = parseIdConversation(req.params.idConversation);
    await conversationService.masquerConversation(idConversation, req.user.idUser);
    return res.status(200).json({ message: 'Conversation supprimée de votre liste', resultat: 'masquee' });
  } catch (err) {
    return repondreErreur(res, err, 'Erreur conversation');
  }
}

/**
 * POST /api/conversations/:idConversation/leave
 * Quitter un groupe (impossible pour le chef, qui doit le supprimer).
 *
 * @param {Object} req Requête Express (req.params, req.body, req.user.idUser posé par authMiddleware)
 * @param {Object} res Réponse Express
 * @returns {Promise<Object>} La réponse JSON envoyée (ou l'erreur via repondreErreur)
 */
async function leaveGroup(req, res) {
  try {
    const idConversation = parseIdConversation(req.params.idConversation);
    await conversationService.leaveGroup(idConversation, req.user.idUser);
    return res.status(200).json({ message: 'Vous avez quitté le groupe' });
  } catch (err) {
    return repondreErreur(res, err, 'Erreur conversation');
  }
}

module.exports = {
  masquerConversation,
  getMyConversations,
  createDirect,
  createGroup,
  getMembers,
  addParticipants,
  removeParticipant,
  renameGroup,
  deleteConversation,
  leaveGroup
};
