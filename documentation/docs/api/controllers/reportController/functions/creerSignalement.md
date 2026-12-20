# Function: creerSignalement()

> **creerSignalement**(`req`, `res`): `Object`

Defined in: [controllers/reportController.js:103](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/controllers/reportController.js#L103)

`POST /api/signalements`

Crée un signalement. Le motif choisi et le texte libre sont réunis
dans un seul champ.

## Parameters

### req

`any`

body : typeContenu, idContenu, motif, description (facultatif)

### res

`any`

## Returns

`Object`

201 si créé, 400 si la demande est refusée.
