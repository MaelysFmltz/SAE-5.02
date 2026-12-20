# Function: modifierRoleUtilisateur()

> **modifierRoleUtilisateur**(`req`, `res`): `Object`

Defined in: [controllers/adminController.js:85](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/controllers/adminController.js#L85)

`PATCH /api/admin/utilisateurs/:idUser/role`

Change le rôle d'un compte. On ne peut pas changer son propre rôle,
et seul le superadmin peut nommer ou modifier un admin.

## Parameters

### req

`any`

body : role (user, moderator, admin)

### res

`any`

## Returns

`Object`

200, 400 si invalide, 403 si interdit, 404 si introuvable.
