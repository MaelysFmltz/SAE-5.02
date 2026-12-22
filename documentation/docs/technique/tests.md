---
title: Tests automatisés
---

# Tests automatisés

Le projet utilise Jest comme test runner
et Supertest pour tester les requêtes HTTP.

## Organisation

Les fichiers de test sont stockés dans
le dossier tests.

## Lancement de l'ensemble des tests

```bash
npm test
```

## Exécution silencieuse

```bash
npm test -- --silent
```

## Test d'un fichier spécifique

```bash
npm test -- tests/auth.test.js
```

## Couverture du code

```bash
npm test -- --coverage
```

## Isolation des tests

Une base SQLite en mémoire peut être utilisée
grâce à la variable DB_PATH.

Cela permet de ne pas modifier la base de
données utilisée par l'application.

## Intégration continue

Les tests sont automatiquement exécutés
par le pipeline GitLab CI/CD.

Une erreur lors des tests empêche le pipeline
de poursuivre normalement vers la construction
de l'image Docker.
