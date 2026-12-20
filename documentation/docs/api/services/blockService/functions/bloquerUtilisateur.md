# Function: bloquerUtilisateur()

> **bloquerUtilisateur**(`idUserBloqueur`, `idUserBloque`, `db?`): `object`

Defined in: [services/blockService.js:18](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/services/blockService.js#L18)

Bloque un utilisateur et supprime les abonnements dans les deux sens
(le tout dans une transaction). Bloquer deux fois ne fait rien de plus.

## Parameters

### idUserBloqueur

`number`

Utilisateur qui bloque.

### idUserBloque

`number`

Utilisateur bloqué.

### db?

`any` = `dbInstance`

## Returns

`object`

### erreur?

> `optional` **erreur?**: `string`

### message?

> `optional` **message?**: `string`

### succes

> **succes**: `boolean`
