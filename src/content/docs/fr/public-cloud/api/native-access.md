---
title: Accès API de calcul natif
description:
  Activez l'accès signé à l'API de calcul natif sur https://compute.zsoftly.ca/client/api, créez et
  révoquez des paires de clés HMAC et renouvelez les clés héritées sur ZCP.
---

L'accès API de calcul natif permet à un compte de provisionner des identifiants dédiés pour
automatiser des requêtes signées directement vers le point de terminaison de calcul natif ZCP à
l'adresse **`https://compute.zsoftly.ca/client/api`**. Utilisez-le lorsque vos outils
d'automatisation ou d'orchestration existants exigent des paires de clés signées HMAC en complément
de l'API REST Core v2.

## Capacités

- **Provisionnement de locataire** : activez l'accès natif de calcul pour un compte et vérifiez
  l'état du provisionnement.
- **Cycle de vie des clés API** : émettez de nouvelles paires de clés (clé API et clé secrète,
  affichée une seule fois à la création), listez les métadonnées des clés actives et révoquez
  immédiatement une clé compromise ou inutilisée.
- **Gestion des clés d'utilisateurs hérités** : listez les utilisateurs hérités repris sur les
  comptes migrés, faites la rotation de leurs clés ou révoquez-les proprement.

## Prérequis et authentification

| Méthode                             | Opérations prises en charge                                                                         | Remarques                                                                                        |
| ----------------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Jeton de session console JWT (OIDC) | Les 8 opérations de gestion sur `https://api.zcp.zsoftly.ca/v1/accounts/{accountId}/native-access*` | Exige une session active sur `console.zcp.zsoftly.ca` et les droits propriétaire/administrateur. |
| Jeton d'API personnel (`zcp_pat_*`) | Non pris en charge                                                                                  | Toutes les routes `/native-access*` renvoient `403 token_not_permitted`.                         |
| Vérification MFA récente (`900s`)   | Requise pour activer l'accès, créer une paire de clés ou effectuer une rotation/révocation          | Renvoie `403 recent_auth_required` si le dernier deuxième facteur date de plus de 15 minutes.    |
| Paire de clés HMAC native           | Requêtes signées envoyées directement à `https://compute.zsoftly.ca/client/api`                     | Non acceptée sur `https://api.zcp.zsoftly.ca/v1/*`.                                              |

## Activer l'accès natif et émettre des clés

### Dans la console

1. Connectez-vous à `https://console.zcp.zsoftly.ca` et sélectionnez votre compte.
2. Ouvrez **Sécurité** -> **Clés d'accès** -> **API de calcul natif**.
3. Sélectionnez **Activer l'accès natif** si l'accès locataire n'est pas encore provisionné.
4. Sélectionnez **Créer une paire de clés**, complétez la vérification MFA si demandée, puis
   enregistrez la **clé API** et la **clé secrète** dans votre coffre. La clé secrète n'est affichée
   qu'une seule fois.
5. Configurez votre client signé vers `https://compute.zsoftly.ca/client/api`.

### Gérer les identifiants natifs avec l'API Core v2

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# Check native compute tenant provisioning status
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/native-access"

# Request native tenant provisioning
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/native-access"

# List issued native API keys (metadata only)
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/native-access/keys"

# Issue a new native API key pair (requires recent MFA)
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"name":"example-ca-automation"}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/native-access/keys"

# Revoke a native API key pair
curl -sS -X DELETE -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/native-access/keys/$KEY_PAIR_ID"
```

## Renouveler les clés sans interruption

1. Émettez une nouvelle paire de clés sous un nouveau nom (`POST .../native-access/keys`).
2. Mettez à jour votre coffre de secrets et validez une requête signée vers
   `https://compute.zsoftly.ca/client/api`.
3. Révoquez l'ancienne paire (`DELETE .../native-access/keys/{keyPairId}`). Sur les comptes migrés
   ayant des utilisateurs hérités, consultez `GET .../native-access/legacy-users` et renouvelez ou
   révoquez leurs clés via `.../legacy-users/{userId}/keys`.

## Points de terminaison clés

Consultez les 8 opérations et leurs schémas dans
[l'explorateur d'API interactif (Native Access)](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/native-access).

- `GET /v1/accounts/{accountId}/native-access` : lire l'état de provisionnement natif
- `POST /v1/accounts/{accountId}/native-access` : demander le provisionnement natif
- `GET /v1/accounts/{accountId}/native-access/keys` : lister les paires de clés natives
- `POST /v1/accounts/{accountId}/native-access/keys` : émettre une paire de clés native
- `DELETE /v1/accounts/{accountId}/native-access/keys/{keyPairId}` : révoquer une paire de clés
- `GET /v1/accounts/{accountId}/native-access/legacy-users` : lister les utilisateurs hérités repris
- `POST /v1/accounts/{accountId}/native-access/legacy-users/{userId}/keys` : faire la rotation des
  clés héritées
- `DELETE /v1/accounts/{accountId}/native-access/legacy-users/{userId}/keys` : révoquer les clés
  héritées

## Dépannage

- **`401 unauthorized` sur les routes de gestion Core v2** : votre jeton de session OIDC est
  manquant ou expiré. Reconnectez-vous sur `https://console.zcp.zsoftly.ca`.
- **`403 token_not_permitted`** : vous avez envoyé un jeton `zcp_pat_*` vers `/native-access*`. La
  gestion des clés natives exige une session console JWT.
- **`403 recent_auth_required`** : l'émission, la rotation ou la révocation de clés exige une
  validation MFA récente (15 minutes, `900s`). Revalidez votre MFA et réessayez.
- **Échec de signature sur `https://compute.zsoftly.ca/client/api`** : vérifiez que votre client
  trie les paramètres de requête sans tenir compte de la casse avant la signature HMAC-SHA1, encode
  correctement les valeurs en URL et utilise la clé secrète exacte copiée à la création.
- **Clé secrète perdue** : une clé secrète ne peut plus être affichée après création. Émettez une
  nouvelle paire, mettez à jour votre automatisation et révoquez l'ancienne clé.
- **`429 Too Many Requests`** : réduisez la fréquence d'interrogation et appliquez un délai
  progressif.

Voir aussi : [Authentification de l'API](/fr/public-cloud/api/authentication/),
[Référence de l'API](/fr/public-cloud/api/reference/),
[Vue d'ensemble Calcul](/fr/public-cloud/compute/).
