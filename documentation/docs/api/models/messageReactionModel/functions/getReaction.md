# Function: getReaction()

> **getReaction**(`idMessage`, `idUser`): `Object` \| `undefined`

Defined in: [models/messageReactionModel.js:20](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/models/messageReactionModel.js#L20)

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
