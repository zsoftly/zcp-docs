---
title: Instantanés de VM
sidebar_position: 1
---

Un instantané de VM capture tous les disques d'une instance au même instant, et sa mémoire si vous
l'incluez. Utilisez-le avant un changement risqué ou pour des essais. Pour une copie conservée à
part de l'instance, utilisez les [sauvegardes](/fr/public-cloud/backups-snapshots/backups). Les
instantanés de VM sont facturés à l'heure tant que vous les conservez.

Consultez la
[disponibilité par région](/fr/public-cloud/getting-started/regional-service-availability/) et les
actions de l’instance dans la console pour vérifier la prise en charge des instantanés. Un
instantané ne garantit pas la reprise dans une autre région.

## Prendre un instantané de VM

L'instance doit être en marche ou arrêtée.

1. Dans le menu latéral, ouvrez **Calcul → Machines virtuelles → Instances** et sélectionnez
   l'instance.
2. Sélectionnez l'onglet **Instantanés**.
3. Sous **Prendre un instantané de VM**, saisissez au besoin un **Nom de l’instantané** et une
   **Description**. Chacun peut compter au plus 255 caractères.
4. Au besoin, cochez **Inclure la mémoire**. Cette option est offerte seulement lorsque l'instance
   est en marche.
5. Au besoin, cochez **Mettre l’instance au repos** pour suspendre les écritures sur ses systèmes de
   fichiers pendant la prise de l'instantané.
6. Cliquez sur **Vérifier l’instantané de VM**, puis sur **Prendre cet instantané**.

## Consulter les instantanés de VM

Ouvrez **Sauvegarde et reprise → Instantanés → Instantanés de MV** pour voir les instantanés de VM
de toutes les instances. Pour en prendre un nouveau, ouvrez l'instance.

## Restaurer une instance

La restauration remplace les disques de l'instance par l'instantané. Les données écrites après
l'instantané sont perdues et ne peuvent pas être récupérées. L'instance revient aussi à l'offre de
calcul qu'elle avait au moment de l'instantané.

- Pour un instantané sans mémoire, arrêtez d'abord l'instance.
- Pour un instantané avec mémoire, l'instance doit être en marche.

1. Sur la ligne de l'instantané, cliquez sur **Restaurer**.
2. Saisissez le nom ou l'identifiant demandé pour confirmer.
3. Cliquez sur **Restaurer cette instance**.

## Supprimer un instantané de VM

Cliquez sur **Supprimer** sur la ligne de l'instantané, puis sur **Supprimer cet instantané de VM**.
Cette action est irréversible. L'instance elle-même ne change pas.

Voir aussi : [Instantanés de volume](/fr/public-cloud/storage/block-storage/snapshots),
[Sauvegardes](/fr/public-cloud/backups-snapshots/backups)
