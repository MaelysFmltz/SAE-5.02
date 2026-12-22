---
title: Base de données
---

# Base de données SQLite

Pixora utilise SQLite comme système de gestion
de base de données.

La bibliothèque better-sqlite3 permet au serveur
Node.js d'exécuter des requêtes SQL.

## Fichiers utilisés

| Fichier | Description |
| --- | --- |
| database/database.db | Base de données persistante |
| database/dump.sql | Schéma initial |
| src/config/database.js | Connexion et initialisation |

## Tables principales

| Table | Description |
| --- | --- |
| Utilisateur | Comptes utilisateurs |
| Profil | Informations personnelles |
| Publication | Publications |
| Media | Métadonnées des images et vidéos |
| Commentaire | Commentaires |
| LikeDislike | Réactions aux publications |
| LikeCommentaire | Réactions aux commentaires |
| Hashtag | Hashtags |
| PubliHashtag | Association publication-hashtag |
| Abonnement | Relations entre utilisateurs |
| Blocage | Utilisateurs bloqués |
| Conversation | Conversations |
| ConversationMembre | Participants |
| Message | Messages |
| Notification | Notifications |
| Signalement | Signalements |
| VuePublication | Consultation des publications |
| Recherche | Historique des recherches |

## Initialisation

Lors du lancement du serveur, database.js ouvre
la base de données.

Si la table Utilisateur n'existe pas, le script
dump.sql est exécuté.

Des migrations permettent également de faire évoluer
le schéma des bases existantes.

## Intégrité référentielle

Les contraintes de clés étrangères sont activées :

```sql
PRAGMA foreign_keys = ON;
```

Les relations entre les tables permettent de
maintenir la cohérence des données.

## Stockage des médias

Les images et vidéos ne sont pas directement
stockées dans SQLite.

Les fichiers sont enregistrés dans le dossier
uploads et leurs métadonnées sont associées
aux enregistrements de la table Media.

## Environnement de test

Les tests peuvent utiliser une base de données
temporaire en mémoire.

```env
DB_PATH=:memory:
```

Cela permet d'isoler les tests des données
de l'application.
