# Function: setReaction()

> **setReaction**(`idMessage`, `idUser`, `emoji`): `Object`

Defined in: [models/messageReactionModel.js:34](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/models/messageReactionModel.js#L34)

Pose ou remplace la réaction d'un utilisateur sur un message.

## Parameters

### idMessage

`number`

Identifiant du message

### idUser

`number`

Identifiant de l'utilisateur

### emoji

`string`

Emoji choisi (parmi EMOJIS_AUTORISES)

## Returns

`Object`

Résultat better-sqlite3
