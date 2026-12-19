# Function: findDirectConversationBetween()

> **findDirectConversationBetween**(`idUserA`, `idUserB`): `Object` \| `undefined`

Defined in: [models/conversationModel.js:34](https://github.com/MaelysFmltz/SAE-5.02/blob/b3c02d75319c76cfdfe12d58bfab29c8ac7ad99a/src/models/conversationModel.js#L34)

Cherche une conversation à 2 (sans titre de groupe) qui contient EXACTEMENT
ces deux utilisateurs, ni plus ni moins. Sert à éviter de dupliquer une
conversation privée déjà existante entre deux personnes.

## Parameters

### idUserA

`number`

Premier utilisateur

### idUserB

`number`

Second utilisateur

## Returns

`Object` \| `undefined`

{ idConversation } si elle existe, sinon undefined
