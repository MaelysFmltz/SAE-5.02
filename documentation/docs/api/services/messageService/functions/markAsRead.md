# Function: markAsRead()

> **markAsRead**(`idConversation`, `idUser`): `Promise`\<`Object`\>

Defined in: [services/messageService.js:238](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/services/messageService.js#L238)

Marque la conversation comme lue pour idUser : pose « lu » sur les messages des
autres (indicateur global) ET avance son marque-page personnel
(idDernierMessageLu), qui sert au compteur de messages non lus.

## Parameters

### idConversation

`number`

Identifiant de la conversation

### idUser

`number`

Identifiant de l'utilisateur connecté

## Returns

`Promise`\<`Object`\>

Résultat better-sqlite3 du marquage
