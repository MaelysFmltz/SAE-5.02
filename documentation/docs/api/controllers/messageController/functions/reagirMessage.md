# Function: reagirMessage()

> **reagirMessage**(`req`, `res`): `Promise`\<`Object`\>

Defined in: [controllers/messageController.js:156](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/controllers/messageController.js#L156)

PUT /api/conversations/:idConversation/messages/:idMessage/reaction   corps : { emoji }
Pose, change ou retire (même emoji) sa réaction ; répond avec le message à jour.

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
