# Function: modifierStatut()

> **modifierStatut**(`db?`, `idUser`, `statut`, `idUserConnecte?`, `operateurRole?`): `object`

Defined in: [services/userService.js:112](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/services/userService.js#L112)

Change le statut d'un compte (actif, suspendu ou supprime).
On ne peut pas modifier son propre statut, et seul un admin
peut modifier le statut d'un autre admin.

## Parameters

### db?

`any` = `dbInstance`

### idUser

`number`

Compte visé.

### statut

`string`

actif, suspendu ou supprime.

### idUserConnecte?

`number` \| `null`

Personne qui fait l'action.

### operateurRole?

`string` \| `null`

Son rôle.

## Returns

`object`

### erreur?

> `optional` **erreur?**: `string`

### succes

> **succes**: `boolean`
