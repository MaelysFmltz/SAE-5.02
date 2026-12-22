---
title: Signalement et modération
---

# Signalement et modération

Le système de modération permet de gérer les
contenus et les comportements signalés.

## Signalement

Un utilisateur connecté peut signaler :

- Une publication
- Un commentaire
- Un utilisateur
- Un média

Le signalement est enregistré dans la table
Signalement avec un motif et un statut.

## Gestion des rôles

| Rôle | Description |
| --- | --- |
| user | Utilisateur standard |
| moderator | Modération des contenus et comptes |
| admin | Administration de la plateforme |

Un superadministrateur virtuel peut également
être configuré dans le fichier .env.

## Administration

Le panel d'administration permet de consulter
les comptes et les signalements.

Les actions disponibles dépendent des
permissions de l'utilisateur connecté.

## Gestion des permissions

Les middlewares adminMiddleware,
adminOrModeratorMiddleware et superAdminMiddleware
permettent de limiter l'accès aux actions sensibles.

## Routes principales

| Méthode | Route | Description |
| --- | --- | --- |
| POST | /api/signalements | Créer un signalement |
| GET | /api/signalements | Lister les signalements |
| GET | /api/signalements/mes-signalements | Signalements personnels |
| GET | /api/admin/utilisateurs | Lister les utilisateurs |
| PATCH | /api/admin/utilisateurs/:idUser/statut | Modifier un statut |
| PATCH | /api/admin/utilisateurs/:idUser/role | Modifier un rôle |
