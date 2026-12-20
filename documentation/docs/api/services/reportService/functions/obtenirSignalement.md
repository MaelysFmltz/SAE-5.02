# Function: obtenirSignalement()

> **obtenirSignalement**(`db`, `idSignalement`, `idUserConnecte`): `Object` \| `null`

Defined in: [services/reportService.js:180](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/services/reportService.js#L180)

Renvoie un signalement, sauf s'il vise l'utilisateur connecté :
un modérateur ne doit pas voir les signalements qui le concernent.

## Parameters

### db

`any`

### idSignalement

`number`

### idUserConnecte

`number`

## Returns

`Object` \| `null`
