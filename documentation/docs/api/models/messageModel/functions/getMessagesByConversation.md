# Function: getMessagesByConversation()

> **getMessagesByConversation**(`idConversation`, `apresIdMessage?`): `Object`[]

Defined in: [models/messageModel.js:40](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/models/messageModel.js#L40)

Récupère les messages d'une conversation, triés du plus ancien au plus récent.
apresIdMessage permet d'ignorer l'historique qu'un membre a effacé pour lui-même
(seuls les messages d'identifiant strictement supérieur sont renvoyés).

## Parameters

### idConversation

`number`

Identifiant de la conversation

### apresIdMessage?

`number` = `0`

Ne renvoyer que les messages d'id strictement supérieur

## Returns

`Object`[]

Les messages, du plus ancien au plus récent
