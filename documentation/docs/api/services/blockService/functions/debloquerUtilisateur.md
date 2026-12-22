# Function: debloquerUtilisateur()

> **debloquerUtilisateur**(`idUserBloqueur`, `idUserBloque`, `db?`): \{ `erreur`: `string`; `succes`: `boolean`; \} \| \{ `erreur?`: `undefined`; `succes`: `boolean`; \}

Defined in: [services/blockService.js:50](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/services/blockService.js#L50)

Retire le blocage d'un utilisateur cible.

## Parameters

### idUserBloqueur

`any`

### idUserBloque

`any`

### db?

`any` = `dbInstance`

## Returns

\{ `erreur`: `string`; `succes`: `boolean`; \} \| \{ `erreur?`: `undefined`; `succes`: `boolean`; \}
