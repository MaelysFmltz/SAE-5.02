# Function: deleteMessage()

> **deleteMessage**(`idConversation`, `idUser`, `idMessage`): `Promise`\<`Object`\>

Defined in: [services/messageService.js:286](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/services/messageService.js#L286)

Supprime un message « en douceur » : la ligne reste en base, mais son texte est
effacé et il s'affiche « Ce message a été supprimé ».
Autorisé pour l'auteur du message, ou pour le chef (créateur) d'un groupe
qui modère ; sinon 403. Un message déjà supprimé renvoie 400.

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

## Returns

`Promise`\<`Object`\>

Le message marqué supprimé
