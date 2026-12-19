# Function: softDeleteMessage()

> **softDeleteMessage**(`idMessage`): `Object`

Defined in: [models/messageModel.js:86](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/models/messageModel.js#L86)

Supprime "en douceur" un message : le contenu est effacé et le flag
supprime posé, mais la ligne reste en base (trace "message supprimé"
affichée côté front, à la place du contenu)

## Parameters

### idMessage

`number`

Identifiant du message

## Returns

`Object`

Le message marqué supprimé (contenu vide, supprime = 1)
