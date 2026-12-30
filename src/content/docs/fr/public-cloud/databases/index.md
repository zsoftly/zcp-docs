---
title: Bases de données gérées
description:
  Utilisez des bases PostgreSQL et MySQL que ZCP exploite pour vous, à partir de la console ZSoftly
  Cloud.
---

Consultez la
[disponibilité par région](/fr/public-cloud/getting-started/regional-service-availability/) et
**Versions et forfaits** dans la console pour la région sélectionnée. Les options de forfait, de
sauvegarde et de reprise peuvent différer entre PostgreSQL et MySQL.

Le service Bases de données gérées exploite pour vous des bases PostgreSQL et MySQL. ZCP applique
les mises à jour mineures et chiffre les connexions. Vous choisissez le moteur, le forfait, le
stockage et qui peut se connecter. Vous gérez tout à partir de la console, à
`https://console.zcp.zsoftly.ca`.

## Où le trouver

1. Sélectionnez le compte et la région dans l’en-tête de la console.
2. Dans la barre latérale, ouvrez **Bases de données**.

La section **Bases de données** contient trois entrées :

- **Vue d’ensemble** : compare les moteurs et compte vos bases par état. L’onglet **Produits**
  présente chaque moteur avec ses versions et son prix de départ. L’onglet **Comparer** compare les
  moteurs offerts dans cette région.
- **PostgreSQL** et **MySQL** : chaque moteur a les mêmes pages.

| Page                            | Ce qu’elle affiche                                                                  |
| ------------------------------- | ----------------------------------------------------------------------------------- |
| **Tableau de bord**             | Les bases du moteur par état, le quota de cette région et les opérations récentes.  |
| **Bases de données**            | La liste des bases du moteur. Ouvrez une base ici pour la gérer.                    |
| **Accès**                       | Les détails de connexion, le mot de passe et qui peut se connecter.                 |
| **Mise à l’échelle**            | Le forfait et le stockage d’une base.                                               |
| **Sauvegardes et restauration** | Les sauvegardes d’une base et les restaurations dans une nouvelle base.             |
| **Surveillance**                | Les mesures du processeur, de la mémoire et du stockage, là où la région les offre. |
| **Opérations**                  | Ce qui a été fait aux bases du moteur, les plus récentes d’abord.                   |
| **Versions et forfaits**        | Les versions, forfaits, prix et fonctions que cette région offre.                   |

## Ce que la région offre

Le catalogue régional indique les moteurs, les versions, les forfaits et le stockage disponibles. Il
indique aussi les fonctions offertes dans la région, comme l’agrandissement du stockage, les
sauvegardes, les plages d’adresses et le renouvellement du mot de passe. Ouvrez **Versions et
forfaits** sous un moteur pour les voir. Si le service n’est pas offert dans la région choisie, la
console vous le dit et vous demande de choisir une autre région dans l’en-tête.

## Avant de commencer

- Il vous faut un compte approuvé pour les services payants. D’ici là, la console affiche **Le
  compte attend son approbation**.
- Connectez-vous en tant que propriétaire du compte, ou avec un rôle autorisé à gérer les bases de
  données. Les autres membres peuvent consulter les bases, les détails de connexion, les mesures,
  les sauvegardes, l’activité et l’utilisation.
- Gérez vos bases dans la console. Un jeton d’API personnel ne peut ni lire ni modifier les bases,
  et la CLI et Terraform ne peuvent pas les gérer.

## Quotas

Les quotas s’appliquent par compte et par région. Chaque région a sa propre limite de nombre de
bases et de stockage total. Tous les moteurs d’une région partagent le même quota. Une base arrêtée
compte quand même.

La page **Tableau de bord** de chaque moteur affiche le quota utilisé dans la région choisie. Quand
le compte approche de son quota, sélectionnez **Demander plus de quota**.

## Facturation

La console affiche le prix avant que vous confirmiez une création ou une modification. Les prix
excluent les taxes. Chaque base est facturée ainsi :

- **Instance de base de données** : les heures-nœuds pendant que la base fonctionne. Une base
  arrêtée ne coûte aucune heure d’instance.
- **Stockage de base de données** : le stockage attribué, y compris pendant que la base est arrêtée.
- **Stockage des sauvegardes** : si vous supprimez une base avec une sauvegarde finale, ZCP facture
  son stockage comme du stockage de sauvegarde jusqu’à la date affichée par la console.

ZCP facture l’utilisation chaque mois, à terme échu. Le crédit de votre compte paie d’abord les
factures. Vous réglez le solde par virement bancaire. ZCP ne débite jamais la carte enregistrée pour
les factures.

Pour voir le coût d’une base, ouvrez-la et sélectionnez l’onglet **Utilisation et prix**.

## Prochaines étapes

- [Créer une base de données](/fr/public-cloud/databases/create-database)
- [Se connecter à une base de données](/fr/public-cloud/databases/connect)
- [Contrôler l’accès réseau](/fr/public-cloud/databases/network-access)
- [Changer le forfait et le stockage](/fr/public-cloud/databases/scale)
- [Sauvegarder et restaurer](/fr/public-cloud/databases/backups-restore)
- [Surveiller et gérer une base de données](/fr/public-cloud/databases/manage)
- [Supprimer une base de données](/fr/public-cloud/databases/delete-database)
