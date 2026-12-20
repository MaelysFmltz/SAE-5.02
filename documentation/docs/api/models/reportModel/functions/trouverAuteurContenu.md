# Function: trouverAuteurContenu()

> **trouverAuteurContenu**(`db`, `typeContenu`, `idContenu`): `number` \| `null`

Defined in: [models/reportModel.js:189](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/models/reportModel.js#L189)

Retrouve l'id de l'auteur du contenu signalé.
Pour un message, le nom de la colonne de l'expéditeur est détecté,
car il a changé selon les versions de la base.

## Parameters

### db

`any`

### typeContenu

`string`

### idContenu

`number`

## Returns

`number` \| `null`
