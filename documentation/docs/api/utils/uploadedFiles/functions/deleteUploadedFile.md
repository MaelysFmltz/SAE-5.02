# Function: deleteUploadedFile()

> **deleteUploadedFile**(`filename`): `Promise`\<`void`\>

Defined in: [utils/uploadedFiles.js:15](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/utils/uploadedFiles.js#L15)

Supprime un fichier utilisateur (publication, Duo, collage,
avatar...) uniquement s'il se trouve directement dans le
dossier uploads, jamais via un chemin fourni par le client.

## Parameters

### filename

`any`

## Returns

`Promise`\<`void`\>
