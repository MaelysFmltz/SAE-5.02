# Function: updateContenu()

> **updateContenu**(`idMessage`, `contenu`): `Object`

Defined in: [models/messageModel.js:71](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/models/messageModel.js#L71)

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
