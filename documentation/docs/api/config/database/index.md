# config/database

## File

database.js

## Description

Configuration, initialisation et connexion à la base de données SQLite via `better-sqlite3`.
Gère le mode persistant sur disque, le mode en mémoire pour les tests unitaires (`:memory:`),
l'activation des contraintes d'intégrité référentielle, l'exécution du schéma initial
et les migrations (ajouts de colonnes/tables sans casser les bases existantes).

## Variables

- [export=](variables/export=.md)
