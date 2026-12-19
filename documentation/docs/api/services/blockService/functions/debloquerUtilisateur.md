# Function: debloquerUtilisateur()

> **debloquerUtilisateur**(`idUserBloqueur`, `idUserBloque`, `db?`): \{ `erreur`: `string`; `succes`: `boolean`; \} \| \{ `erreur?`: `undefined`; `succes`: `boolean`; \}

Defined in: [services/blockService.js:50](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/services/blockService.js#L50)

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
