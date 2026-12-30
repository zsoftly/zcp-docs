---
title: Instantanés de volume
sidebar_position: 3
---

Un instantané de volume est une copie d'un volume de stockage en mode bloc à un moment précis. Il
est conservé sur le même stockage que le volume. Utilisez-le pour récupérer des données supprimées
par erreur ou corrompues. Pour une copie conservée à part de l'instance, utilisez les
[sauvegardes](/fr/public-cloud/backups-snapshots/backups).

Chaque instantané est conservé et facturé à l'heure au tarif des instantanés jusqu'à sa suppression.
Le volume doit être **Prêt** pour prendre un instantané.

## Prendre un instantané

1. Dans le menu latéral, ouvrez **Stockage → Stockage en mode bloc → Volumes**.
2. Cliquez sur **Créer un instantané** dans le menu de la ligne du volume ou sur la page du volume.
3. Vérifiez le résumé, puis cliquez sur **Confirmer l’opération de stockage**.

La console nomme l'instantané. Il n'y a pas de champ de nom.

Pour prendre un instantané de plusieurs volumes, sélectionnez-les dans la liste, cliquez sur
**Prendre un instantané de N volumes** (N est le nombre sélectionné), vérifiez, puis cliquez sur
**Prendre N instantanés**. La console ignore les volumes dont elle ne peut pas prendre d'instantané
à ce moment.

## Planifier des instantanés

1. Ouvrez la page du volume et sélectionnez l'onglet **Planification**.
2. Sous **Ajouter une planification d’instantanés**, choisissez l'**Intervalle** : **Toutes les
   heures**, **Quotidien**, **Hebdomadaire** ou **Mensuel**.
3. Saisissez **Minute (0 à 59)**. Pour les planifications quotidiennes, hebdomadaires et mensuelles,
   saisissez aussi **Heure (0 à 23)**.
4. Pour une planification hebdomadaire, choisissez le **Jour de la semaine**. Pour une planification
   mensuelle, saisissez le **Jour du mois (1 à 28)**.
5. Saisissez le **Fuseau horaire**, par exemple `America/Toronto`, et le nombre d'**Instantanés
   conservés**.
6. Cliquez sur **Vérifier la planification**, puis sur **Enregistrer cette planification**.

![L’onglet Planification d’un volume affiche le formulaire Ajouter une planification d’instantanés avec Intervalle, Fuseau horaire et Instantanés conservés.](../../../../../../assets/storage/new-console/fr/04-volume-snapshot-schedule.webp)

Un volume a une seule planification par intervalle. Enregistrer une planification pour le même
intervalle la remplace. Les instantanés les plus anciens sont supprimés lorsque le nombre conservé
est atteint. La plateforme refuse un nombre supérieur à sa limite. Pour retirer une planification,
cliquez sur **Supprimer** sur sa ligne, puis sur **Confirmer la suppression**. Les instantanés déjà
pris sont conservés.

## Consulter les instantanés

Ouvrez **Sauvegarde et reprise → Instantanés → Instantanés de volumes** pour voir les instantanés de
volume de la région. **Planifications d'instantanés** dresse la liste de toutes les planifications.
L'onglet **Instantanés** de la page d'un volume affiche les instantanés de ce volume.

![L’onglet Instantanés de volumes liste un instantané avec son volume, son état, son intervalle et sa date de création.](../../../../../../assets/storage/new-console/fr/03-volume-snapshots.webp)

![L’onglet Planifications d’instantanés affiche les colonnes Volume, Intervalle, Quand, Fuseau horaire et Instantanés conservés, sans planification pour le moment.](../../../../../../assets/storage/new-console/fr/05-snapshot-schedules.webp)

## Rétablir un volume

Le rétablissement remplace les données actuelles du volume par celles de l'instantané. Cette action
est irréversible. L'instantané doit être **Sauvegardé** et le volume **Prêt**. Si le volume est
attaché, arrêtez d'abord l'instance.

1. Dans l'onglet **Instantanés de volumes**, ouvrez le menu de la ligne et cliquez sur **Rétablir
   l'instantané**.
2. Vérifiez le résumé et saisissez le nom demandé pour confirmer.
3. Cliquez sur **Rétablir le volume**.

Il est impossible de rétablir un volume à partir de certains instantanés. Restaurez plutôt leurs
données dans un nouveau volume.

## Créer un volume ou un modèle à partir d'un instantané

1. Ouvrez la page du volume et sélectionnez l'onglet **Instantanés**.
2. Cliquez sur **Nouveau volume** sur la ligne de l'instantané. Saisissez un **Nom du volume**,
   cliquez sur **Vérifier le nouveau volume**, puis sur **Créer ce volume**. Le nouveau volume est
   dans la même région et n'est pas attaché.
3. Pour créer plutôt un modèle privé, cliquez sur **Nouveau modèle**. Saisissez un **Nom**,
   choisissez le type de système d'exploitation, cliquez sur **Vérifier le nouveau modèle**, puis
   sur **Créer ce modèle**.

Un modèle créé à partir d'un instantané de disque de données ne contient que des données et pourrait
ne pas permettre de démarrer une instance.

## Supprimer un instantané

Dans l'onglet **Instantanés de volumes**, ouvrez le menu de la ligne, cliquez sur **Supprimer
l’instantané** et confirmez. L'instantané doit être **Sauvegardé** ou à l'état **Erreur**. Cette
action est irréversible.

Voir aussi : [Créer et gérer des volumes](/fr/public-cloud/storage/block-storage/create-volume),
[Instantanés de VM](/fr/public-cloud/backups-snapshots/vm-snapshots)
