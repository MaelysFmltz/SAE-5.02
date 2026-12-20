# Function: modifierStatutSignalement()

> **modifierStatutSignalement**(`db`, `idSignalement`, `statut`, `idUserConnecte`): `object`

Defined in: [services/reportService.js:245](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/services/reportService.js#L245)

Change le statut d'un signalement.
Refusé (code 403) si le modérateur est lui-même visé par le signalement.

## Parameters

### db

`any`

### idSignalement

`number`

### statut

`string`

en_attente, traite ou rejete.

### idUserConnecte

`number`

Modérateur qui traite le signalement.

## Returns

`object`

### code?

> `optional` **code?**: `number`

### erreur?

> `optional` **erreur?**: `string`

### succes

> **succes**: `boolean`
