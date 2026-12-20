# Function: getReactionsForMessage()

> **getReactionsForMessage**(`idMessage`): `Object`[]

Defined in: [models/messageReactionModel.js:93](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/models/messageReactionModel.js#L93)

Toutes les réactions d'UN message (avec le pseudo de leur auteur), de la plus
ancienne à la plus récente. Utilisé pour renvoyer un message à jour après une
modification, une suppression ou une réaction.

## Parameters

### idMessage

`number`

Identifiant du message

## Returns

`Object`[]

Lignes { idMessage, idUser, emoji, pseudo }
