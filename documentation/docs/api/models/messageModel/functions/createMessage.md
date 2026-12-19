# Function: createMessage()

> **createMessage**(`idConversation`, `idUser`, `contenu`): `Object`

Defined in: [models/messageModel.js:23](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/models/messageModel.js#L23)

Enregistre un nouveau message dans une conversation et retourne la ligne
complète telle qu'enregistrée (dateEnvoi générée par SQLite incluse) :
le simple lastInsertRowid ne suffit pas au front pour afficher l'heure
d'envoi sans recharger la page.

## Parameters

### idConversation

`number`

Identifiant de la conversation

### idUser

`number`

Identifiant de l'auteur

### contenu

`string`

Texte déjà validé et nettoyé

## Returns

`Object`

Le message enregistré (idMessage, contenu, dateEnvoi, lu...)
