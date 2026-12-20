# Function: supprimerDefinitivement()

> **supprimerDefinitivement**(`db?`, `idUser`, `idUserConnecte?`): `object`

Defined in: [services/userService.js:166](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/services/userService.js#L166)

Supprime un compte de la base. Ses publications, commentaires, messages, etc.
sont supprimés avec lui grâce aux clés étrangères (ON DELETE CASCADE).

## Parameters

### db?

`any` = `dbInstance`

### idUser

`number`

Compte à supprimer.

### idUserConnecte?

`number` \| `null`

Personne qui fait l'action (ne peut pas se supprimer elle-même).

## Returns

`object`

### erreur?

> `optional` **erreur?**: `string`

### succes

> **succes**: `boolean`
