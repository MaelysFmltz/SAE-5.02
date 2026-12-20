# Function: export=()

> **export=**(`req`, `res`, `next`): `any`

Defined in: [middlewares/adminMiddleware.js:15](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/middlewares/adminMiddleware.js#L15)

Laisse passer les admins et le superadmin, sinon répond 403.
Le superadmin est reconnu par l'id -999, le rôle superadmin
ou le pseudo défini dans le .env.

## Parameters

### req

`any`

### res

`any`

### next

`any`

## Returns

`any`
