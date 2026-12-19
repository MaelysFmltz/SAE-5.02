# Function: retirerReaction()

> **retirerReaction**(`req`, `res`): `Promise`\<`Object`\>

Defined in: [controllers/messageController.js:177](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/controllers/messageController.js#L177)

DELETE /api/conversations/:idConversation/messages/:idMessage/reaction
Retire sa réaction ; répond avec le message à jour.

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
