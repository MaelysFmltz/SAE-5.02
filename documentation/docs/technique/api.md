---
title: Documentation de l'API
---

# API

L'API permet au navigateur d'interagir avec
les différentes fonctionnalités du serveur.

## Modules

| Préfixe | Module |
| --- | --- |
| /api/auth | Authentification |
| /api/profile | Profils |
| /api/user | Gestion du compte |
| /api/publications | Publications |
| /api/comments | Commentaires |
| /api/friendships | Abonnements et amis |
| /api/conversations | Conversations et messages |
| /api/notifications | Notifications |
| /api/blocks | Blocages |
| /api/signalements | Signalements |
| /api/admin | Administration |
| /search | Recherche et tendances |

## Authentification

Les routes protégées nécessitent un JWT valide.

Le token peut être transmis dans un cookie
ou dans le header Authorization.

```http
Authorization: Bearer TOKEN_JWT
```

## Exemple de connexion

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "utilisateur@example.com",
    "motDePasse": "mot-de-passe"
  }'
```

## Codes HTTP

| Code | Signification |
| --- | --- |
| 200 | Requête réussie |
| 201 | Ressource créée |
| 400 | Requête invalide |
| 401 | Authentification nécessaire ou invalide |
| 403 | Action interdite |
| 404 | Ressource introuvable |
| 409 | Conflit |
| 500 | Erreur interne du serveur |
