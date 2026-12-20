# Function: validateMediaFile()

> **validateMediaFile**(`file`, `buffer`): `object`

Defined in: [utils/mediaValidation.js:113](https://github.com/MaelysFmltz/SAE-5.02/blob/main/src/utils/mediaValidation.js#L113)

Détermine le type de média (image/vidéo) déclaré par le fichier
et vérifie sa taille ainsi que sa signature binaire réelle.

Retourne { typeMedia } en cas de succès, ou lève une erreur avec
un message adapté sinon (utilisable directement dans une réponse
HTTP 400).

## Parameters

### file

`any`

### buffer

`any`

## Returns

`object`

### typeMedia

> **typeMedia**: `string`
