# Function: notifierCommentaire()

> **notifierCommentaire**(`idPubli`, `idActeur`, `idParent?`): `void`

Defined in: [services/notificationService.js:231](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/services/notificationService.js#L231)

À appeler après la création d'un commentaire.
Sans idParent : notifie l'auteur de la publication ('commentaire').
Avec idParent : notifie l'auteur du commentaire parent ('reponse_commentaire').

## Parameters

### idPubli

`any`

### idActeur

`any`

### idParent?

`null` = `null`

## Returns

`void`
