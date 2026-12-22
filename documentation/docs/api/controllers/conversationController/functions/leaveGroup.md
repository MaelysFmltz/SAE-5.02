# Function: leaveGroup()

> **leaveGroup**(`req`, `res`): `Promise`\<`Object`\>

Defined in: [controllers/conversationController.js:238](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/controllers/conversationController.js#L238)

POST /api/conversations/:idConversation/leave
Quitter un groupe (impossible pour le chef, qui doit le supprimer).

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
