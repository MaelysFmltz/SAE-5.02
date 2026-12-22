# Function: bloquerUtilisateur()

> **bloquerUtilisateur**(`idUserBloqueur`, `idUserBloque`, `db?`): \{ `erreur`: `string`; `message?`: `undefined`; `succes`: `boolean`; \} \| \{ `erreur?`: `undefined`; `message`: `string`; `succes`: `boolean`; \} \| \{ `erreur?`: `undefined`; `message?`: `undefined`; `succes`: `boolean`; \}

Defined in: [services/blockService.js:6](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/services/blockService.js#L6)

Bloque un utilisateur cible et supprime immédiatement toute relation sociale réciproque.

## Parameters

### idUserBloqueur

`any`

### idUserBloque

`any`

### db?

`any` = `dbInstance`

## Returns

\{ `erreur`: `string`; `message?`: `undefined`; `succes`: `boolean`; \} \| \{ `erreur?`: `undefined`; `message`: `string`; `succes`: `boolean`; \} \| \{ `erreur?`: `undefined`; `message?`: `undefined`; `succes`: `boolean`; \}
