---
title: Mise à l'échelle automatique
---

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

## Flux API

Surveillez vos ressources de calcul et opérations actives via
[l'API Compute Core v2](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/compute) et
[l'API Operations](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/operations) avec une session
console JWT (les jetons `zcp_pat_*` ne couvrent pas la mise à l'échelle automatique; `zcp-cli` et
Terraform ciblent uniquement CMP v1).

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# Check in-progress scaling or provisioning operations
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/operations"
```

## Dépannage

- **Règle d'équilibreur impossible à sélectionner** : la règle cible du
  [répartiteur de charge](/fr/public-cloud/load-balancer/) ne doit avoir aucune instance attachée
  manuellement; créez une règle dédiée.
- **L'extension s'arrête avant le maximum d'instances** : vérifiez vos quotas de vCPU, mémoire et
  instances dans [Activité du compte et limites](/fr/public-cloud/account/activity-and-limits/).
- **Oscillations rapides entre montée et descente** : augmentez **Duration** et **Quiet Time** sur
  les politiques de montée et de descente.

Voir aussi : [Équilibreur de charge](/fr/public-cloud/load-balancer/),
[Vue d'ensemble Calcul](/fr/public-cloud/compute/),
[Explorateur d'API interactif : Compute](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/compute).
