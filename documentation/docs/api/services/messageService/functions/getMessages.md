# Function: getMessages()

> **getMessages**(`idConversation`, `idUser`): `Promise`\<`Object`[]\>

Defined in: [services/messageService.js:209](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/services/messageService.js#L209)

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
