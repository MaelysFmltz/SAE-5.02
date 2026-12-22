# Function: updateContenu()

> **updateContenu**(`idMessage`, `contenu`): `Object`

Defined in: [models/messageModel.js:71](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/models/messageModel.js#L71)

Remplace le contenu d'un message et marque sa date de modification
(affichée côté front comme badge "modifié")

## Parameters

### idMessage

`number`

Identifiant du message

### contenu

`string`

Nouveau texte (déjà validé)

## Returns

`Object`

Le message mis à jour
