# models/messageReactionModel

Modèle MessageReaction
Réactions (emoji) posées sur les messages d'une conversation.
Un utilisateur a au plus UNE réaction par message (clé primaire idMessage + idUser).

## Functions

- [getReaction](functions/getReaction.md)
- [getReactionsForConversation](functions/getReactionsForConversation.md)
- [getReactionsForMessage](functions/getReactionsForMessage.md)
- [removeAllForMessage](functions/removeAllForMessage.md)
- [removeReaction](functions/removeReaction.md)
- [setReaction](functions/setReaction.md)
