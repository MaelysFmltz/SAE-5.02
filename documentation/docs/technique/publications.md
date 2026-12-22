---
title: Gestion des publications
---

# Gestion des publications

Le module de publication permet aux utilisateurs
de partager des contenus avec d'autres comptes.

## Création d'une publication

Une publication peut contenir une légende,
des médias et un niveau de visibilité.

Les informations de la publication sont
enregistrées dans la table Publication.

## Envoi des médias

Multer permet de récupérer les fichiers envoyés
par le navigateur.

Les médias sont validés avant leur association
à une publication.

Les fichiers sont stockés sur le système de fichiers
dans le dossier uploads.

## Visibilité

La visibilité permet de limiter les publications
aux utilisateurs autorisés à les consulter.

Le service de publication applique les règles
de visibilité lors de la récupération des contenus.

## Repartage

Une publication peut être repartagée.

Une relation avec la publication d'origine
permet de conserver son association.

Le module prend également en charge les duos
et les collages.

## Retouche de médias

Le module mediaEditorService intervient dans la
validation des médias modifiés avant leur publication.

## Routes principales

| Méthode | Route | Description |
| --- | --- | --- |
| POST | /api/publications | Création |
| POST | /api/publications/upload | Envoi de média |
| GET | /api/publications/:idPubli | Consultation |
| PATCH | /api/publications/:idPubli/legende | Modification de la légende |
| PATCH | /api/publications/:idPubli/visibilite | Modification de la visibilité |
| POST | /api/publications/:idPubli/repartage | Repartage |
| POST | /api/publications/:idPubli/duo | Création d'un duo |
| POST | /api/publications/:idPubli/collage | Création d'un collage |
