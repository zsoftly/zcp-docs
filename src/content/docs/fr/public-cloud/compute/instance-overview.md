---
title: Vue d'ensemble de l'instance
sidebar_position: 2
---

La page d'une instance présente l'état, les adresses, l'utilisation des ressources et la protection
d'une machine virtuelle, avec ses actions.

## La liste des instances

Allez à **Calcul → Machines virtuelles → Instances**. Le haut de la page compte les instances de la
région courante : **Total des instances**, **En marche**, **Arrêtées** et **En échec**. Le tableau
liste les instances. Vous pouvez chercher, filtrer par état, réseau et image, et trier.

Chaque ligne offre **Accéder** et un menu des autres actions. Pour agir sur plusieurs instances,
sélectionnez-les et utilisez **Démarrer**, **Arrêter** ou **Redémarrer**. La console demande une
confirmation.

Cliquez sur le nom d'une instance pour ouvrir sa page.

![La page Machines virtuelles affiche les compteurs d’instances, la recherche et les filtres, et une instance en marche avec son bouton Accéder.](../../../../../assets/compute/new-console/fr/04-instance-list.webp)

## En-tête et actions

L'en-tête présente le nom, l'état, le forfait, l'image et la région.

- **Accéder** : ouvre la console dans le navigateur. L'instance doit être en marche.
- **Démarrer** ou **Arrêter**.
- **Actions** : **Redémarrer**, **Redimensionner**, **Renommer**, **Réinitialiser le mot de passe**
  (seulement pour les images qui acceptent les mots de passe), **Réinstaller**, **Joindre une ISO**
  ou **Détacher l'ISO**, **Créer un instantané**, **Créer une sauvegarde** et **Supprimer**.

Une action impossible pour le moment est désactivée et en indique la raison.

## Onglets

| Onglet         | Contenu                                                                                      |
| -------------- | -------------------------------------------------------------------------------------------- |
| Aperçu         | Ressources, informations sur l'instance, connexion, utilisation, protection                  |
| Réseau         | Interfaces réseau, IP secondaires, noms et adresses                                          |
| Stockage       | Disques attachés avec leur type, leur taille et leur état                                    |
| Sauvegardes    | Sauvegardes de cette instance                                                                |
| Instantanés    | Instantanés de VM de cette instance                                                          |
| Affinité       | Groupes d'affinité de cette instance                                                         |
| Paramètres     | Redimensionnement, ISO, nom, haute disponibilité, données, réinstallation, réinitialisations |
| Planifications | Démarrage, arrêt et redémarrage programmés                                                   |
| Activité       | Historique des actions                                                                       |
| Métriques      | Utilisation sur 1 heure, 6 heures, 24 heures ou 7 jours                                      |

![L’onglet Aperçu affiche Informations sur l’instance, Informations de connexion, Utilisation des ressources, Protection et Facturation et utilisation.](../../../../../assets/compute/new-console/fr/05-instance-overview.webp)

L'onglet **Paramètres** affiche les étiquettes de l'instance. La console ne permet pas encore d'en
ajouter ni d'en modifier.

## Haute disponibilité

Sous **Paramètres → Haute disponibilité**, cochez **Redémarrer cette instance sur un autre hôte si
son hôte tombe en panne**, puis cliquez sur **Enregistrer la haute disponibilité**. La modification
n'est acceptée que si le type d'instance offre la haute disponibilité.

![L’onglet Paramètres affiche les panneaux de gestion de l’instance, dont ISO, Réinstaller à partir d’une image, Réinitialiser le mot de passe et Étiquettes.](../../../../../assets/compute/new-console/fr/13-instance-settings.webp)

## Détruire une instance

1. Ouvrez l'instance, cliquez sur **Actions**, puis sur **Supprimer**. Le panneau **Détruire
   l’instance** s'ouvre.
2. Choisissez une **Raison de la destruction**. L'option **Autre** exige aussi de remplir
   **Précisez**.
3. Choisissez le **Moment de la destruction** : **Immédiatement** ou **À la fin de la période de
   facturation**.
4. Vérifiez les volumes de données. Ils sont conservés, sauf si vous les cochez. Cochez chaque
   volume de données à supprimer avec l'instance.
5. Avec **Immédiatement**, vous pouvez aussi cocher un réseau isolé pour le supprimer.
6. Tapez le nom de l'instance pour confirmer.
7. Cliquez sur **Détruire cette instance** ou sur **Planifier la destruction**.

:::danger

Une instance détruite et son disque racine ne peuvent pas être récupérés. Un volume conservé
continue d'être facturé au tarif du stockage.

:::

Pour annuler une destruction planifiée, cliquez sur **Annuler la destruction planifiée** à la page
de l'instance. La facturation se poursuit jusqu'à la suppression de l'instance. Un administrateur de
la facturation ne peut pas détruire d'instances.

## Voir aussi

- [Créer une instance](/fr/public-cloud/compute/create-instance)
- [Gestion de l'alimentation](/fr/public-cloud/compute/power-management)
- [Accès à la console](/fr/public-cloud/compute/console-access)
- [Journaux d'activité](/fr/public-cloud/compute/activity-logs)
