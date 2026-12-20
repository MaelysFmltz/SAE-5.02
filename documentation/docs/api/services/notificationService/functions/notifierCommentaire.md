# Function: notifierCommentaire()

> **notifierCommentaire**(`idPubli`, `idActeur`, `idParent?`): `void`

Defined in: [services/notificationService.js:231](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/services/notificationService.js#L231)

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
