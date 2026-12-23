---
title: Gestion de l'alimentation
sidebar_position: 6
---

Démarrez, arrêtez et redémarrez une instance, à la main ou selon un horaire.

## Actions manuelles

À la page de l'instance :

- **Arrêter** : arrête une instance en marche.
- **Démarrer** : démarre une instance arrêtée.
- **Actions → Redémarrer** : redémarre une instance en marche.

Les mêmes actions se trouvent dans le menu de chaque ligne de la page **Instances**. Pour agir sur
plusieurs instances, sélectionnez-les, cliquez sur **Démarrer**, **Arrêter** ou **Redémarrer**, puis
confirmez.

## Actions planifiées

1. Ouvrez l'instance et sélectionnez l'onglet **Planifications**.
2. Sous **Ajouter une planification**, choisissez l'**Action** : **Démarrer**, **Arrêter**,
   **Redémarrer**, **Forcer l’arrêt** ou **Forcer le redémarrage**. Les actions forcées n'attendent
   pas l'arrêt du système d'exploitation.
3. Au besoin, entrez une **Description (facultative)**.
4. Sous **Répétition**, choisissez **Tous les jours**, **En semaine (du lundi au vendredi)** ou
   **Expression cron personnalisée**. Entrez l'**Heure** ou l'**Expression cron**. Une expression
   cron compte cinq champs : minute, heure, jour du mois, mois et jour de la semaine.
5. Entrez le **Fuseau horaire**, par exemple `America/Toronto`.
6. Au besoin, remplissez **Début (facultatif)** et **Fin (facultative)**.
7. Cliquez sur **Ajouter la planification**.

Dans la liste des planifications, vous pouvez modifier, désactiver, activer ou supprimer une
planification. Pour changer l'action d'une planification, supprimez-la et ajoutez-en une nouvelle.

![L’onglet Planifications affiche le formulaire Ajouter une planification au-dessus de la liste Planifications.](../../../../../assets/compute/new-console/fr/12-instance-schedules.webp)

## Voir aussi

- [Vue d'ensemble des instances](/fr/public-cloud/compute/instance-overview)
- [Journaux d'activité](/fr/public-cloud/compute/activity-logs)
- [Sauvegardes](/fr/public-cloud/backups-snapshots/backups)
