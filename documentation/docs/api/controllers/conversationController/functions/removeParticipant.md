# Function: removeParticipant()

> **removeParticipant**(`req`, `res`): `Promise`\<`Object`\>

Defined in: [controllers/conversationController.js:144](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/controllers/conversationController.js#L144)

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
