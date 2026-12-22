# Function: repondreErreur()

> **repondreErreur**(`res`, `err`, `contexte?`): `any`

Defined in: [utils/httpErrors.js:7](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/utils/httpErrors.js#L7)

Réponse d'erreur homogène pour les contrôleurs :
- erreur « métier » (avec err.status, levée volontairement par un service) :
  son message est renvoyé tel quel ;
- erreur inattendue (SQL, bug…) : message générique, détail uniquement dans les logs serveur.

## Parameters

### res

`any`

### err

`any`

### contexte?

`string` = `'Erreur serveur'`

## Returns

`any`
