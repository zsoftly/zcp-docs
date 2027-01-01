---
title: Journaux d'activité d'instance
sidebar_position: 7
description:
  Consultez l'historique des actions d'une machine virtuelle dans la console ZCP, inspectez les
  journaux d'audit fusionnés du compte et exportez en CSV ou JSON avec l'API Audit Core v2.
---

L'onglet **Activité** d'une machine virtuelle liste chaque action du cycle de vie effectuée sur
l'instance (alimentation, redimensionnement, réinstallation du système, règles de pare-feu et
réseau), du plus récent au plus ancien.

Pour les pistes d'audit à l'échelle du compte sur tous les services, les exports CSV/JSON, les
notifications et les demandes de quota, consultez
[Activité du compte, notifications et limites](/fr/public-cloud/account/activity-and-limits/).

## Consulter l'activité d'une instance dans la console

1. Connectez-vous à `https://console.zcp.zsoftly.ca` et sélectionnez votre compte et votre région
   (`YOW1` ou `YUL1`).
2. Ouvrez **Calcul** -> **Machines virtuelles** -> **Instances** et ouvrez une instance.
3. Sélectionnez l'onglet **Activité**.

Chaque entrée indique :

- **Action** : l'opération demandée (démarrage, arrêt, redémarrage, redimensionnement ou
  réinstallation).
- **Résultat** : succès, échec ou tâche en cours.
- **Effectuée par** : l'utilisateur ou le système ayant lancé l'action.
- **Quand** : l'horodatage UTC de l'événement.
- **Détails** : paramètres, identifiants cibles ou motif d'échec.

## Interroger l'activité fusionnée avec l'API

[L'API Audit Core v2](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/audit) fusionne les événements
d'infrastructure et les événements Core v2 du compte à l'aide d'une session console JWT (les jetons
`zcp_pat_*` ne sont pas pris en charge sur les routes d'audit) :

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# List merged cloud and Core activity events
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/activity"

# Export filtered audit events as CSV
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/audit-events/export?format=csv" \
  -o instance-audit.csv
```

## Dépannage

- **Action récente absente** : les tâches longues figurent dans les opérations en cours
  (`GET /v1/accounts/{accountId}/operations`) jusqu'à leur achèvement.
- **Besoin d'une archive de conformité multi-instances** : utilisez **Compte** -> **Activité** ->
  **Exporter CSV / JSON**
  ([Activité du compte et limites](/fr/public-cloud/account/activity-and-limits/)).
- **`403 token_not_permitted` sur `/activity` ou `/audit-events`** : les routes d'audit exigent une
  session console JWT plutôt qu'un jeton `zcp_pat_*`.

Voir aussi :
[Activité du compte, notifications et limites](/fr/public-cloud/account/activity-and-limits/),
[Vue d'ensemble des instances](/fr/public-cloud/compute/instance-overview/),
[Explorateur d'API interactif : Audit](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/audit).
