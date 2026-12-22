# Function: markAsRead()

> **markAsRead**(`req`, `res`): `Promise`\<`Object`\>

Defined in: [controllers/messageController.js:78](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/controllers/messageController.js#L78)

PUT /api/conversations/:idConversation/read
Marque la conversation comme lue pour l'utilisateur connecté.

## Parameters

### req

`Object`

Requête Express (req.params, req.body, req.user.idUser posé par authMiddleware)

### res

`Object`

Réponse Express

## Returns

`Promise`\<`Object`\>

La réponse JSON envoyée (ou l'erreur via repondreErreur)
