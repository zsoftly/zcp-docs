---
title: Étiquettes de ressources et politiques d'étiquetage
description:
  Classez vos ressources infonuagiques par paires clé-valeur, recherchez par étiquette, effectuez
  des mises à jour en lot et appliquez des politiques d'étiquetage sur ZCP.
---

Les étiquettes de ressources associent des métadonnées clé-valeur comme `env=prd`, `team=payments`
ou `cost-center=cc-104` aux ressources de votre compte ZCP. Utilisez-les pour rechercher votre
inventaire, ventiler vos dépenses dans la
[gestion des coûts](/fr/public-cloud/billing/cost-management/) et appliquer des règles de
gouvernance.

## Capacités

- **Recherche interservices par étiquette** : interrogez toutes les ressources étiquetées d'un
  compte par clé, valeur ou type de ressource.
- **Mises à jour en lot** : ajoutez ou supprimez des étiquettes sur plusieurs ressources en une
  seule requête.
- **Politiques de compte et d'organisation** : définissez des clés obligatoires et des valeurs
  autorisées au niveau du compte ou de l'organisation.
- **Aperçu des violations** : vérifiez quelles ressources existantes enfreignent une politique
  candidate avant de l'enregistrer et de l'appliquer.

## Prérequis et authentification

| Méthode                             | Opérations prises en charge                                                                                       | Remarques                                                                                       |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Jeton de session console JWT (OIDC) | Les 6 opérations Étiquettes (recherche, lecture, mise à jour en lot, lecture/enregistrement/aperçu de politiques) | Exige une session active sur `console.zcp.zsoftly.ca` et un rôle RBAC approprié dans le compte. |
| Jeton d'API personnel (`zcp_pat_*`) | Non pris en charge                                                                                                | Toutes les routes `/v1/accounts/{accountId}/tags/*` renvoient `403 token_not_permitted`.        |
| Vérification MFA récente (`900s`)   | Requise lors de l'enregistrement des politiques d'organisation lorsque demandée                                   | Renvoie `403 recent_auth_required` si le dernier deuxième facteur date de plus de 15 minutes.   |
| CLI / Terraform                     | Pas encore pris en charge                                                                                         | Les outils CLI et Terraform v1 hérités ne couvrent pas les étiquettes ni politiques Core v2.    |

## Étiqueter des ressources et appliquer des politiques

### Dans la console

1. Connectez-vous à `https://console.zcp.zsoftly.ca` et sélectionnez votre compte.
2. Ouvrez **Compte** -> **Étiquettes** pour rechercher des ressources par clé ou valeur, ou modifiez
   les étiquettes directement sur la page d'une ressource.
3. Ouvrez l'onglet **Politiques d'étiquetage** pour définir des clés obligatoires (par exemple `env`
   avec les valeurs autorisées `dev`, `stg`, `prd`) au niveau du compte ou de l'organisation.
4. Sélectionnez **Aperçu des violations** pour repérer les ressources non conformes avant
   d'enregistrer la politique.

### Avec l'API Core v2

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# Search resources matching a tag filter
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/tags/search?key=env&value=prd"

# Bulk set tags across multiple resources
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"resources":[{"kind":"instance","id":"vm-1234"}],"set":{"env":"prd","domain":"example.ca"}}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/tags/bulk"

# Read active account and organization tag policies
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/tags/policies"

# Preview policy violations before saving
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"rules":[{"key":"env","required":true,"allowedValues":["dev","stg","prd"]}]}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/tags/policies/preview"
```

## Points de terminaison clés

Consultez les 6 opérations et leurs schémas dans
[l'explorateur d'API interactif (Étiquettes)](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/tags).

- `GET /v1/accounts/{accountId}/tags/search` : rechercher des ressources par étiquette
- `GET /v1/accounts/{accountId}/tags/resource` : lire les étiquettes et violations d'une ressource
- `POST /v1/accounts/{accountId}/tags/bulk` : définir ou retirer des étiquettes en lot
- `GET /v1/accounts/{accountId}/tags/policies` : lire les politiques de compte et d'organisation
- `POST /v1/accounts/{accountId}/tags/policies/preview` : prévisualiser les violations
- `PUT /v1/accounts/{accountId}/tags/policies/{scope}` : enregistrer une politique `account` ou
  `organization`

## Dépannage

- **`401 unauthorized`** : jeton de session OIDC manquant ou expiré. Reconnectez-vous sur
  `https://console.zcp.zsoftly.ca`.
- **`403 token_not_permitted`** : vous avez envoyé un jeton `zcp_pat_*`. Les routes d'étiquettes ne
  font pas partie des 6 portées PAT et exigent une session console JWT.
- **`403 recent_auth_required`** : la modification d'une politique d'organisation nécessite une
  validation MFA récente (15 minutes, `900s`). Revalidez votre MFA et réessayez.
- **Enregistrement refusé ou violations inattendues** : exécutez d'abord
  `POST .../tags/policies/preview` pour lister les ressources non conformes, puis corrigez-les avec
  `POST .../tags/bulk`.
- **`429 Too Many Requests`** : regroupez vos modifications dans `POST .../tags/bulk` plutôt que de
  lancer des mises à jour individuelles en boucle.

Voir aussi : [Gestion des coûts](/fr/public-cloud/billing/cost-management/),
[Activité du compte et limites](/fr/public-cloud/account/activity-and-limits/),
[Vue d'ensemble IAM](/fr/public-cloud/iam/overview/).
