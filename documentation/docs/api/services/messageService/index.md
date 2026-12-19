# services/messageService

Service Message
Logique métier pour l'envoi et la lecture des messages :
validation du contenu, vérification d'appartenance à la conversation
(via conversationService), blocages, marquage en lu, modification,
suppression « douce » et réactions emoji.
Chaque fonction lève une erreur avec un code HTTP (httpError) si l'action
est refusée ; le contrôleur la transforme en réponse JSON.

## Variables

- [EMOJIS\_AUTORISES](variables/EMOJIS_AUTORISES.md)

## Functions

- [deleteMessage](functions/deleteMessage.md)
- [editMessage](functions/editMessage.md)
- [getMessages](functions/getMessages.md)
- [markAsRead](functions/markAsRead.md)
- [reagirMessage](functions/reagirMessage.md)
- [retirerReaction](functions/retirerReaction.md)
- [sendMessage](functions/sendMessage.md)
