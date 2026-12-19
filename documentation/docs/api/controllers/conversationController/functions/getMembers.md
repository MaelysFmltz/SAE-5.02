# Function: getMembers()

> **getMembers**(`req`, `res`): `Promise`\<`Object`\>

Defined in: [controllers/conversationController.js:101](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/controllers/conversationController.js#L101)

GET /api/conversations/:idConversation/members
Renvoie { membres } (réservé aux membres de la conversation).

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
