# Function: obtenirSignalements()

> **obtenirSignalements**(`req`, `res`): `Object`[]

Defined in: [controllers/reportController.js:181](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/controllers/reportController.js#L181)

`GET /api/signalements` (staff)

Liste tous les signalements pour le panneau de modération.
Ceux qui visent le modérateur connecté sont retirés.

## Parameters

### req

`any`

### res

`any`

## Returns

`Object`[]

200 avec la liste.
