# Function: reagirMessage()

> **reagirMessage**(`idConversation`, `idUser`, `idMessage`, `emoji`): `Promise`\<`Object`\>

Defined in: [services/messageService.js:315](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/services/messageService.js#L315)

Pose une réaction sur un message. Re-choisir le même emoji retire la réaction,
en choisir un autre la remplace (une seule réaction par personne et par message).

## Parameters

### idConversation

`number`

Identifiant de la conversation

### idUser

`number`

Identifiant de l'utilisateur connecté

### idMessage

`number`

Identifiant du message

### emoji

`string`

Emoji choisi (parmi EMOJIS_AUTORISES)

## Returns

`Promise`\<`Object`\>

Le message avec ses réactions à jour
