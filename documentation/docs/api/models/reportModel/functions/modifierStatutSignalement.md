# Function: modifierStatutSignalement()

> **modifierStatutSignalement**(`db`, `idSignalement`, `statut`, `idModerateur?`): `any`

Defined in: [models/reportModel.js:160](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/models/reportModel.js#L160)

Met à jour le statut d'un signalement.
Si la base a la colonne idModerateur, enregistre aussi qui l'a traité et quand.

## Parameters

### db

`any`

### idSignalement

`number`

### statut

`string`

### idModerateur?

`number` \| `null`

## Returns

`any`
