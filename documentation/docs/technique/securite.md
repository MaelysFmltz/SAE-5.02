---
title: Sécurité
---

# Sécurité de l'application

Plusieurs mécanismes sont utilisés afin
de limiter les risques liés à la sécurité.

## Authentification

L'authentification repose sur des JWT signés.

Les mots de passe sont hachés avec bcrypt.

## Validation des entrées

Les données envoyées par les utilisateurs sont
validées avant leur utilisation.

Des fonctions de validation et de nettoyage
sont disponibles dans le dossier utils.

## Injection SQL

Les modèles utilisent notamment des requêtes
préparées avec better-sqlite3.

L'utilisation de paramètres permet de séparer
les données utilisateur des instructions SQL.

## Contrôle d'accès

Les middlewares vérifient l'authentification
et certaines permissions des utilisateurs.

Des vérifications complémentaires sont réalisées
dans les services métier.

## Envoi de fichiers

Les types et tailles des fichiers envoyés
sont contrôlés.

Des vérifications sont également réalisées
sur le contenu des médias.

## HTTPS

En production, Nginx permet de chiffrer
les communications entre le client et le serveur.

Les protocoles TLS 1.2 et TLS 1.3 sont autorisés.

## Gestion des secrets

Les informations sensibles doivent être
configurées via des variables d'environnement.

Le fichier .env ne doit pas être versionné.

## Améliorations de sécurité

Les mécanismes existants doivent être complétés
par des tests de contrôle d'accès, notamment
sur les médias et les comptes supprimés.

Le cookie JWT devrait également utiliser
l'attribut Secure en production HTTPS.
