# Function: editMessage()

> **editMessage**(`idConversation`, `idUser`, `idMessage`, `contenu`): `Promise`\<`Object`\>

Defined in: [services/messageService.js:257](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/services/messageService.js#L257)

Modifie le texte d'un message.
Seul l'auteur peut modifier (403), et pas un message supprimé (400).
Le nouveau texte passe par la même validation qu'à l'envoi.
Renvoie le message mis à jour (date de modification remplie) avec ses réactions.

## Parameters

### idConversation

`number`

Identifiant de la conversation

### idUser

`number`

Identifiant de l'utilisateur connecté

### idMessage

`number`

Identifiant du message

### contenu

`string`

Nouveau texte

## Returns

`Promise`\<`Object`\>

Le message modifié avec ses réactions
