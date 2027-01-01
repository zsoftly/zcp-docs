---
title: Gestion des coûts, budgets et utilisation
description:
  Analysez vos dépenses avec Cost Explorer, configurez des budgets mensuels et alertes, créez des
  estimations tarifaires, consultez les recommandations d'économies, exportez l'utilisation et
  suivez vos commandes sur ZCP.
---

La gestion des coûts ZCP offre aux propriétaires et administrateurs de facturation une vue précise
des dépenses actuelles et passées, des alertes budgétaires automatisées, des estimations tarifaires
avant déploiement, des recommandations d'économies, des exports d'utilisation et le suivi des
commandes.

## Capacités

- **Cost Explorer** : interrogez les dépenses par série temporelle, filtrez par service, région ou
  [étiquette de ressource](/fr/public-cloud/account/tags/), lisez le relevé mensuel par ligne de
  facture et consolidez les coûts d'une organisation.
- **Budgets et alertes** : fixez des seuils mensuels en CAD et suivez l'historique des alertes
  lorsque la dépense réelle ou projetée franchit un seuil.
- **Calculateur et estimations** : consultez le catalogue tarifaire de votre compte, vérifiez
  l'admissibilité au forfait gratuit et la capacité d'IP publiques par zone, calculez des
  estimations en direct et enregistrez des estimations réutilisables.
- **Recommandations d'économies** : examinez les suggestions automatisées d'optimisation, écartez
  celles qui ne s'appliquent pas ou rouvrez-les plus tard.
- **API d'utilisation et exports** : récupérez les relevés tarifés paginés (`cursor`/`limit`),
  générez des résumés regroupés et exportez des rapports CSV ou JSON.
- **Commandes** : listez les commandes soumises, suivez l'état de lancement d'une instance et
  annulez une commande admissible en attente.

## Prérequis et authentification

| Méthode                             | Opérations prises en charge                                                                     | Remarques                                                                                                                                        |
| ----------------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Jeton d'API personnel (`zcp_pat_*`) | `GET /v1/accounts/{accountId}/usage` et routes de lecture `/billing/*` avec la portée `billing` | Exige le rôle `owner` ou `billing_admin`. Costs, Budgets, Pricing, Savings, Orders et les exports d'utilisation exigent une session console JWT. |
| Jeton de session console JWT (OIDC) | Toutes les routes Costs, Budgets, Pricing, Savings, Usage (y compris exports) et Orders         | Exige le rôle `owner` ou `billing_admin` sur `console.zcp.zsoftly.ca`.                                                                           |
| CLI / Terraform                     | Pas encore pris en charge                                                                       | Les outils CLI et Terraform v1 hérités ne couvrent pas la gestion des coûts Core v2.                                                             |

## Analyser les coûts, fixer des budgets et exporter l'utilisation

### Dans la console

1. Connectez-vous à `https://console.zcp.zsoftly.ca` et sélectionnez votre compte.
2. Ouvrez **Facturation** -> **Cost Explorer** pour regrouper les dépenses par service, région ou
   étiquette.
3. Ouvrez **Facturation** -> **Budgets** pour créer un seuil d'alerte mensuel.
4. Ouvrez **Facturation** -> **Calculateur de prix** pour enregistrer une estimation avant de
   déployer une charge de travail.
5. Ouvrez **Facturation** -> **Économies** pour consulter les recommandations ou **Facturation** ->
   **Utilisation** pour télécharger des exports CSV ou JSON.

### Avec l'API Core v2

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# Read paginated usage with a read-only Personal API Token (billing scope)
curl -sS -H "Authorization: Bearer $ZCP_TOKEN" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/usage?from=2026-11-01T00:00:00Z&to=2026-12-01T00:00:00Z&limit=100"

# Query Cost Explorer breakdown (Console Session JWT)
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/costs"

# Create a monthly spend budget (Console Session JWT)
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"name":"example-ca-prd-monthly","amountCents":50000,"currency":"CAD"}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/budgets"

# List automated savings recommendations (Console Session JWT)
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/recommendations"

# Calculate a pricing estimate without saving (Console Session JWT)
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"region":"YOW1","items":[]}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/pricing/estimate"
```

## Points de terminaison clés

Explorez chaque opération et schéma dans l'explorateur d'API interactif :
[Costs](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/costs),
[Budgets](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/budgets),
[Pricing](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/pricing),
[Savings](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/savings),
[Usage](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/usage) et
[Orders](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/orders).

- **Costs** : `GET /v1/accounts/{accountId}/costs`, `.../costs/dimensions`,
  `.../costs/organization`, `.../costs/statement`
- **Budgets** : `GET/POST /v1/accounts/{accountId}/budgets`,
  `GET/PUT/DELETE .../budgets/{budgetId}`, `GET .../budget-alerts`,
  `GET .../budgets/{budgetId}/alerts`
- **Pricing** : `GET .../pricing/catalogue`, `GET .../pricing/capacity`, `POST .../pricing/check`,
  `POST .../pricing/estimate`, `GET/POST/PUT/DELETE .../pricing/estimates`
- **Savings** : `GET .../recommendations`, `GET .../{recommendationId}`, `POST .../dismiss`,
  `POST .../reopen`
- **Usage** : `GET .../usage` (portée PAT `billing` prise en charge), `GET .../usage/summary`,
  `GET .../usage/export`, `GET .../usage/exports`
- **Orders** : `GET/POST .../orders`, `GET .../orders/{orderId}`,
  `POST .../orders/{orderId}/cancel`, `GET .../orders/{requestId}/launch`

## Dépannage

- **`401 unauthorized`** : jeton ou session manquant, invalide ou expiré.
- **`403 token_not_permitted`** : vous avez utilisé un jeton `zcp_pat_*` sur une route Costs,
  Budgets, Pricing, Savings, Orders ou Usage Export. Utilisez un jeton `zcp_pat_*` avec la portée
  `billing` uniquement pour `GET .../usage`, `.../billing/status`, `.../billing/invoices` et
  `.../billing/payment-methods`.
- **`404 Not Found` sur les routes de facturation ou d'utilisation** : votre rôle est `member` au
  lieu de `owner` ou `billing_admin`. Demandez au propriétaire de l'organisation de mettre à jour
  votre rôle.
- **`400 invalid usage request`** : vérifiez que `from` et `to` sont des horodatages ISO 8601 UTC,
  que `to` suit `from`, que la plage ne dépasse pas 400 jours et que `limit` est entre 1 et 200.
- **`429 Too Many Requests`** : espacez les exports automatisés et suivez la pagination
  `nextCursor`.

Voir aussi : [Vue d'ensemble de la facturation](/fr/public-cloud/billing/),
[Étiquettes de ressources](/fr/public-cloud/account/tags/),
[Démarrage rapide de l'API](/fr/public-cloud/api/quickstart/).
