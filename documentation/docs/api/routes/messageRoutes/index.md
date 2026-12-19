# routes/messageRoutes

Routes Message
Définit les endpoints /api/conversations/:idConversation/... liés aux messages :
lecture, envoi, marquage en lu, modification, suppression et réactions (emoji).
Toutes les routes nécessitent d'être authentifié (authMiddleware).
Les droits (membre, auteur, chef du groupe) sont vérifiés dans messageService.

## Variables

- [export=](variables/export=.md)
