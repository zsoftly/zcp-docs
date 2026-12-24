---
title: Instantanés de volume
sidebar_position: 3
slug: fr/v1/public-cloud/storage/block-storage/snapshots
---

Les instantanés de volume capturent l'état actuel d'un volume de stockage bloc à un moment précis.
Utilisez-les pour la sauvegarde, la récupération après suppression accidentelle ou la corruption.

### Créer un instantané de volume

- Dans le menu de gauche, cliquez sur **Instantanés** → onglet **Volume Snapshot**.
- Cliquez sur **Take Snapshot** ou sur l'icône **+**.

![Page Instantanés sur l'onglet Volume Snapshot avec le bouton Take Snapshot (+)](../../../../../../../assets/storage/block-storage/v1/snapshots-create-a-volume-snapshot.webp)

### Étapes

1. **Choisir un emplacement** : sélectionnez le centre de données.
2. **Assigner à un projet**.
3. **Choisir le stockage bloc** : sélectionnez le volume à instantané.
4. **Nom de l'instantané** : fournissez un nom unique.
5. **Créer** : cycle de facturation : Hourly seulement. Règle de facturation : Fixed Prorata
   seulement. Cliquez sur **Take Snapshot**.

![Formulaire Take Volume Snapshot : emplacement, projet, stockage bloc, nom et facturation](../../../../../../../assets/storage/block-storage/v1/snapshots-steps.webp)

Voir aussi : [Créer un volume](/fr/v1/public-cloud/storage/block-storage/create-volume),
[Instantanés de VM](/fr/v1/public-cloud/backups-snapshots/vm-snapshots)
