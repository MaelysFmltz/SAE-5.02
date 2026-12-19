# routes/conversationRoutes

Routes Conversation
Définit les endpoints /api/conversations : liste, création d'une conversation
directe ou d'un groupe, gestion des membres (chef du groupe), renommage,
départ d'un groupe, retrait de sa liste (masquer) et suppression.
Toutes les routes nécessitent d'être authentifié (authMiddleware).
Les droits (membre, chef du groupe) sont vérifiés dans conversationService.

## Variables

- [export=](variables/export=.md)
