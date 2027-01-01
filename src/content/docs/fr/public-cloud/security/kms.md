---
title: Service de gestion des clés (KMS)
description:
  Créez des clés de chiffrement en transit régionales, chiffrez et déchiffrez des charges utiles,
  effectuez la rotation des versions et appliquez des politiques d'accès sur ZCP.
---

Le service de gestion des clés (KMS) ZCP fournit des clés de chiffrement en transit régionales afin
que vos applications chiffrent et déchiffrent des données sans manipuler directement le matériel
cryptographique. Les clés demeurent dans le périmètre KMS géré avec rotation versionnée, politiques
d'accès et suppression planifiée.

## Capacités

- **Chiffrement et déchiffrement en transit** : envoyez un texte en clair encodé en base64 pour
  obtenir un texte chiffré versionné, puis déchiffrez-le avec n'importe quelle version active.
- **Rotation et gestion des versions** : effectuez la rotation manuellement ou selon un intervalle
  défini tout en conservant les versions antérieures pour déchiffrer les données existantes.
- **Politiques d'accès et suivi d'utilisation** : définissez des politiques par clé et consultez les
  ressources ZCP qui référencent une clé avant de la désactiver ou de la supprimer.
- **Suppression sécurisée** : planifiez la suppression avec une période d'attente et annulez-la
  avant l'échéance si la clé reste nécessaire.

## Prérequis et authentification

| Méthode                             | Opérations prises en charge                                                                 | Remarques                                                                                       |
| ----------------------------------- | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Jeton de session console JWT (OIDC) | Les 13 opérations KMS (créer, lister, chiffrer, déchiffrer, rotation, politique, supprimer) | Exige une session active sur `console.zcp.zsoftly.ca` et un rôle RBAC approprié dans le compte. |
| Jeton d'API personnel (`zcp_pat_*`) | Non pris en charge                                                                          | Toutes les routes `/v1/accounts/{accountId}/kms/*` renvoient `403 token_not_permitted`.         |
| Vérification MFA récente (`900s`)   | Requise pour les actions sensibles sur le cycle de vie et les politiques de clés            | Renvoie `403 recent_auth_required` si le dernier deuxième facteur date de plus de 15 minutes.   |
| CLI / Terraform                     | Pas encore pris en charge                                                                   | Les outils CLI et Terraform v1 hérités ne couvrent pas KMS Core v2.                             |

## Créer et utiliser une clé en transit

### Dans la console

1. Connectez-vous à `https://console.zcp.zsoftly.ca`, sélectionnez votre compte et choisissez la
   région cible (`YOW1` ou `YUL1`).
2. Ouvrez **Sécurité** -> **KMS** et sélectionnez **Créer une clé**.
3. Saisissez un nom, une description et un intervalle de rotation automatique facultatif, puis
   confirmez.
4. Ouvrez la clé pour configurer sa **Politique**, inspecter ses **Versions** ou vérifier ses
   **Utilisations**.

### Avec l'API Core v2

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# List KMS transit keys in the selected region
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/kms/keys"

# Encrypt base64-encoded plaintext
PLAINTEXT_B64=$(printf 'example-ca-payload' | base64)
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d "{\"plaintext\":\"$PLAINTEXT_B64\"}" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/kms/keys/$KEY_ID/encrypt"

# Decrypt ciphertext returned by the encrypt call
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d "{\"ciphertext\":\"$CIPHERTEXT\"}" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/kms/keys/$KEY_ID/decrypt"

# Rotate the key to a new version
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/kms/keys/$KEY_ID/rotate"
```

## Points de terminaison clés

Consultez les 13 opérations et leurs schémas dans
[l'explorateur d'API interactif (KMS)](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/kms).

- `GET /v1/accounts/{accountId}/kms/keys` et `POST /v1/accounts/{accountId}/kms/keys`
- `GET /v1/accounts/{accountId}/kms/keys/{keyId}`, `PATCH` et `DELETE` (planifier la suppression)
- `POST /v1/accounts/{accountId}/kms/keys/{keyId}/cancel-deletion`
- `POST /v1/accounts/{accountId}/kms/keys/{keyId}/encrypt`
- `POST /v1/accounts/{accountId}/kms/keys/{keyId}/decrypt`
- `POST /v1/accounts/{accountId}/kms/keys/{keyId}/rotate`
- `GET /v1/accounts/{accountId}/kms/keys/{keyId}/versions`
- `GET /v1/accounts/{accountId}/kms/keys/{keyId}/policy` et `PUT`
- `GET /v1/accounts/{accountId}/kms/keys/{keyId}/uses`

## Dépannage

- **`401 unauthorized`** : jeton de session manquant ou expiré. Reconnectez-vous sur
  `https://console.zcp.zsoftly.ca`.
- **`403 token_not_permitted`** : vous avez utilisé un jeton `zcp_pat_*` en lecture seule. KMS ne
  fait pas partie des 6 portées PAT et requiert une session console JWT.
- **`403 recent_auth_required`** : la modification des politiques, la rotation ou la suppression
  exigent une validation MFA de moins de 15 minutes (`900s`). Revalidez votre deuxième facteur et
  réessayez.
- **Échec du déchiffrement sur une clé désactivée ou en attente de suppression** : réactivez la clé
  via `PATCH` ou annulez la suppression planifiée via `POST .../cancel-deletion`.
- **Suppression refusée** : vérifiez `GET .../uses` pour repérer les ressources qui dépendent encore
  de la clé, migrez-les vers une autre clé, puis planifiez de nouveau la suppression.
- **`429 Too Many Requests`** : réduisez le débit d'appels ou utilisez le chiffrement d'enveloppe
  (chiffrez une clé locale avec KMS plutôt que chaque enregistrement individuel).

Voir aussi : [Gestionnaire de secrets](/fr/public-cloud/security/secrets/),
[Magasin de paramètres](/fr/public-cloud/security/parameters/),
[Authentification de l'API](/fr/public-cloud/api/authentication/).
