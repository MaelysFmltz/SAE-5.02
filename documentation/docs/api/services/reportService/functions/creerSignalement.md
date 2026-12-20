# Function: creerSignalement()

> **creerSignalement**(`db`, `idUserAuteur`, `typeContenu`, `idContenu`, `motif`): `object`

Defined in: [services/reportService.js:36](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/services/reportService.js#L36)

Vérifie la demande puis enregistre le signalement.

Refusé si : type inconnu, motif vide ou de plus de 500 caractères,
contenu déjà signalé par la même personne, contenu introuvable,
ou message d'une conversation dont on ne fait pas partie.

## Parameters

### db

`any`

### idUserAuteur

`number`

Utilisateur qui signale.

### typeContenu

`string`

publication, commentaire, utilisateur, media ou message.

### idContenu

`number`

Id du contenu signalé.

### motif

`string`

Raison du signalement.

## Returns

`object`

### erreur?

> `optional` **erreur?**: `string`

### idSignalement?

> `optional` **idSignalement?**: `number`

### succes

> **succes**: `boolean`
