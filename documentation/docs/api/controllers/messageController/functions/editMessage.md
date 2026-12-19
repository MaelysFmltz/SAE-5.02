# Function: editMessage()

> **editMessage**(`req`, `res`): `Promise`\<`Object`\>

Defined in: [controllers/messageController.js:114](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/controllers/messageController.js#L114)

PUT /api/conversations/:idConversation/messages/:idMessage   corps : { contenu }
Modifie son propre message ; répond avec le message mis à jour.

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
