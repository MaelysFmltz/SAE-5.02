/**
 * Routes Message
 * Définit les endpoints /api/conversations/:idConversation/... liés aux messages :
 * lecture, envoi, marquage en lu, modification, suppression et réactions (emoji).
 * Toutes les routes nécessitent d'être authentifié (authMiddleware).
 * Les droits (membre, auteur, chef du groupe) sont vérifiés dans messageService.
 *
 * @module routes/messageRoutes
 */
const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

router.get('/:idConversation/messages', messageController.getMessages);
router.post('/:idConversation/messages', messageController.sendMessage);
router.put('/:idConversation/read', messageController.markAsRead);
router.put('/:idConversation/messages/:idMessage', messageController.editMessage);
router.delete('/:idConversation/messages/:idMessage', messageController.deleteMessage);
router.put('/:idConversation/messages/:idMessage/reaction', messageController.reagirMessage);
router.delete('/:idConversation/messages/:idMessage/reaction', messageController.retirerReaction);

module.exports = router;