# Function: notifierLikeCommentaire()

> **notifierLikeCommentaire**(`idComm`, `idActeur`): `void`

Defined in: [services/notificationService.js:211](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/services/notificationService.js#L211)

À appeler après chaque réaction sur un commentaire (like, dislike ou retrait).
Notifie l'auteur du commentaire uniquement si l'état actuel est un LIKE.
idSource = la publication, pour que la notification mène à la bonne page.

## Parameters

### idComm

`any`

### idActeur

`any`

## Returns

`void`
