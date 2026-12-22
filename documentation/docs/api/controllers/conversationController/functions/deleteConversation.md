# Function: deleteConversation()

> **deleteConversation**(`req`, `res`): `Promise`\<`Object`\>

Defined in: [controllers/conversationController.js:196](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/controllers/conversationController.js#L196)

DELETE /api/conversations/:idConversation
Groupe : le chef le supprime pour tout le monde.
Conversation directe : retirée de la liste de l'utilisateur seulement.
Le champ « resultat » ('supprimee' ou 'masquee') indique ce qui a été fait.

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
