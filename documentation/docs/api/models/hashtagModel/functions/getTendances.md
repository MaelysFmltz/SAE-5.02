# Function: getTendances()

> **getTendances**(`db`, `limit?`): `object`[]

Defined in: [models/hashtagModel.js:70](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/models/hashtagModel.js#L70)

Récupère les hashtags les plus populaires basés UNIQUEMENT sur les publications publiques.
Les publications en visibilité privée/amis et les messages n'y figurent pas.

## Parameters

### db

`object`

Instance SQLite

### limit?

`number` = `10`

## Returns

`object`[]
