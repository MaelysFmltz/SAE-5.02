---
title: Interactions sociales
---

# Interactions sociales

## Commentaires

Les utilisateurs peuvent ajouter des commentaires
aux publications et réagir aux commentaires existants.

Les commentaires sont enregistrés dans la table
Commentaire et associés à leur auteur ainsi qu'à
la publication concernée.

## Likes et dislikes

Les réactions sur les publications sont stockées
dans la table LikeDislike.

Les réactions sur les commentaires sont stockées
dans la table LikeCommentaire.

Une clé primaire composée empêche l'enregistrement
de plusieurs réactions d'un même utilisateur
sur un même contenu.

## Hashtags

Les hashtags sont extraits des contenus textuels.

Ils sont enregistrés dans la table Hashtag.

La table PubliHashtag permet d'associer plusieurs
hashtags à une publication.

## Abonnements

La table Abonnement permet de créer une relation
entre deux utilisateurs.

Lorsque deux utilisateurs se suivent mutuellement,
ils sont considérés comme amis.

## Blocage

Un utilisateur peut bloquer un autre compte.

Les relations d'abonnement entre les comptes
concernés sont alors supprimées.

## Notifications

Le service de notification permet d'enregistrer
les événements liés à l'activité des utilisateurs.

Les notifications sont associées à leur destinataire
et peuvent être marquées comme lues.

## Recherche

Le module de recherche permet de retrouver
des utilisateurs, des publications et des hashtags.

Il permet également de consulter les tendances.
