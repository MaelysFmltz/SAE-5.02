# Function: export=()

> **export=**(`req`, `res`, `next`): `any`

Defined in: [middlewares/superAdminMiddleware.js:15](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/middlewares/superAdminMiddleware.js#L15)

Laisse passer uniquement le superadmin défini dans le .env
(SUPERADMIN_PSEUDO ou SUPERADMIN_EMAIL).
Répond 401 si personne n'est connecté, 403 sinon.

## Parameters

### req

`any`

### res

`any`

### next

`any`

## Returns

`any`
