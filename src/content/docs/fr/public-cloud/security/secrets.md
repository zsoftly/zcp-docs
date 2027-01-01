---
title: Gestionnaire de secrets
description:
  Stockez des secrets chiffrés, gérez leurs versions, révélez les valeurs avec journal d'audit,
  configurez les accès et planifiez la rotation sur ZCP.
---

Le gestionnaire de secrets ZCP conserve au repos et de façon chiffrée vos identifiants sensibles
comme les mots de passe de bases de données, clés d'API et jetons de signature. Chaque lecture,
révélation, modification d'accès et rotation est consignée dans le
[journal d'audit](/fr/public-cloud/account/activity-and-limits/) de votre compte.

## Capacités

- **Secrets fournis ou générés** : enregistrez un identifiant existant ou laissez ZCP générer une
  valeur aléatoire.
- **Versions immuables et révélation contrôlée** : ajoutez de nouvelles versions sans écraser
  l'historique et révélez une version précise uniquement par la route dédiée.
- **Autorisations d'accès** : accordez des droits de lecture ou de gestion à des membres précis de
  l'organisation et à des charges de travail pour chaque secret.
- **Rotation et suppression sécurisée** : lancez une rotation sur demande pour les secrets générés,
  configurez la rotation automatique ou des rappels, planifiez la suppression avec fenêtre de
  récupération et annulez-la avant l'échéance.

## Prérequis et authentification

| Méthode                             | Opérations prises en charge                                                                | Remarques                                                                                        |
| ----------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| Jeton de session console JWT (OIDC) | Les 13 opérations Secrets (création, versions, révélation, accès, rotation, suppression)   | Exige une session active sur `console.zcp.zsoftly.ca` et un rôle RBAC ou un droit sur le secret. |
| Jeton d'API personnel (`zcp_pat_*`) | Non pris en charge                                                                         | Toutes les routes `/v1/accounts/{accountId}/secrets/*` renvoient `403 token_not_permitted`.      |
| Vérification MFA récente (`900s`)   | Requise pour révéler une valeur, modifier les autorisations d'accès ou supprimer un secret | Renvoie `403 recent_auth_required` si le dernier deuxième facteur date de plus de 15 minutes.    |
| CLI / Terraform                     | Pas encore pris en charge                                                                  | Les outils CLI et Terraform v1 hérités ne couvrent pas le gestionnaire de secrets Core v2.       |

## Stocker, versionner et révéler un secret

### Dans la console

1. Connectez-vous à `https://console.zcp.zsoftly.ca` et sélectionnez votre compte.
2. Ouvrez **Sécurité** -> **Secrets** et sélectionnez **Créer un secret**.
3. Saisissez un nom (par exemple `prd-api-webhook-key`), une description, des étiquettes et une date
   d'expiration facultative.
4. Fournissez la valeur initiale ou choisissez **Générer un secret**.
5. Ouvrez le secret pour consulter ses **Versions**, configurer les **Accès** des membres ou des
   charges de travail, ou activer la **Rotation**.

### Avec l'API Core v2

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# List secret metadata (values are never returned in list responses)
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/secrets"

# Add a new version to an existing secret
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"value":"rotated-secret-for-example-ca"}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/secrets/$SECRET_ID/versions"

# Reveal a specific version (requires recent MFA)
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/secrets/$SECRET_ID/versions/2/value"

# Rotate a generated secret to a fresh random value
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/secrets/$SECRET_ID/rotate"
```

## Points de terminaison clés

Consultez les 13 opérations et leurs schémas dans
[l'explorateur d'API interactif (Secrets)](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/secrets).

- `GET /v1/accounts/{accountId}/secrets` et `POST /v1/accounts/{accountId}/secrets`
- `GET /v1/accounts/{accountId}/secrets/{secretId}`, `PATCH` et `DELETE` (planifier la suppression)
- `POST /v1/accounts/{accountId}/secrets/{secretId}/cancel-deletion`
- `GET /v1/accounts/{accountId}/secrets/{secretId}/versions` et `POST`
- `GET /v1/accounts/{accountId}/secrets/{secretId}/versions/{version}/value` (révéler la valeur)
- `GET /v1/accounts/{accountId}/secrets/{secretId}/access` et `PUT` (autorisations membres et
  charges)
- `POST /v1/accounts/{accountId}/secrets/{secretId}/rotate`
- `PUT /v1/accounts/{accountId}/secrets/{secretId}/rotation`

## Dépannage

- **`401 unauthorized`** : jeton de session OIDC manquant ou expiré. Reconnectez-vous sur
  `https://console.zcp.zsoftly.ca`.
- **`403 token_not_permitted`** : vous avez envoyé un jeton `zcp_pat_*`. Le gestionnaire de secrets
  exige une session console JWT et n'est jamais exposé aux jetons personnels en lecture seule.
- **`403 recent_auth_required`** : révéler un secret ou modifier les accès exige une vérification
  MFA récente (moins de 15 minutes, soit `900s`). Revalidez votre deuxième facteur et réessayez.
- **`404 Not Found` sur un secret existant** : vérifiez que vous disposez d'une autorisation
  explicite sur le secret ou d'un rôle propriétaire/administrateur dans le compte.
- **Échec de rotation sur un secret fourni** : `POST .../rotate` s'applique aux secrets générés.
  Pour un identifiant géré à l'externe, ajoutez une nouvelle version avec `POST .../versions`.
- **`429 Too Many Requests`** : placez la configuration non sensible dans le
  [Magasin de paramètres](/fr/public-cloud/security/parameters/) et évitez de révéler les secrets à
  chaque requête.

Voir aussi : [Service de gestion des clés (KMS)](/fr/public-cloud/security/kms/),
[Magasin de paramètres](/fr/public-cloud/security/parameters/),
[Activité du compte et limites](/fr/public-cloud/account/activity-and-limits/).
