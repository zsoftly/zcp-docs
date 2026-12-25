---
title: ACL réseau
sidebar_position: 4
---

Une ACL réseau contrôle le trafic entrant et sortant des niveaux d'un VPC. Chaque niveau utilise une
liste ACL.

Ouvrez le VPC et sélectionnez l'onglet **ACL réseau**. Vous pouvez aussi ouvrir **Réseau**, puis
**Sécurité réseau**, puis **ACL réseau** pour voir les listes de tous vos VPC.

## Listes de la plateforme

- **Autoriser le trafic sortant** : autorise tout le trafic. Les instances peuvent joindre Internet,
  et le trafic d'Internet atteint toute règle de NAT statique ou de redirection de ports.
- **Restreindre le trafic sortant** : bloque le trafic entrant et sortant du niveau.

Vous ne pouvez ni modifier ni supprimer ces deux listes.

## Créer une liste

1. Sous **Créer une liste ACL**, saisissez un **Nom** et, au besoin, une **Description**.
2. Cliquez sur **Créer la liste**.

Une nouvelle liste n'a aucune règle. Un niveau qui utilise une liste sans règle entrante bloque tout
le trafic entrant. Le trafic sortant reste ouvert jusqu'à ce que vous ajoutiez une règle de sortie.

:::caution

Une liste ACL ne limite pas un équilibreur de charge. Une règle de répartition de charge sur une
adresse de VPC ouvre son port public à Internet, quelle que soit la liste du niveau. Pour fermer le
port, supprimez la règle. Voir [Équilibreur de charge](/fr/public-cloud/load-balancer). La NAT
statique et la redirection de ports suivent la liste.

:::

## Ajouter des règles

1. Dans le tableau des listes, cliquez sur **Afficher les règles** pour votre liste.
2. Sous **Ajouter une règle**, choisissez **Trafic** (**Entrant** ou **Sortant**), **Action**
   (**Autoriser** ou **Refuser**) et **Protocole** (**TCP**, **UDP**, **ICMP** ou **Tous**).
3. Pour TCP ou UDP, saisissez le **Port de début** et, pour une plage, le **Port de fin**. Pour
   ICMP, saisissez le **Type ICMP** et le **Code ICMP**. La valeur -1 correspond à tout.
4. Saisissez la **Liste de CIDR**. Séparez les blocs par des virgules.
5. Au besoin, saisissez un **Numéro de règle (facultatif)** et un **Motif (facultatif)**. Les règles
   s'appliquent dans l'ordre des numéros, du plus petit au plus grand.
6. Cliquez sur **Ajouter la règle**.

Pour retirer une règle, cliquez sur **Supprimer**, puis sur **Confirmer la suppression de la
règle**.

## Appliquer une liste à un niveau

1. Sous **Appliquer une liste à un niveau**, choisissez le **Niveau** et la **Liste ACL**.
2. Cliquez sur **Appliquer la liste**. Le niveau utilise la nouvelle liste dès que la tâche se
   termine.

Vous ne pouvez pas supprimer une liste utilisée par un niveau ou une passerelle privée. Déplacez-les
d'abord vers une autre liste, puis cliquez sur **Supprimer la liste**.

Voir aussi : [Ajouter un niveau](/fr/public-cloud/networking/vpc/add-subnet),
[Créer un VPC](/fr/public-cloud/networking/vpc/create-vpc)
