# Function: deleteConversation()

> **deleteConversation**(`idConversation`): `Object`

Defined in: [models/conversationModel.js:163](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/models/conversationModel.js#L163)

Supprime définitivement une conversation (cascade sur ConversationMembre
et Message via ON DELETE CASCADE)

## Parameters

### idConversation

`number`

Identifiant de la conversation

## Returns

`Object`

Résultat better-sqlite3
