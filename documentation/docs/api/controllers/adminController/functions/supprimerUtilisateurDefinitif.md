# Function: supprimerUtilisateurDefinitif()

> **supprimerUtilisateurDefinitif**(`req`, `res`): `Object`

Defined in: [controllers/adminController.js:137](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/controllers/adminController.js#L137)

`DELETE /api/admin/utilisateurs/:idUser`

Supprime un compte de la base avec ses données.
Impossible sur son propre compte ; un compte admin ne peut être
supprimé que par le superadmin.

## Parameters

### req

`any`

### res

`any`

## Returns

`Object`

200, 400, 403, 404 ou 500.
