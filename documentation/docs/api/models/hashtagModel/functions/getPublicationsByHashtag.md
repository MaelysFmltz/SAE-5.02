# Function: getPublicationsByHashtag()

> **getPublicationsByHashtag**(`db`, `nom`, `idCurrentUser`): `any`[]

Defined in: [models/hashtagModel.js:94](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/models/hashtagModel.js#L94)

Récupère les publications associées à un hashtag en respectant scrupuleusement la visibilité :
- Publication publique (visibilite = 1)
- OU auteur est l'utilisateur connecté
- OU publication 'amis uniquement' ET l'utilisateur connecté est un ami réciproque de l'auteur

## Parameters

### db

`object`

Instance SQLite

### nom

`string`

Nom du hashtag (sans '#')

### idCurrentUser

`number`

ID de l'utilisateur effectuant la requête

## Returns

`any`[]

Liste des publications filtrées
