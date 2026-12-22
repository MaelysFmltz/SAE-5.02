# Function: markAsRead()

> **markAsRead**(`idConversation`, `idUser`): `Promise`\<`Object`\>

Defined in: [services/messageService.js:238](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/services/messageService.js#L238)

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
