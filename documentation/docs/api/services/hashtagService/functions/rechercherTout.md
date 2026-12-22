# Function: rechercherTout()

> **rechercherTout**(`db`, `query`, `idCurrentUser`): `object`

Defined in: [services/hashtagService.js:46](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/services/hashtagService.js#L46)

Recherche globale unifiée (profils, hashtags et publications) avec respect strict de la confidentialité et des blocages

## Parameters

### db

`object`

Instance SQLite

### query

`string`

Terme recherché

### idCurrentUser

`number`

Identifiant de l'utilisateur demandeur

## Returns

`object`

### hashtags

> **hashtags**: `object`[]

### publications

> **publications**: `any`

### utilisateurs

> **utilisateurs**: `any`
