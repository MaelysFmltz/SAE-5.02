# Function: markConversationAsRead()

> **markConversationAsRead**(`idConversation`, `idUser`): `Object`

Defined in: [models/messageModel.js:105](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/models/messageModel.js#L105)

Marque comme lus tous les messages d'une conversation qui n'ont pas été
envoyés par idUser (on ne marque jamais ses propres messages comme "lus par soi-même")

## Parameters

### idConversation

`number`

Identifiant de la conversation

### idUser

`number`

Utilisateur qui lit (ses propres messages ne sont pas touchés)

## Returns

`Object`

Résultat better-sqlite3 (changes = nombre de messages marqués)
