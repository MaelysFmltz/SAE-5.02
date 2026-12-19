# Function: markAsReadForMember()

> **markAsReadForMember**(`idConversation`, `idUser`): `Object`

Defined in: [models/conversationMemberModel.js:74](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/models/conversationMemberModel.js#L74)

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
