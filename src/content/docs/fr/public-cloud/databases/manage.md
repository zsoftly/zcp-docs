---
title: Surveiller et gérer une base de données
description:
  Consultez l’état, les mesures, l’activité et le coût d’une base de données gérée, arrêtez-la ou
  démarrez-la et activez la protection contre la suppression.
sidebar_position: 6
---

Chaque base a sa propre page. Pour l’ouvrir :

1. Sélectionnez le compte et la région dans l’en-tête de la console.
2. Dans la barre latérale, sous **Bases de données**, ouvrez **PostgreSQL** ou **MySQL**, puis
   **Bases de données**.
3. Cherchez par nom ou identifiant, ou filtrez par **État**, puis ouvrez la base.

## Onglets de la base

| Onglet                  | Ce qu’il affiche                                                                                                 |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------- |
| **Vue d’ensemble**      | L’état, le moteur et la version, le forfait, le stockage, les nœuds, la région, le point de terminaison et l’ID. |
| **Connexion**           | Les détails de connexion, le certificat de l’autorité et le mot de passe.                                        |
| **Mesures**             | Le processeur, la mémoire, le stockage et d’autres mesures, là où la région les offre.                           |
| **Sauvegardes**         | Les sauvegardes de la base, là où la région offre les sauvegardes.                                               |
| **Configuration**       | Le forfait, le stockage, l’accès, la protection contre la suppression et les sauvegardes.                        |
| **Utilisation et prix** | Le coût de cette base, par mois.                                                                                 |
| **Activité**            | Ce qui a été fait à cette base, et par qui.                                                                      |

## États

| État                   | Signification                                                         |
| ---------------------- | --------------------------------------------------------------------- |
| **Création**           | La base est en cours de création.                                     |
| **Disponible**         | La base est prête pour les connexions et les modifications.           |
| **Mise à jour**        | Une modification est en cours d’application.                          |
| **Sauvegarde**         | Une sauvegarde est en cours. La base reste disponible.                |
| **Restauration**       | Une sauvegarde est en cours de restauration dans cette nouvelle base. |
| **Arrêt**, **Arrêtée** | La base s’arrête ou est arrêtée. Elle n’accepte aucune connexion.     |
| **Démarrage**          | La base démarre.                                                      |
| **Suppression**        | La base est en cours de suppression.                                  |
| **En échec**           | Un problème est survenu. La page en indique la raison.                |

Attendez l’état **Disponible** avant une autre modification. Pendant qu’une autre opération est en
cours, la console refuse les nouvelles modifications.

## Arrêter et démarrer une base

Arrêter une base ferme toutes les connexions. ZCP garde son stockage et continue de le facturer. Les
heures d’instance s’arrêtent.

1. Dans l’onglet **Vue d’ensemble**, sous **Actions**, sélectionnez **Arrêter**.
2. Sélectionnez **Arrêter maintenant**.

Pour la redémarrer, sélectionnez **Démarrer** dans l’onglet **Vue d’ensemble**. Démarrez une base
arrêtée avant de changer son forfait, son stockage ou ses paramètres d’accès.

Si le compte est suspendu, ZCP arrête ses bases. ZCP ne supprime rien. Les bases redémarrent quand
le compte est approuvé.

## Activer la protection contre la suppression

Tant que la protection contre la suppression est activée, personne ne peut supprimer la base. Seul
un propriétaire du compte peut la modifier.

1. Ouvrez l’onglet **Configuration**.
2. Cochez **Protection contre la suppression**.
3. Sélectionnez **Enregistrer les modifications**.

Pour supprimer la base plus tard, décochez d’abord **Protection contre la suppression** et
enregistrez.

## Consulter les mesures

Les mesures sont offertes là où la région les permet.

1. Ouvrez l’onglet **Mesures**, ou ouvrez **Surveillance** sous le moteur et choisissez la base.
2. Sous **Période**, choisissez **24 heures**, **7 jours**, **30 jours** ou **Personnalisée**. Les
   mesures sont conservées 30 jours, donc une période personnalisée doit se situer dans les 30
   derniers jours.

Les graphiques affichent **Processeur**, **Mémoire**, **Stockage utilisé**, **Connexions**,
**Requêtes par seconde** et **Joignable par la surveillance**. Ils indiquent aussi la dernière
sauvegarde terminée et l’état de la dernière sauvegarde.

## Consulter l’activité et les opérations

- L’onglet **Activité** de la base liste ses modifications, sauvegardes, restaurations, affichages
  et renouvellements de mot de passe, avec leur auteur et leur date.
- **Opérations**, sous le moteur, liste les opérations sur les bases du moteur, les plus récentes
  d’abord. Sélectionnez **Charger plus d’opérations** pour voir les plus anciennes.

## Consulter le coût

1. Ouvrez l’onglet **Utilisation et prix**.
2. Sous **Mois**, choisissez le mois en cours ou l’un des deux précédents.

L’onglet affiche le coût du mois et une ligne par type d’utilisation : **Instance de base de
données** en heures, **Stockage de base de données** et **Stockage des sauvegardes** en Go-heures.
Les montants excluent les taxes. Sélectionnez **Voir ce coût dans l’Explorateur de coûts** pour le
comparer à vos autres services.
