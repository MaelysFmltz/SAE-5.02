# Function: findOrCreateHashtag()

> **findOrCreateHashtag**(`db`, `nom`): `number`

Defined in: [models/hashtagModel.js:17](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/models/hashtagModel.js#L17)

Récupère un hashtag par son nom ou l'insère s'il n'existe pas encore.

## Parameters

### db

`object`

Instance SQLite

### nom

`string`

Nom normalisé du hashtag (sans '#')

## Returns

`number`

idHashtag
