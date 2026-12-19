# Function: getReactionsForConversation()

> **getReactionsForConversation**(`idConversation`, `apresIdMessage?`): `Object`[]

Defined in: [models/messageReactionModel.js:74](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/models/messageReactionModel.js#L74)

Toutes les réactions des messages d'une conversation (avec le pseudo de leur auteur),
limitées aux messages d'identifiant > apresIdMessage.

## Parameters

### idConversation

`number`

Identifiant de la conversation

### apresIdMessage?

`number` = `0`

Ignorer les messages d'id inférieur ou égal

## Returns

`Object`[]

Lignes { idMessage, idUser, emoji, pseudo }
