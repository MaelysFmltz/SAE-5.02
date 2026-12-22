---
title: Création et gestion du profil
---

# Gestion du profil

Chaque utilisateur possède un profil associé
à son compte.

Le profil est créé automatiquement lors
de l'inscription de l'utilisateur.

## Organisation des fichiers

- src/routes/profileRoutes.js
- src/controllers/profileController.js
- src/services/profileService.js
- src/models/profileModel.js

## Récupération du profil

Le service récupère les informations du profil
à partir de l'identifiant de l'utilisateur.

Les données sont associées aux publications,
aux repartages et à la photo de profil.

## Modification du profil

L'utilisateur peut modifier les informations suivantes :

- Nom
- Prénom
- Biographie
- Photo de profil

Les données textuelles sont validées et nettoyées
avant leur stockage.

Le nom et le prénom sont limités à 50 caractères.

La biographie est limitée à 300 caractères.

## Photo de profil

L'envoi de la photo de profil est géré par Multer.

Le fichier est enregistré dans le dossier uploads.

Une référence vers le média est enregistrée
dans la table Profil.

## Consultation d'un autre profil

Un profil peut être recherché à partir
du pseudo de son propriétaire.

Les publications sont filtrées en fonction des
droits de visibilité du visiteur.

## Routes API

| Méthode | Route | Description |
| --- | --- | --- |
| GET | /api/profile/me | Récupération de son profil |
| PUT | /api/profile/me | Modification du profil |
| POST | /api/profile/avatar | Modification de l'avatar |
| GET | /api/profile/:pseudo | Consultation d'un profil |

## Gestion du compte

Les fonctionnalités de modification du pseudo,
de l'email, du mot de passe et de suppression
du compte sont gérées par le module user.

Les tables Utilisateur, Profil et Media sont
principalement utilisées par cette fonctionnalité.
