# Function: notifierReactionMessage()

> **notifierReactionMessage**(`idConversation`, `idMessage`, `idActeur`): `void`

Defined in: [services/notificationService.js:254](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/services/notificationService.js#L254)

À appeler après une réaction posée sur un message.
Notifie l'auteur du message (idSource = la conversation), sauf s'il a quitté
la conversation ou effacé cette partie de l'historique pour lui-même.

## Parameters

### idConversation

`any`

### idMessage

`any`

### idActeur

`any`

## Returns

`void`
