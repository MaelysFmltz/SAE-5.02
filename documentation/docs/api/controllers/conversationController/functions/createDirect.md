# Function: createDirect()

> **createDirect**(`req`, `res`): `Promise`\<`Object`\>

Defined in: [controllers/conversationController.js:57](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/controllers/conversationController.js#L57)

POST /api/conversations/direct   corps : { idUserDestinataire }
Ouvre une conversation privée (ou réutilise celle qui existe déjà) ;
répond 201 avec { idConversation }.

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
