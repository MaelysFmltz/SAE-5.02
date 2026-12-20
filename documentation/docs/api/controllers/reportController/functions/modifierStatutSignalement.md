# Function: modifierStatutSignalement()

> **modifierStatutSignalement**(`req`, `res`): `Object`

Defined in: [controllers/reportController.js:224](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/controllers/reportController.js#L224)

`PATCH /api/signalements/:idSignalement/statut` (staff)

Change le statut d'un signalement. Le modérateur peut joindre un message
pour la personne qui a signalé (enregistré dans reponseModeration).

## Parameters

### req

`any`

body : statut (en_attente, traite, rejete), reponseModeration (facultatif)

### res

`any`

## Returns

`Object`

200, 400 si invalide, 403 si le modérateur est lui-même visé.
