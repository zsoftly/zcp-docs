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

Pour agrandir le disque racine, consultez
[Stockage par blocs](/fr/public-cloud/compute/settings/block-storage). Un disque racine ne peut pas
être réduit.
