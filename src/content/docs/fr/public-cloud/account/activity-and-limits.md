---
title: Activité du compte, notifications et limites
description:
  Consultez les journaux d'activité et d'audit fusionnés, exportez en CSV ou JSON, gérez vos
  notifications, suivez les opérations asynchrones et demandez des hausses de quota sur ZCP.
---

ZCP regroupe au même endroit les journaux d'audit du compte, le suivi des opérations asynchrones
interservices, les préférences de notification intégrées et les demandes d'augmentation de quota ou
de changement de forfait.

## Capacités

- **Journaux d'activité et d'audit fusionnés** : examinez ensemble les actions d'infrastructure et
  les événements de l'API Core v2, filtrez par acteur ou période et exportez les journaux filtrés en
  CSV ou JSON.
- **Notifications intégrées** : consultez les alertes du compte, marquez une notification ou toutes
  les notifications comme lues et réglez vos préférences par utilisateur.
- **Opérations asynchrones** : consultez les opérations en cours sur le calcul, le réseau, les bases
  de données et les conteneurs depuis une seule route de compte.
- **Limites et demandes de quota** : soumettez des demandes de hausse de quota, d'annulation ou de
  changement de forfait de soutien et suivez leur traitement.

## Prérequis et authentification

| Méthode                             | Opérations prises en charge                                                          | Remarques                                                                                                                          |
| ----------------------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Jeton de session console JWT (OIDC) | Toutes les routes Audit, Notifications (`/v1/me/*`), Opérations et Demandes de quota | Exige une session active sur `console.zcp.zsoftly.ca` et un rôle RBAC approprié dans le compte.                                    |
| Jeton d'API personnel (`zcp_pat_*`) | Non pris en charge pour Audit, Notifications, Opérations ou Demandes                 | Renvoie `403 token_not_permitted`. Les PAT couvrent uniquement `GET /v1/accounts` et `/activation` pour les métadonnées de compte. |
| Vérification MFA récente (`900s`)   | Requise pour les demandes sensibles d'annulation ou de transfert                     | Renvoie `403 recent_auth_required` si le dernier deuxième facteur date de plus de 15 minutes.                                      |
| CLI / Terraform                     | Pas encore pris en charge                                                            | Les outils CLI et Terraform v1 hérités ne couvrent pas Audit, Opérations ni Demandes Core v2.                                      |

## Consulter l'activité, les opérations et les demandes de quota

### Dans la console

1. Connectez-vous à `https://console.zcp.zsoftly.ca` et sélectionnez votre compte.
2. Ouvrez **Compte** -> **Activité** pour filtrer les événements d'audit fusionnés, puis
   sélectionnez **Exporter en CSV** ou **Exporter en JSON** pour vos archives de conformité.
3. Cliquez sur l'icône de cloche dans l'en-tête pour consulter vos notifications et régler vos
   **Paramètres de notification** sous **Mon profil**.
4. Ouvrez **Compte** -> **Limites et demandes** pour voir vos quotas et soumettre une demande de
   hausse de quota ou de changement de forfait.

### Avec l'API Core v2

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# List merged cloud and Core activity events
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/activity"

# Export filtered audit events as CSV
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/audit-events/export?format=csv" \
  -o example-ca-audit.csv

# Check in-progress async operations across services
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/operations"

# List your notifications and mark all as read
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/me/notifications"
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/me/notifications/read-all"

# Submit a quota increase request
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"type":"quota","subject":"Increase public IP limit in YOW1","details":"Need 8 public IPs for example.ca staging and prd workloads."}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/requests"
```

## Points de terminaison clés

Explorez chaque schéma et paramètre dans l'explorateur d'API interactif :
[Audit](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/audit),
[Notifications](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/notifications),
[Operations](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/operations) et
[Requests](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/requests).

- **Audit** : `GET /v1/accounts/{accountId}/activity`, `GET .../audit-events`,
  `GET .../audit-events/export`
- **Notifications** : `GET /v1/me/notifications`, `POST .../read-all`,
  `POST .../{notificationId}/read`, `GET/PUT /v1/me/notification-settings`
- **Opérations** : `GET /v1/accounts/{accountId}/operations`
- **Demandes** : `GET/POST /v1/accounts/{accountId}/requests`, `GET .../requests/{requestId}`

## Dépannage

- **`401 unauthorized`** : votre jeton de session OIDC est manquant ou expiré. Reconnectez-vous sur
  `https://console.zcp.zsoftly.ca`.
- **`403 token_not_permitted`** : vous avez utilisé un jeton `zcp_pat_*` sur une route d'audit, de
  notifications, d'opérations ou de demandes. Utilisez une session console JWT.
- **`403 recent_auth_required`** : les demandes sensibles exigent une validation MFA récente (15
  minutes, `900s`). Revalidez votre deuxième facteur et réessayez.
- **Export d'audit vide ou tronqué** : réduisez la plage de dates (`from` et `to`) et filtrez par
  type d'événement avant d'exporter un grand volume.
- **`429 Too Many Requests`** : interrogez `/operations` à intervalle raisonnable (5 à 15 secondes)
  avec délai progressif plutôt qu'en boucle serrée.

Voir aussi : [Journaux d'activité de calcul](/fr/public-cloud/compute/activity-logs/),
[Billets de soutien](/fr/public-cloud/support/),
[Vue d'ensemble IAM](/fr/public-cloud/iam/overview/).
