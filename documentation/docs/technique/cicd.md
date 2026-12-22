---
title: Intégration continue
---

# Pipeline CI/CD

L'intégration et la livraison continues
sont mises en place avec GitLab CI/CD.

Le pipeline est défini dans le fichier
.gitlab-ci.yml.

## Organisation du pipeline

Le pipeline contient trois étapes principales :

1. Validation syntaxique
2. Exécution des tests
3. Construction et publication de l'image Docker

## Validation

Les fichiers JavaScript des dossiers src et tests
sont vérifiés avec la commande node --check.

Cette étape permet de détecter les erreurs
de syntaxe.

## Tests

Les dépendances sont installées avec npm ci.

Les tests Jest sont ensuite exécutés.

```bash
npm test -- --silent
```

Une base de données SQLite en mémoire est utilisée
pour isoler les tests.

## Construction de l'image

Lorsque le pipeline est exécuté à la suite d'un
push sur la branche principale, une image Docker
est construite à partir du Dockerfile.

Deux tags sont associés à cette image :

- latest
- Identifiant court du commit

## Publication

Les images sont envoyées vers le GitLab
Container Registry.

```text
registry.gitlab.com/alfatero/sae5.02pipe
```

## Fonctionnement global

```text
Développeur
    |
    v
Dépôt Git
    |
    v
GitLab CI/CD
    |
    v
Validation syntaxique
    |
    v
Tests Jest
    |
    v
Construction Docker (branche principale)
    |
    v
GitLab Container Registry
```

Les branches et les merge requests permettent
d'effectuer la validation et les tests.

La publication de l'image est réservée
aux push sur la branche principale.
