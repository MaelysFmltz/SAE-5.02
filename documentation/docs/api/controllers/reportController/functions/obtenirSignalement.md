# Function: obtenirSignalement()

> **obtenirSignalement**(`req`, `res`): `Object`

Defined in: [controllers/reportController.js:146](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/controllers/reportController.js#L146)

`GET /api/signalements/:idSignalement`

Renvoie un signalement. Visible par le staff ou par la personne qui l'a créé.

## Parameters

### req

`any`

### res

`any`

## Returns

`Object`

200, 403 si pas autorisé, 404 si introuvable.
