# Function: creerNotification()

> **creerNotification**(`idDestinataire`, `idActeur`, `type`, `idSource?`): `any`

Defined in: [services/notificationService.js:52](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/services/notificationService.js#L52)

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
