# Function: removeParticipant()

> **removeParticipant**(`req`, `res`): `Promise`\<`Object`\>

Defined in: [controllers/conversationController.js:144](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/controllers/conversationController.js#L144)

DELETE /api/conversations/:idConversation/members/:idUser
Retire un membre du groupe (chef uniquement) ; renvoie { membres }.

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
