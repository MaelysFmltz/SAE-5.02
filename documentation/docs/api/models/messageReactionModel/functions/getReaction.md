# Function: getReaction()

> **getReaction**(`idMessage`, `idUser`): `Object` \| `undefined`

Defined in: [models/messageReactionModel.js:20](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/models/messageReactionModel.js#L20)

Renvoie la réaction d'un utilisateur sur un message ({ idMessage, idUser, emoji }),
ou undefined s'il n'a pas réagi. Sert à savoir si un clic doit ajouter,
remplacer ou retirer la réaction (voir messageService.reagirMessage).

## Parameters

### idMessage

`number`

Identifiant du message

### idUser

`number`

Identifiant de l'utilisateur

## Returns

`Object` \| `undefined`

{ idMessage, idUser, emoji } ou undefined
