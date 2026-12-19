# Function: addParticipants()

> **addParticipants**(`req`, `res`): `Promise`\<`Object`\>

Defined in: [controllers/conversationController.js:119](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/controllers/conversationController.js#L119)

POST /api/conversations/:idConversation/members   corps : { idUsers: [...] }
Ajoute des participants au groupe (chef uniquement) ; renvoie { membres }.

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
