# Function: getMessages()

> **getMessages**(`idConversation`, `idUser`): `Promise`\<`Object`[]\>

Defined in: [services/messageService.js:209](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/services/messageService.js#L209)

Renvoie les messages d'une conversation vus par idUser, du plus ancien au plus
récent, chacun avec ses réactions regroupées. Les messages que ce membre a effacés
de son historique (idMessageMasqueJusqua) sont exclus.
Les réactions sont chargées en une seule requête puis réparties par message.

## Parameters

### idConversation

`number`

Identifiant de la conversation

### idUser

`number`

Identifiant de l'utilisateur connecté

## Returns

`Promise`\<`Object`[]\>

Les messages avec leurs réactions
