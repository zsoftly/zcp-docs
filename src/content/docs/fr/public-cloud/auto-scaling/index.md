---
title: Mise à l'échelle automatique
---

:::caution

La nouvelle console ZSoftly Cloud n’offre pas encore la mise à l’échelle automatique. Cette page
décrit encore l’ancienne CMP. Vous pouvez aussi la lire sous **V1 Legacy CMP** dans le menu des
versions. Consultez [Passer à la nouvelle console](/fr/public-cloud/getting-started/new-console).

:::

La mise à l'échelle automatique ajuste automatiquement le nombre d'instances VM selon la demande en
temps réel, afin d'assurer la disponibilité tout en réduisant les coûts.

### Créer un groupe de mise à l'échelle automatique

- Dans le menu de gauche, cliquez sur **Auto-Scaling**.
- Cliquez sur **Create New**.

![Formulaire de création d'un groupe de mise à l'échelle automatique](../../../../../assets/auto-scaling/auto-scaling-create-an-auto-scaling-group.webp)

### Étapes

1. **Project** : sélectionnez le projet.
2. **Location** : sélectionnez le centre de données.
3. **Network** : sélectionnez ou créez un réseau.
4. **Load Balancer** : sélectionnez un équilibreur de charge existant.
5. **Rule** : sélectionnez une règle d'équilibrage de charge à laquelle aucune instance n'est
   attachée.
6. **Image** : sélectionnez le système d'exploitation (Linux ou Windows) et sa version.
7. **Storage Type** : sélectionnez le type de stockage (par exemple, `b2.g1` ou `b2.g2`).
8. **VM Autoscale Plan** : sélectionnez un plan de mise à l'échelle automatique.
9. **Plan** : sélectionnez un plan de calcul.
10. **Server Settings** : ajoutez une clé SSH et un script de démarrage (tous deux facultatifs).
11. **Affinity Groups** : ajoutez les instances à un groupe d'affinité (facultatif).
12. **Capacity Planner** : définissez **Minimum Instances**, **Maximum Instances**, **Expunge VM
    Grace Period** (secondes) et **Polling Interval** (secondes).
13. **Scale Up Policy** : ajoutez au moins une politique. Définissez **Name**, **Duration**
    (secondes) et **Quiet Time** (secondes).
14. **Scale Down Policy** : ajoutez au moins une politique. Définissez **Name**, **Duration**
    (secondes) et **Quiet Time** (secondes).
15. **Name** : saisissez un nom unique.
16. **Create** : sélectionnez un cycle de facturation et cliquez sur **Create**.
