# Function: getTendances()

> **getTendances**(`db`, `limit?`): `object`[]

Defined in: [models/hashtagModel.js:70](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/models/hashtagModel.js#L70)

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
