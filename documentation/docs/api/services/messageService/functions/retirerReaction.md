# Function: retirerReaction()

> **retirerReaction**(`idConversation`, `idUser`, `idMessage`): `Promise`\<`Object`\>

Defined in: [services/messageService.js:357](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/services/messageService.js#L357)

Retire la réaction de idUser sur un message (route DELETE .../reaction).
Vérifie l'appartenance à la conversation et que le message est visible pour lui.
Renvoie le message avec ses réactions à jour.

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

## Returns

`Promise`\<`Object`\>

Le message avec ses réactions à jour
