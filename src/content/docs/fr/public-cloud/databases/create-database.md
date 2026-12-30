---
title: Créer une base de données
description: Créez une base PostgreSQL ou MySQL dans la console ZSoftly Cloud, étape par étape.
sidebar_position: 1
---

Consultez la
[disponibilité par région](/fr/public-cloud/getting-started/regional-service-availability/), puis
vérifiez le moteur et le forfait dans **Versions et forfaits**. Une région affichée dans l’en-tête
peut offrir d’autres services ZCP sans accepter de nouveaux déploiements de bases de données.

La console crée la base dans la région choisie dans l’en-tête. Pour une autre région, changez-la
dans l’en-tête avant de commencer.

## Avant de commencer

- Il vous faut un compte approuvé pour les services payants.
- Connectez-vous en tant que propriétaire du compte, ou avec un rôle autorisé à créer des bases de
  données.
- Vérifiez que le quota de la région permet une base de plus et le stockage dont vous avez besoin.
  La page **Tableau de bord** du moteur affiche le quota.

## Ouvrir l’assistant

1. Sélectionnez le compte et la région dans l’en-tête de la console.
2. Dans la barre latérale, sous **Bases de données**, ouvrez **PostgreSQL** ou **MySQL**.
3. Sélectionnez **Créer une base PostgreSQL** ou **Créer une base MySQL**.

L’assistant affiche ses étapes en haut et l’**Estimation** sur le côté. Sélectionnez **Suivant**
pour passer à l’étape suivante et **Retour** pour revenir. À la première étape, sélectionnez
**Annuler** pour quitter sans rien créer.

## Étape 1 : Moteur

1. Sous **Moteur**, choisissez **PostgreSQL** ou **MySQL**. Chaque moteur indique combien de
   versions la région offre.
2. Sous **Version**, choisissez une version. La version par défaut porte la mention **par défaut**.

Si vous choisissez une version marquée **dépréciée**, la console vous avertit. Une version dépréciée
fonctionne encore, mais la région cessera de l’offrir. Choisissez une version plus récente pour une
nouvelle base.

## Étape 2 : Forfait et stockage

1. Sous **Forfait**, choisissez un forfait. Chaque forfait indique ses vCPU et sa mémoire, ainsi que
   son prix par mois et à l’heure.
2. Sous **Stockage (Go)**, entrez un nombre entier de Go. L’indication sous le champ donne la plage
   du forfait, le palier et le stockage qui reste au quota du compte.
3. Si le forfait offre plus d’un nombre de nœuds, choisissez une valeur sous **Nœuds**.

Le forfait fixe le processeur et la mémoire. Là où la région le permet, vous pouvez agrandir le
stockage plus tard. Le stockage ne rapetisse jamais.

:::caution

Si la région ne peut pas changer la taille après la création, l’indication sous le champ le précise.
Choisissez dès maintenant la taille qu’il vous faut.

:::

## Étape 3 : Accès réseau

Choisissez qui peut se connecter. Il faut au moins l’un de ces choix :

- **Plages d’adresses autorisées** : des plages IPv4 en notation CIDR, comme `203.0.113.0/24`.
  Entrez-en une par ligne ou séparez-les par des virgules.
- **Sources autorisées** : vos propres réseaux, VPC et grappes Kubernetes de cette région.
  Choisissez un **Type de source**, puis une **Source**, et sélectionnez **Ajouter la source**.
- **Applications conteneurisées** : sélectionnez **Vos applications conteneurisées de cette région
  peuvent se connecter**.

Chaque plage d’adresses doit être un /24 ou plus étroite. Vous pouvez inscrire jusqu’à 20 plages. La
console refuse les plages privées de la plateforme et toute plage qui ouvrirait la base à tout
Internet. Pour les détails, consultez
[Contrôler l’accès réseau](/fr/public-cloud/databases/network-access).

## Étape 4 : Sauvegardes

Cette étape apparaît seulement là où le catalogue régional offre les sauvegardes.

1. Laissez **Prendre une sauvegarde quotidienne** coché pour garder des sauvegardes quotidiennes.
2. Sous **Plage de sauvegarde**, choisissez la demi-heure (UTC) où commence la sauvegarde
   quotidienne. Une sauvegarde peut durer jusqu’à une heure.
3. Sous **Garder les sauvegardes (jours)**, entrez un nombre de jours. L’indication donne la plage
   permise.

:::caution

Sans sauvegardes, vous ne pourrez pas restaurer des données supprimées ou endommagées.

:::

## Étape 5 : Nom

1. Sous **Nom de la base**, entrez un nom. Utilisez de 1 à 40 lettres minuscules, chiffres et traits
   d’union. Commencez par une lettre et ne finissez pas par un trait d’union.
2. Pour empêcher la suppression, cochez **Activer la protection contre la suppression**. Elle est
   désactivée par défaut. Tant qu’elle est activée, personne ne peut supprimer la base.
   Désactivez-la d’abord dans l’onglet **Configuration**.

Le nom fait partie de l’adresse de la base. Vous ne pourrez pas le changer.

## Étape 6 : Vérification

1. Vérifiez le moteur, le forfait, le stockage, les nœuds, la région, l’accès, les sauvegardes, la
   protection contre la suppression et le nom.
2. Vérifiez l’**Estimation**. Elle indique le forfait, le stockage, le prix **Par mois (720
   heures)** et le prix **L’heure**. Les prix excluent les taxes.
3. Sélectionnez **Créer la base de données**.

La console ouvre la nouvelle base. Son état est **Création** jusqu’à ce qu’elle soit prête, ce qui
prend quelques minutes. La page se met à jour quand l’état passe à **Disponible**.

## Si la console refuse la création

La console ouvre l’étape qui contient le problème et l’explique. Les raisons fréquentes :

- **Une base de ce compte porte déjà ce nom.** Choisissez un autre nom.
- **Cela dépasserait le quota de bases de données du compte dans cette région.** Choisissez moins de
  stockage, supprimez une base ou demandez plus de quota.
- **Ce moteur n’est plus offert dans cette région**, **Cette version n’est plus offerte** ou **Ce
  forfait n’est plus offert dans cette région.** Choisissez une autre option.
- **Cette taille de stockage est hors de la plage du forfait.** Entrez une taille que le forfait
  permet.
- **Les bases de données pourront être créées une fois le compte approuvé.** Attendez l’approbation
  du compte.

## Prochaines étapes

- [Se connecter à la base de données](/fr/public-cloud/databases/connect)
- [Sauvegarder et restaurer](/fr/public-cloud/databases/backups-restore)
