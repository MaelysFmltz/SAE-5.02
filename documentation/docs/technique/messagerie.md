---
title: Messagerie
---

# Messagerie

La messagerie permet aux utilisateurs de communiquer
au sein de conversations individuelles ou de groupe.

## Organisation des fichiers

- conversationRoutes.js
- conversationController.js
- conversationService.js
- messageRoutes.js
- messageController.js
- messageService.js

## Gestion des conversations

Lors de la création d'une conversation, une entrée
est enregistrée dans la table Conversation.

Les participants sont associés à la conversation
dans la table ConversationMembre.

## Gestion des groupes

Les conversations de groupe permettent de réunir
plusieurs utilisateurs.

Des fonctionnalités permettent d'ajouter et de retirer
des participants, de renommer un groupe ou de le quitter.

Les autorisations sont vérifiées dans les services.

## Gestion des messages

Chaque message est associé à une conversation
et à son auteur.

Les utilisateurs peuvent consulter, envoyer,
modifier ou supprimer leurs messages.

Des réactions aux messages sont également disponibles.

## Lecture des messages

La consultation d'une conversation permet de
marquer les messages comme lus.

## Routes principales

| Méthode | Route |
| --- | --- |
| GET | /api/conversations |
| POST | /api/conversations/direct |
| POST | /api/conversations/group |
| GET | /api/conversations/:idConversation/messages |
| POST | /api/conversations/:idConversation/messages |
| PUT | /api/conversations/:idConversation/read |

## Tables utilisées

- Conversation
- ConversationMembre
- Message
- MessageReaction
