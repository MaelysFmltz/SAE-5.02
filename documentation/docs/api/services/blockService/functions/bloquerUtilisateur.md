# Function: bloquerUtilisateur()

> **bloquerUtilisateur**(`idUserBloqueur`, `idUserBloque`, `db?`): \{ `erreur`: `string`; `message?`: `undefined`; `succes`: `boolean`; \} \| \{ `erreur?`: `undefined`; `message`: `string`; `succes`: `boolean`; \} \| \{ `erreur?`: `undefined`; `message?`: `undefined`; `succes`: `boolean`; \}

Defined in: [services/blockService.js:6](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/services/blockService.js#L6)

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
