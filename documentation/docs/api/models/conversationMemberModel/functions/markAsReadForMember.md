# Function: markAsReadForMember()

> **markAsReadForMember**(`idConversation`, `idUser`): `Object`

Defined in: [models/conversationMemberModel.js:74](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/models/conversationMemberModel.js#L74)

Avance le "marque-page" de lecture d'UN membre : tous les messages actuels de la
conversation sont considérés comme lus pour lui seul, pas pour les autres membres.

## Parameters

### idConversation

`number`

Identifiant de la conversation

### idUser

`number`

Membre qui a lu

## Returns

`Object`

Résultat better-sqlite3
