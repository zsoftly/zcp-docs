---
title: Certificats
description:
  Demandez des certificats TLS gérés ACME, importez des ensembles PEM externes, validez le DNS et
  attachez des certificats aux services sur ZCP.
---

Le gestionnaire de certificats ZCP émet des certificats TLS gérés ACME, conserve des certificats PEM
importés et suit les liaisons aux répartiteurs de charge et services Web. Les clés privées restent
chiffrées et ne sont jamais renvoyées par les routes de lecture.

## Capacités

- **Certificats gérés ACME** : demandez des certificats TLS automatisés pour des domaines comme
  `example.ca` et `*.example.ca` avec validation DNS et renouvellement automatique.
- **Certificats importés** : téléversez des chaînes de certificats PEM externes et leurs clés
  privées, puis réimportez les versions renouvelées sur place sans rompre les liaisons.
- **Liaisons et protection contre la suppression** : attachez des certificats aux ressources cibles,
  vérifiez les liaisons actives avant toute suppression et activez la protection sur les certificats
  critiques.

## Prérequis et authentification

| Méthode                             | Opérations prises en charge                                                                                                                          | Remarques                                                                                                      |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Jeton d'API personnel (`zcp_pat_*`) | Routes `GET` en lecture seule avec la portée `certificates` (`/certificates`, `/certificates/configuration`, `/{id}`, `/attachments`)                | Ne renvoie jamais de clé privée. Toute écriture (`POST`, `PATCH`, `DELETE`) renvoie `403 token_not_permitted`. |
| Jeton de session console JWT (OIDC) | Toutes les opérations de lecture et d'écriture (demande, importation, réimportation, nouvelle tentative, liaison, retrait, mise à jour, suppression) | Exige un rôle RBAC approprié dans le compte sur `console.zcp.zsoftly.ca`.                                      |
| Vérification MFA récente (`900s`)   | Modifications sensibles lorsque demandées                                                                                                            | Renvoie `403 recent_auth_required` si le dernier deuxième facteur date de plus de 15 minutes.                  |
| CLI / Terraform                     | Pas encore pris en charge                                                                                                                            | Les outils CLI et Terraform v1 hérités ne couvrent pas Certificats Core v2.                                    |

## Demander ou importer un certificat

### Dans la console

1. Connectez-vous à `https://console.zcp.zsoftly.ca` et sélectionnez votre compte.
2. Ouvrez **Sécurité** -> **Certificats**.
3. Sélectionnez **Demander un certificat géré** pour lancer une émission ACME, ou **Importer un
   certificat** pour téléverser un ensemble PEM externe et sa clé privée.
4. Pour un certificat géré, publiez l'enregistrement DNS de validation affiché dans votre zone (par
   exemple `_acme-challenge.example.ca`). Si la zone est hébergée dans
   [ZCP DNS](/fr/public-cloud/dns/overview/), créez l'enregistrement TXT dans le même compte.
5. Lorsque l'état passe à **Émis**, ouvrez le certificat et ajoutez vos liaisons sous **Liaisons**.

### Lire les certificats avec un jeton d'API personnel

Créez un jeton `zcp_pat_*` avec la portée **Certificats** (`certificates`) sous **Mon profil** ->
**Jetons API**.

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# List all certificates in the account (metadata only, no private keys)
curl -sS -H "Authorization: Bearer $ZCP_TOKEN" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/certificates"

# Check Certificate Manager limits and capabilities
curl -sS -H "Authorization: Bearer $ZCP_TOKEN" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/certificates/configuration"

# List attachments for one certificate
curl -sS -H "Authorization: Bearer $ZCP_TOKEN" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/certificates/$CERT_ID/attachments"
```

### Gérer les certificats avec une session JWT

```bash
# Request a managed ACME certificate
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"name":"example-ca-tls","domains":["example.ca","www.example.ca"]}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/certificates/requests"

# Retry a failed managed issuance after fixing DNS validation
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/certificates/$CERT_ID/retry"

# Reimport a renewed PEM bundle in place
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"certificatePem":"...","privateKeyPem":"..."}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/certificates/$CERT_ID/reimport"
```

## Points de terminaison clés

Consultez les 12 opérations et leurs schémas dans
[l'explorateur d'API interactif (Certificats)](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/certificates).

- `GET /v1/accounts/{accountId}/certificates` (portée PAT `certificates` prise en charge)
- `GET /v1/accounts/{accountId}/certificates/configuration` (portée PAT `certificates` prise en
  charge)
- `GET /v1/accounts/{accountId}/certificates/{certificateId}` (portée PAT `certificates` prise en
  charge)
- `GET /v1/accounts/{accountId}/certificates/{certificateId}/attachments` (portée PAT `certificates`
  prise en charge)
- `POST /v1/accounts/{accountId}/certificates/requests`
- `POST /v1/accounts/{accountId}/certificates/imports`
- `POST /v1/accounts/{accountId}/certificates/{certificateId}/reimport`
- `POST /v1/accounts/{accountId}/certificates/{certificateId}/retry`
- `PATCH /v1/accounts/{accountId}/certificates/{certificateId}`
- `DELETE /v1/accounts/{accountId}/certificates/{certificateId}`
- `POST /v1/accounts/{accountId}/certificates/{certificateId}/attachments`
- `DELETE /v1/accounts/{accountId}/certificates/{certificateId}/attachments/{attachmentId}`

## Dépannage

- **`401 unauthorized`** : jeton ou session manquant, expiré ou révoqué. Vérifiez l'en-tête
  `Authorization: Bearer`.
- **`403 token_not_permitted`** : vous avez utilisé un jeton `zcp_pat_*` pour une écriture (`POST`,
  `PATCH`, `DELETE`), ou le jeton ne comporte pas la portée `certificates`.
- **`403 recent_auth_required`** : validez de nouveau votre deuxième facteur dans la console
  (fenêtre de 15 minutes, soit `900s`), puis réessayez.
- **Échec d'émission ACME** : confirmez que l'enregistrement TXT `_acme-challenge` correspond au
  jeton exact, vérifiez qu'aucun enregistrement CAA restrictif ne bloque l'émission sur
  `example.ca`, puis appelez `POST .../retry`.
- **Suppression impossible** : détachez d'abord toutes les liaisons actives et désactivez la
  protection contre la suppression via
  `PATCH /v1/accounts/{accountId}/certificates/{certificateId}`.
- **`429 Too Many Requests`** : patientez avant de relancer l'émission ou l'interrogation de l'API.

Voir aussi : [Vue d'ensemble DNS](/fr/public-cloud/dns/overview/),
[Enregistrements CAA](/fr/public-cloud/dns/records/caa/),
[Authentification de l'API](/fr/public-cloud/api/authentication/).
