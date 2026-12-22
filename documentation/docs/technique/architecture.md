---
title: Architecture de l'application
---

# Architecture de l'application

Pixora repose sur une architecture client-serveur.

L'application utilise Node.js et Express pour la
gestion des requêtes HTTP, EJS pour le rendu des
pages web et SQLite pour le stockage des données.

## Architecture générale

```text
Navigateur
    |
    | HTTPS
    v
Nginx (Reverse proxy)
    |
    | HTTP : 3000
    v
Serveur Node.js / Express
    |
    +-- Routes
    +-- Middlewares
    +-- Controllers
    +-- Services
           |
           +-- Models
           |      |
           |      v
           |    SQLite
           |
           +-- Stockage des médias
```

## Arborescence

```text
projet/
├── database/
│   ├── database.db
│   └── dump.sql
├── src/
│   ├── config/
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── models/
│   ├── middlewares/
│   ├── utils/
│   ├── app.js
│   └── server.js
├── public/
├── views/
├── uploads/
├── tests/
├── nginx/
├── documentation/
├── Dockerfile
├── docker-compose.yml
└── package.json
```

## Routes

Les routes définissent les différentes URL
accessibles depuis le navigateur ou l'API.

Elles associent chaque requête HTTP à un contrôleur.

## Middlewares

Les middlewares permettent d'effectuer des traitements
avant l'exécution d'un contrôleur.

Ils sont notamment utilisés pour l'authentification,
la gestion des permissions et l'envoi de fichiers.

## Controllers

Les contrôleurs récupèrent les données des requêtes,
appellent les services et retournent une réponse HTTP.

## Services

Les services contiennent la logique métier de
l'application.

Ils effectuent les traitements nécessaires au
fonctionnement des différentes fonctionnalités.

## Models

Les modèles permettent d'interagir avec SQLite.

Ils regroupent les requêtes SQL utilisées par
les différents modules.

## Views

Le dossier views contient les templates EJS utilisés
pour générer les pages HTML.

## Public

Ce dossier contient les ressources statiques
utilisées par le navigateur : CSS, JavaScript et images.

## Uploads

Ce dossier contient les médias envoyés par
les utilisateurs.

## Fichiers principaux

- `app.js` : configuration d'Express et des routes.
- `server.js` : démarrage du serveur HTTP.
- `database.js` : initialisation de SQLite.
