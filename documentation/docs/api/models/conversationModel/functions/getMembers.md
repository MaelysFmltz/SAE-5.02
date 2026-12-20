# Function: getMembers()

> **getMembers**(`idConversation`): `Object`[]

Defined in: [models/conversationModel.js:145](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/models/conversationModel.js#L145)

Récupère les membres (pseudo + statut de créateur/chef inclus) d'une conversation

## Parameters

### idConversation

`number`

Identifiant de la conversation

## Returns

`Object`[]

Membres { idUser, pseudo, estCreateur }, le chef en premier
