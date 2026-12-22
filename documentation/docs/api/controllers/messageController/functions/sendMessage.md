# Function: sendMessage()

> **sendMessage**(`req`, `res`): `Promise`\<`Object`\>

Defined in: [controllers/messageController.js:59](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/controllers/messageController.js#L59)

POST /api/conversations/:idConversation/messages   corps : { contenu }
Envoie un message ; répond 201 avec le message créé.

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
