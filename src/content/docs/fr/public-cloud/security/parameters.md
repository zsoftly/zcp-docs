---
title: Magasin de paramètres
description:
  Organisez vos paramètres applicatifs hiérarchiques, chaînes sécurisées chiffrées, historiques de
  versions et politiques d'accès sur ZCP.
---

Le magasin de paramètres ZCP gère la configuration applicative hiérarchique avec des chemins séparés
par des barres obliques comme `/app/prd/api-url` ou `/app/stg/feature-flags`. Il prend en charge les
chaînes simples, les listes et les paramètres chiffrés **SecureString** avec historique des
versions, étiquettes, politiques d'accès et suppression logique.

## Capacités

- **Chemins hiérarchiques** : regroupez votre configuration par service et environnement (`dev`,
  `stg`, `prd`) et parcourez-la par préfixe de dossier.
- **Chaînes sécurisées** : chiffrez les réglages sensibles au repos tout en conservant les valeurs
  non sensibles en texte clair.
- **Historique de versions et étiquettes** : chaque modification de valeur crée une nouvelle
  version; la mise à jour des étiquettes par `PATCH` conserve la version courante intacte.
- **Politiques d'accès et récupération** : définissez des politiques par paramètre, effectuez une
  suppression logique des entrées obsolètes et restaurez-les au besoin.

## Prérequis et authentification

| Méthode                             | Opérations prises en charge                                                                                        | Remarques                                                                                       |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| Jeton de session console JWT (OIDC) | Les 7 opérations Paramètres (lister, lire/révéler, créer/mettre à jour, étiqueter, supprimer, restaurer, versions) | Exige une session active sur `console.zcp.zsoftly.ca` et un rôle RBAC approprié dans le compte. |
| Jeton d'API personnel (`zcp_pat_*`) | Non pris en charge                                                                                                 | Toutes les routes `/v1/accounts/{accountId}/parameters*` renvoient `403 token_not_permitted`.   |
| Vérification MFA récente (`900s`)   | Requise pour révéler une valeur SecureString ou remplacer une politique d'accès                                    | Renvoie `403 recent_auth_required` si le dernier deuxième facteur date de plus de 15 minutes.   |
| CLI / Terraform                     | Pas encore pris en charge                                                                                          | Les outils CLI et Terraform v1 hérités ne couvrent pas le magasin de paramètres Core v2.        |

## Créer et lire des paramètres hiérarchiques

### Dans la console

1. Connectez-vous à `https://console.zcp.zsoftly.ca` et sélectionnez votre compte.
2. Ouvrez **Sécurité** -> **Magasin de paramètres** et sélectionnez **Créer un paramètre**.
3. Saisissez un nom hiérarchique comme `/web/prd/public-origin` avec la valeur
   `https://app.example.ca`.
4. Choisissez **String** pour une configuration en clair ou **SecureString** pour une valeur
   chiffrée, puis enregistrez.
5. Ouvrez le paramètre pour consulter ses **Versions**, modifier ses **Étiquettes** ou définir sa
   **Politique d'accès**.

### Avec l'API Core v2

Encodez les barres obliques de `{parameterName}` en `%2F` dans l'URL lors des appels directs.

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# List parameters and folders under a prefix
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/parameters?prefix=/web/prd/"

# Create or update a parameter value
curl -sS -X PUT -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"type":"String","value":"https://app.example.ca"}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/parameters/%2Fweb%2Fprd%2Fpublic-origin"

# List all versions of a parameter
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/parameters/%2Fweb%2Fprd%2Fpublic-origin/versions"

# Update tags without creating a new version
curl -sS -X PATCH -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"tags":{"env":"prd","owner":"platform"}}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/parameters/%2Fweb%2Fprd%2Fpublic-origin"
```

## Points de terminaison clés

Consultez les 7 opérations et leurs schémas dans
[l'explorateur d'API interactif (Paramètres)](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/parameters).

- `GET /v1/accounts/{accountId}/parameters` : lister les paramètres et dossiers
- `GET /v1/accounts/{accountId}/parameters/{parameterName}` : lire les métadonnées, révéler la
  valeur ou lire la politique
- `PUT /v1/accounts/{accountId}/parameters/{parameterName}` : créer/mettre à jour la valeur ou
  remplacer la politique
- `PATCH /v1/accounts/{accountId}/parameters/{parameterName}` : mettre à jour les étiquettes sans
  nouvelle version
- `DELETE /v1/accounts/{accountId}/parameters/{parameterName}` : suppression logique d'un paramètre
- `POST /v1/accounts/{accountId}/parameters/{parameterName}` : restaurer un paramètre supprimé
  logiquement
- `GET /v1/accounts/{accountId}/parameters/{parameterName}/versions` : lister l'historique des
  versions

## Dépannage

- **`401 unauthorized`** : votre jeton de session OIDC est manquant ou expiré. Reconnectez-vous sur
  `https://console.zcp.zsoftly.ca`.
- **`403 token_not_permitted`** : vous avez utilisé un jeton `zcp_pat_*`. Le magasin de paramètres
  ne fait pas partie des 6 portées PAT et exige une session console JWT.
- **`403 recent_auth_required`** : révéler un paramètre `SecureString` ou modifier une politique
  nécessite une validation MFA récente (15 minutes, `900s`). Revalidez votre MFA et réessayez.
- **`404 Not Found` sur un chemin imbriqué** : vérifiez que chaque `/` dans `{parameterName}` est
  encodé en `%2F` dans l'URL.
- **Suppression accidentelle** : appelez `POST /v1/accounts/{accountId}/parameters/{parameterName}`
  (ou cliquez sur **Restaurer** dans la console) avant l'expiration de la rétention.
- **`429 Too Many Requests`** : chargez la configuration au démarrage de l'application ou mettez-la
  en cache par préfixe au lieu d'interroger l'API à chaque requête entrante.

Voir aussi : [Gestionnaire de secrets](/fr/public-cloud/security/secrets/),
[Service de gestion des clés (KMS)](/fr/public-cloud/security/kms/),
[Étiquettes de ressources](/fr/public-cloud/account/tags/).
