# Variable: export=

> **export=**: `object`

Defined in: [services/conversationService.js:446](https://github.com/MaelysFmltz/SAE-5.02/blob/afb3703496107f551593834b6e9d13723308e070/src/services/conversationService.js#L446)

## Type Declaration

### addParticipants

> **addParticipants**: (`idConversation`, `idUserCourant`, `idUsers`) => `Promise`\<`Object`[]\>

Ajoute des participants à un groupe.
Conditions : être membre ET chef du groupe, la conversation doit être un groupe,
les utilisateurs doivent exister. Les doublons et les personnes déjà membres sont
ignorés ; s'il ne reste personne à ajouter, erreur 400.
Renvoie la nouvelle liste des membres.

#### Parameters

##### idConversation

`number`

Identifiant de la conversation

##### idUserCourant

`number`

Identifiant de l'utilisateur connecté

##### idUsers

(`string` \| `number`)[]

Utilisateurs à ajouter

#### Returns

`Promise`\<`Object`[]\>

La nouvelle liste des membres

### createDirectConversation

> **createDirectConversation**: (`idUserCourant`, `idUserDestinataire`) => `Promise`\<`number`\>

Crée une conversation privée entre 2 utilisateurs, ou réutilise celle
qui existe déjà entre eux s'il y en a une

#### Parameters

##### idUserCourant

`number`

Identifiant de l'utilisateur connecté

##### idUserDestinataire

`string` \| `number`

L'autre personne

#### Returns

`Promise`\<`number`\>

L'identifiant de la conversation (nouvelle ou existante)

### createGroupConversation

> **createGroupConversation**: (`idUserCourant`, `membres`, `titreGroupe?`) => `Promise`\<`number`\>

Crée une conversation de groupe. idUserCourant est automatiquement ajouté
s'il n'est pas déjà dans la liste des membres

#### Parameters

##### idUserCourant

`number`

Identifiant de l'utilisateur connecté

##### membres

(`string` \| `number`)[]

Les autres membres (au moins 2)

##### titreGroupe?

`string`

Titre (« Nouveau groupe » par défaut)

#### Returns

`Promise`\<`number`\>

L'identifiant du groupe créé

### deleteConversation

> **deleteConversation**: (`idConversation`, `idUserCourant`) => `Promise`\<`"supprimee"` \| `"masquee"`\>

Supprime une conversation.
- Groupe : réservé au chef, supprimé pour TOUT le monde.
- Conversation directe : supprimée de la liste de l'utilisateur seulement
  (l'autre personne garde son historique) — voir masquerConversation.
Retourne 'supprimee' ou 'masquee' selon ce qui a été fait.

#### Parameters

##### idConversation

`number`

Identifiant de la conversation

##### idUserCourant

`number`

Identifiant de l'utilisateur connecté

#### Returns

`Promise`\<`"supprimee"` \| `"masquee"`\>

Ce qui a été fait

### ensureIsMember

> **ensureIsMember**: (`idConversation`, `idUser`) => `void`

Vérifie qu'un utilisateur a le droit d'agir dans une conversation.

#### Parameters

##### idConversation

`number`

Identifiant de la conversation

##### idUser

`number`

Identifiant de l'utilisateur connecté

#### Returns

`void`

### getConversationMembers

> **getConversationMembers**: (`idConversation`, `idUserCourant`) => `Object`[]

Liste des membres d'une conversation (pseudo, estCreateur...).
Réservé aux membres de la conversation (403 sinon).

#### Parameters

##### idConversation

`number`

Identifiant de la conversation

##### idUserCourant

`number`

Identifiant de l'utilisateur connecté

#### Returns

`Object`[]

Les membres { idUser, pseudo, estCreateur }

### getConversationPourMembre

> **getConversationPourMembre**: (`idConversation`, `idUser`) => `Promise`\<`Object` \| `null`\>

Conversation vue par un membre, même s'il l'a retirée de sa liste
(utile pour afficher son titre quand il la rouvre).

#### Parameters

##### idConversation

`number`

Identifiant de la conversation

##### idUser

`number`

Identifiant de l'utilisateur connecté

#### Returns

`Promise`\<`Object` \| `null`\>

La conversation, ou null

### getMyConversations

> **getMyConversations**: (`idUser`) => `Promise`\<`Object`[]\>

Liste des conversations de idUser pour la page /messages (sans celles qu'il a
retirées de sa liste). Chaque élément contient notamment le titre du groupe ou
le pseudo de l'autre personne, le dernier message et l'indicateur de non-lu.

#### Parameters

##### idUser

`number`

Identifiant de l'utilisateur connecté

#### Returns

`Promise`\<`Object`[]\>

Les conversations de l'utilisateur

### isCreateur

> **isCreateur**: (`idConversation`, `idUser`) => `boolean` = `conversationModel.isCreateur`

Vérifie qu'un utilisateur est le créateur/chef d'une conversation de groupe

#### Parameters

##### idConversation

`number`

Identifiant de la conversation

##### idUser

`number`

Identifiant de l'utilisateur

#### Returns

`boolean`

true si l'utilisateur est le chef du groupe

### leaveGroup

> **leaveGroup**: (`idConversation`, `idUserCourant`) => `Promise`\<`void`\>

Fait quitter un groupe à l'utilisateur courant.
Le chef ne peut pas quitter son groupe (400) : il doit le supprimer.
Ne s'applique pas aux conversations directes (voir masquerConversation).

#### Parameters

##### idConversation

`number`

Identifiant de la conversation

##### idUserCourant

`number`

Identifiant de l'utilisateur connecté

#### Returns

`Promise`\<`void`\>

### masquerConversation

> **masquerConversation**: (`idConversation`, `idUserCourant`) => `Promise`\<`void`\>

Retire une conversation (directe ou groupe) de SA propre liste et efface son
historique pour soi seul. Les autres membres ne voient aucun changement ;
la conversation réapparaît (vide de l'ancien historique) au prochain message.

#### Parameters

##### idConversation

`number`

Identifiant de la conversation

##### idUserCourant

`number`

Identifiant de l'utilisateur connecté

#### Returns

`Promise`\<`void`\>

### removeParticipant

> **removeParticipant**: (`idConversation`, `idUserCourant`, `idUserARetirer`) => `Promise`\<`Object`[]\>

Retire un membre d'un groupe (action du chef uniquement).
Le chef ne peut pas se retirer lui-même : il doit supprimer le groupe.
Renvoie la nouvelle liste des membres.

#### Parameters

##### idConversation

`number`

Identifiant de la conversation

##### idUserCourant

`number`

Identifiant de l'utilisateur connecté

##### idUserARetirer

`number`

Membre à retirer

#### Returns

`Promise`\<`Object`[]\>

La nouvelle liste des membres

### renameGroup

> **renameGroup**: (`idConversation`, `idUserCourant`, `nouveauTitre`) => `Promise`\<`string`\>

Renomme un groupe (action du chef uniquement).
Le titre est nettoyé (sanitizeText), ne doit pas être vide et ne doit pas dépasser
TITRE_GROUPE_MAX_LENGTH caractères. Renvoie le titre enregistré.

#### Parameters

##### idConversation

`number`

Identifiant de la conversation

##### idUserCourant

`number`

Identifiant de l'utilisateur connecté

##### nouveauTitre

`string`

Titre demandé

#### Returns

`Promise`\<`string`\>

Le titre enregistré (nettoyé)
