---
title: Redimensionner le plan
sidebar_position: 2
---

## Changer le type d'instance

Le redimensionnement change le nombre de vCPU et la mémoire d'une instance. Il ne modifie ni le
disque racine ni son prix. L'instance doit être arrêtée.

1. Ouvrez l'instance et cliquez sur **Arrêter**.
2. Cliquez sur **Actions**, puis sur **Redimensionner**. L'onglet **Paramètres** s'ouvre.
3. Cliquez sur **Redimensionner l’instance**.
4. Sous **Nouvelle offre de calcul**, choisissez le forfait.
5. Cliquez sur **Vérifier le redimensionnement** et comparez l'offre actuelle et la nouvelle.
6. Cliquez sur **Redimensionner cette instance**.
7. Cliquez sur **Démarrer**.

Le tarif de calcul et les quotas suivent le nouveau forfait. Les tailles personnalisées de CPU et de
mémoire ne sont pas offertes.

:::note

Une instance arrêtée peut passer à un autre forfait. Le disque racine ne rétrécit jamais.

:::

## Agrandir le disque racine

Avant de commencer, vérifiez que le volume est à l'état Prêt.

1. Allez à **Stockage → Stockage en mode bloc → Volumes** et ouvrez le disque racine de l'instance.
2. Cliquez sur **Actions**, puis sur **Redimensionner**.
3. Sous **Nouvelle taille (Gio)**, entrez un nombre entier plus grand que la taille actuelle.
4. Cliquez sur **Vérifier le redimensionnement** et vérifiez la taille actuelle et la nouvelle.
5. Cliquez sur **Redimensionner ce volume**.
6. Agrandissez le système de fichiers depuis l'instance. La console agrandit seulement le disque.

Vous ne pouvez pas réduire un disque racine.
