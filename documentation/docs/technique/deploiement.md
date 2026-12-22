---
title: Déploiement en production
---

# Déploiement en production

L'application est déployée avec Docker Compose.

Deux conteneurs sont utilisés :

- pixora-app
- pixora-nginx

## Conteneur applicatif

Le conteneur pixora-app exécute le serveur
Node.js sur le port 3000.

L'image est récupérée depuis le GitLab
Container Registry.

## Conteneur Nginx

Nginx joue le rôle de reverse proxy.

Il reçoit les requêtes sur les ports 80 et 443.

Les requêtes HTTP sont redirigées vers HTTPS.

Les requêtes HTTPS sont ensuite transmises
au serveur Node.js.

## Configuration HTTPS

Les fichiers de configuration et les certificats
sont placés dans le dossier nginx.

```text
nginx/
├── default.conf
└── certs/
    ├── localhost.crt
    └── localhost.key
```

Pour un environnement de démonstration local,
un certificat autosigné peut être utilisé.

En production publique, un certificat émis
par une autorité de confiance est préférable.

## Persistance des données

Les volumes Docker permettent de conserver :

- La base de données SQLite
- Les images et vidéos envoyées

## Démarrage

```bash
docker compose pull
docker compose up -d
```

## Vérification des conteneurs

```bash
docker compose ps
```

## Consultation des logs

```bash
docker compose logs -f app
```

## Mise à jour

```bash
docker compose pull
docker compose up -d
```

## Arrêt

```bash
docker compose down
```

Les dossiers database et uploads doivent être
sauvegardés régulièrement.
