# Function: rechercherTout()

> **rechercherTout**(`db`, `query`, `idCurrentUser`): `object`

Defined in: [services/hashtagService.js:46](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/services/hashtagService.js#L46)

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
