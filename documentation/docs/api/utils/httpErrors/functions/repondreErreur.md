# Function: repondreErreur()

> **repondreErreur**(`res`, `err`, `contexte?`): `any`

Defined in: [utils/httpErrors.js:7](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/utils/httpErrors.js#L7)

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
