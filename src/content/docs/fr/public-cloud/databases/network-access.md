---
title: Contrôler l’accès réseau
description:
  Choisissez les plages d’adresses, réseaux, VPC, clusters Kubernetes et applications conteneurisées
  qui peuvent se connecter à une base de données gérée.
sidebar_position: 3
---

Une base accepte seulement les connexions que vous autorisez. Chaque base doit autoriser au moins
une plage d’adresses, une source ou les applications conteneurisées du compte.

## Façons d’autoriser l’accès

- **Plages d’adresses autorisées** : des plages IPv4 en notation CIDR, comme `203.0.113.0/24`.
- **Sources autorisées** : vos propres réseaux, VPC et clusters Kubernetes dans la région de la
  base. Vous n’avez pas besoin d’en connaître les adresses.
- **Applications conteneurisées** : les applications conteneurisées du compte dans la région de la
  base.

Le catalogue régional indique si la région permet de modifier les plages d’adresses. **Versions et
forfaits** l’indique sous **Plages d’adresses autorisées**. Là où la région ne le permet pas, la
page **Accès** affiche l’accès actuel en lecture seule.

## Règles des plages d’adresses

- Utilisez des plages IPv4 en notation CIDR. Entrez-en une par ligne ou séparez-les par des
  virgules.
- Chaque plage doit être un /24 ou plus étroite.
- Utilisez la première adresse du réseau. Par exemple, `203.0.113.0/24` et non `203.0.113.5/24`.
- Inscrivez au plus 20 plages, chacune une seule fois.
- La console refuse toute plage qui ouvrirait la base à tout Internet.
- La console refuse les plages privées de la plateforme.

## Modifier l’accès d’une base

Connectez-vous en tant que propriétaire du compte, ou avec un rôle autorisé à modifier les bases. La
base doit être **Disponible** ou **Arrêtée**.

1. Sélectionnez le compte et la région dans l’en-tête de la console.
2. Dans la barre latérale, sous **Bases de données**, ouvrez **PostgreSQL** ou **MySQL**, puis
   **Accès**.
3. Sous **Base de données**, choisissez la base.
4. Modifiez l’accès :
   - Pour autoriser des plages d’adresses, modifiez **Plages d’adresses autorisées**.
   - Pour autoriser une source, choisissez un **Type de source** (**Réseau**, **VPC** ou **Cluster
     Kubernetes**), choisissez la **Source**, puis sélectionnez **Ajouter la source**.
   - Pour retirer une source, sélectionnez **Retirer** à côté.
   - Pour autoriser les applications conteneurisées, cochez **Vos applications conteneurisées de
     cette région peuvent se connecter**.
5. Sélectionnez **Enregistrer les modifications**.

Vous pouvez aussi ouvrir la base, sélectionner **Modifier l’accès** et faire la même modification
dans l’onglet **Configuration**.

La console affiche **Enregistré. La modification est en cours d’application.** Les nouvelles règles
s’appliquent quand la base est de nouveau **Disponible**.

## État des sources

Chaque source autorisée affiche **Joignable** ou **Non joignable**. Une source n’est pas joignable
quand elle n’a pas encore d’adresse sortante ou qu’elle n’existe plus. La page de la base vous
avertit aussi quand un réseau autorisé n’existe plus ou n’a pas d’adresse sortante. Modifiez l’accès
pour corriger la situation.

## Dépannage

- **Autorisez au moins une plage d’adresses, une source ou les applications conteneurisées.**
  Ajoutez-en une avant d’enregistrer.
- **Utilisez un /24 ou plus étroit; les plages privées de la plateforme ne sont pas autorisées.**
  Rétrécissez la plage ou retirez-la.
- **Cette source n’est pas l’une de vos ressources dans cette région.** Retirez-la ou choisissez-en
  une autre.
- **Quelqu’un a modifié cette base avant vous.** Le formulaire affiche les dernières valeurs.
  Vérifiez-les et enregistrez de nouveau.

Voir aussi : [Se connecter à une base de données](/fr/public-cloud/databases/connect)
