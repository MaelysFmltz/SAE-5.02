---
title: Installation
---

# Installation de Pixora

Deux méthodes permettent de lancer l'application :
une installation locale ou un déploiement avec Docker.

## Installation locale

### Prérequis

- Node.js 24
- npm 11 ou supérieur
- Git

### Récupération du projet

```bash
git clone https://github.com/MaelysFmltz/SAE-5.02.git
cd SAE-5.02
```

### Installation des dépendances

```bash
npm install
```

### Configuration

Créer un fichier `.env` à la racine du projet.

```env
PORT=3000
JWT_SECRET=remplacer_par_une_cle_secrete
```

Une clé aléatoire peut être générée avec :

```bash
openssl rand -hex 32
```

Le fichier `.env` ne doit pas être publié sur GitHub.

### Base de données

La base de données SQLite est créée automatiquement
au lancement de l'application si elle n'existe pas.

Le fichier `database/dump.sql` contient le schéma
permettant d'initialiser les tables.

### Lancement

```bash
npm start
```

L'application est accessible à l'adresse :

http://localhost:3000

## Installation avec Docker

Docker et Docker Compose doivent être installés.

Depuis le dossier contenant le fichier
`docker-compose.yml`, configurer le fichier `.env`
ainsi que les certificats HTTPS de Nginx.

Récupérer les images Docker :

```bash
docker compose pull
```

Démarrer les conteneurs :

```bash
docker compose up -d
```

L'application est alors accessible sur :

https://localhost

Pour arrêter l'application :

```bash
docker compose down
```

:::note
Les données et les médias sont conservés dans les
dossiers database et uploads grâce aux volumes Docker.
:::
