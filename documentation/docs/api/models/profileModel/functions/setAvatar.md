# Function: setAvatar()

> **setAvatar**(`idUser`, `nomMedia`, `typeMedia`): `void`

Defined in: [models/profileModel.js:97](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/models/profileModel.js#L97)

Enregistre un nouveau média (idPubli NULL, réservé à l'avatar)
et le définit comme photo de profil de l'utilisateur, en une
seule transaction. Crée la ligne Profil si elle n'existait pas
encore.

## Parameters

### idUser

`any`

### nomMedia

`any`

### typeMedia

`any`

## Returns

`void`
