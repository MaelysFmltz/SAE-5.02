# Function: deleteConversation()

> **deleteConversation**(`idConversation`): `Object`

Defined in: [models/conversationModel.js:163](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/models/conversationModel.js#L163)

Supprime définitivement une conversation (cascade sur ConversationMembre
et Message via ON DELETE CASCADE)

## Parameters

### idConversation

`number`

Identifiant de la conversation

## Returns

`Object`

Résultat better-sqlite3
