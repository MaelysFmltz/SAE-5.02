# controllers/messageController

Controller Message
Reçoit les requêtes HTTP liées aux messages d'une conversation
(lecture, envoi, marquage en lu, modification, suppression, réactions) :
lit et vérifie les paramètres de l'URL, délègue à messageService, puis renvoie
du JSON. Les erreurs (err.status) sont converties en réponse par repondreErreur.

## Functions

- [deleteMessage](functions/deleteMessage.md)
- [editMessage](functions/editMessage.md)
- [getMessages](functions/getMessages.md)
- [markAsRead](functions/markAsRead.md)
- [reagirMessage](functions/reagirMessage.md)
- [retirerReaction](functions/retirerReaction.md)
- [sendMessage](functions/sendMessage.md)
