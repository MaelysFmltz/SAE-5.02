# Function: getConversationsForUser()

> **getConversationsForUser**(`idUser`, `options?`): `Object`[]

Defined in: [models/conversationModel.js:63](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/models/conversationModel.js#L63)

Liste les conversations d'un utilisateur, avec un aperçu du dernier message.
Pour une conversation à 2 (sans titre de groupe), inclut le pseudo de
l'autre membre (autrePseudo) pour l'affichage.

- nonLu : message(s) reçus après le marque-page de lecture de CE membre
  (idDernierMessageLu), pas le flag global Message.lu partagé par tout le groupe.
- Les messages effacés par ce membre (idMessageMasqueJusqua) sont ignorés.
- Les conversations masquées (« supprimées de sa liste ») sont exclues,
  sauf si options.inclureMasquees est vrai.

## Parameters

### idUser

`number`

Utilisateur dont on veut la liste

### options?

Options

#### inclureMasquees?

`boolean`

Inclure les conversations masquées

## Returns

`Object`[]

Les conversations, la plus récemment active en premier
