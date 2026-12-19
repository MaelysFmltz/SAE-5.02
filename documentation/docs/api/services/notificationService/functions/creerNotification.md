# Function: creerNotification()

> **creerNotification**(`idDestinataire`, `idActeur`, `type`, `idSource?`): `any`

Defined in: [services/notificationService.js:52](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/services/notificationService.js#L52)

Crée une notification. Volontairement SYNCHRONE (pas de await nécessaire)
et qui ne plante JAMAIS : une notification ratée ne doit pas empêcher
un like ou un message de fonctionner chez les autres.

## Parameters

### idDestinataire

`number`

qui reçoit la notification

### idActeur

`number`

qui a fait l'action

### type

`string`

un des types de TYPES_VALIDES

### idSource?

`number` \| `null`

id de la page où mène la notification

## Returns

`any`
