# Function: modifierStatutUtilisateur()

> **modifierStatutUtilisateur**(`req`, `res`): `Object`

Defined in: [controllers/adminController.js:39](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/controllers/adminController.js#L39)

`PATCH /api/admin/utilisateurs/:idUser/statut`

Suspend, réactive ou supprime un compte.
Le statut « supprime » est réservé aux admins.

## Parameters

### req

`any`

body : statut (actif, suspendu, supprime)

### res

`any`

## Returns

`Object`

200, 400 si refusé, 403 si pas assez de droits.
