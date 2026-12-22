---
title: Authentification
---

# Authentification

Le système d'authentification repose sur
les JSON Web Tokens (JWT).

Les mots de passe sont hachés avec bcrypt
avant leur stockage dans SQLite.

## Organisation des fichiers

| Fichier | Rôle |
| --- | --- |
| authRoutes.js | Définition des routes |
| authController.js | Traitement des requêtes |
| authService.js | Logique d'authentification |
| authMiddleware.js | Vérification du JWT |
| userModel.js | Accès aux comptes utilisateurs |
| passwordUtils.js | Hachage des mots de passe |
| tokenUtils.js | Génération des JWT |
| validationUtils.js | Validation des données |

## Inscription

Lors de l'inscription :

1. Le contrôleur récupère les informations.
2. Le service valide les données.
3. L'unicité du pseudo et de l'email est vérifiée.
4. Le mot de passe est haché.
5. Le compte et son profil sont créés dans une
   transaction SQLite.

## Connexion

Lors de la connexion, le serveur recherche
l'utilisateur à partir de son adresse email.

Le mot de passe fourni est comparé au hash
enregistré dans la base de données.

Si les identifiants sont valides et que le compte
est actif, un JWT est généré.

Le token possède une durée de validité de deux heures.

Il est transmis au navigateur dans un cookie
nommé token avec les attributs HttpOnly et SameSite.

## Vérification de l'authentification

Le middleware récupère le JWT depuis le cookie
ou le header Authorization.

Il vérifie sa signature et sa validité avant
de transmettre la requête au contrôleur.

## Déconnexion

La déconnexion entraîne la suppression du
cookie d'authentification.

## Routes API

| Méthode | Route | Description |
| --- | --- | --- |
| POST | /api/auth/register | Inscription |
| POST | /api/auth/login | Connexion |
| POST | /api/auth/logout | Déconnexion |

## Gestion des rôles

Trois rôles principaux sont enregistrés en base :

- user
- moderator
- admin

Un compte superadministrateur peut également être
configuré à partir de variables d'environnement.
