# Function: masquerPourMembre()

> **masquerPourMembre**(`idConversation`, `idUser`): `Object`

Defined in: [models/conversationMemberModel.js:91](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/models/conversationMemberModel.js#L91)

Retire la conversation de la liste d'UN membre et efface son historique pour lui seul :
les messages actuels ne lui seront plus jamais renvoyés, et ils sont considérés comme lus.

## Parameters

### idConversation

`number`

Identifiant de la conversation

### idUser

`number`

Membre qui retire la conversation de sa liste

## Returns

`Object`

Résultat better-sqlite3
