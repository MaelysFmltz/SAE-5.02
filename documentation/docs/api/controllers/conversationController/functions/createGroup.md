# Function: createGroup()

> **createGroup**(`req`, `res`): `Promise`\<`Object`\>

Defined in: [controllers/conversationController.js:79](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/controllers/conversationController.js#L79)

POST /api/conversations/group   corps : { membres: [idUser...], titreGroupe? }
Crée un groupe dont l'utilisateur connecté devient le chef ;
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
