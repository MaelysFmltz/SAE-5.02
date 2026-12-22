# Function: getMessages()

> **getMessages**(`req`, `res`): `Promise`\<`Object`\>

Defined in: [controllers/messageController.js:41](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/controllers/messageController.js#L41)

GET /api/conversations/:idConversation/messages
Renvoie les messages de la conversation (avec leurs réactions) en JSON.
Appelé au chargement de la page puis toutes les 3 s par public/js/messages.js.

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
