# Function: sendMessage()

> **sendMessage**(`idConversation`, `idUser`, `contenu`): `Promise`\<`Object`\>

Defined in: [services/messageService.js:179](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/services/messageService.js#L179)

Envoie un message dans une conversation.
Vérifie : appartenance à la conversation (403), blocage en conversation directe (403),
contenu valide (400). L'enregistrement et la réapparition de la conversation chez
ceux qui l'avaient masquée se font dans une même transaction.
Renvoie le message créé, avec une liste de réactions vide.

## Parameters

### idConversation

`number`

Identifiant de la conversation

### idUser

`number`

Identifiant de l'utilisateur connecté

### contenu

`string`

Texte du message

## Returns

`Promise`\<`Object`\>

Le message créé (reactions: [])
