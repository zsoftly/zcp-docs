---
title: Billets de soutien
description:
  Choisissez un service de soutien ZSoftly, créez des billets, suivez les réponses et répondez
  depuis la console ZCP ou l'API Core v2.
---

ZCP intègre la gestion des billets de soutien directement dans la console et dans l'API Core v2.
Chaque billet est rattaché à votre compte afin que les ingénieurs ZSoftly puissent vérifier votre
région, votre forfait et les ressources concernées sans échanges préliminaires inutiles.

## Capacités

- **Services de soutien** : listez les services disponibles (soutien technique, facturation, gestion
  de compte) avant d'ouvrir un billet.
- **Création et suivi des billets** : soumettez un objet, un service, une priorité et une
  description détaillée, puis consultez l'état et l'historique des échanges de votre compte.
- **Réponse aux billets ouverts** : ajoutez des précisions, des journaux ou des étapes de
  reproduction directement dans le fil d'un billet existant.

## Prérequis et authentification

| Méthode                             | Opérations prises en charge                                                            | Remarques                                                                                   |
| ----------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Jeton de session console JWT (OIDC) | Les 5 opérations Soutien (lister les services, lister/créer/lire/répondre aux billets) | Exige une session active sur `console.zcp.zsoftly.ca` et l'appartenance au compte.          |
| Jeton d'API personnel (`zcp_pat_*`) | Non pris en charge                                                                     | Toutes les routes `/v1/accounts/{accountId}/support/*` renvoient `403 token_not_permitted`. |
| CLI / Terraform                     | Pas encore pris en charge                                                              | Les outils CLI et Terraform v1 hérités ne couvrent pas les billets de soutien.              |

## Ouvrir un billet de soutien et y répondre

### Dans la console

1. Connectez-vous à `https://console.zcp.zsoftly.ca` et sélectionnez le compte concerné.
2. Ouvrez **Soutien** -> **Billets** dans le menu de navigation.
3. Sélectionnez **Nouveau billet**, choisissez un **Service**, saisissez un **Objet** et un
   **Message** précis (région, identifiants de ressources, horodatages UTC et codes d'erreur
   exacts), puis envoyez.
4. Ouvrez un billet dans la liste pour lire les réponses de l'équipe ZSoftly et publier un suivi.

### Avec l'API Core v2

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# List available helpdesk departments
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/support/departments"

# Create a support ticket
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"department":"technical","subject":"TLS validation stuck for example.ca","message":"Certificate cert-1234 in YOW1 stays pending after TXT propagation."}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/support/tickets"

# List tickets for the account
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/support/tickets"

# Reply to an existing ticket
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"message":"Confirmed dig TXT _acme-challenge.example.ca returns the token from Ottawa."}' \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/support/tickets/$TICKET_NAME/messages"
```

## Points de terminaison clés

Consultez les 5 opérations et leurs schémas dans
[l'explorateur d'API interactif (Soutien)](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/support).

- `GET /v1/accounts/{accountId}/support/departments` : lister les services de soutien
- `GET /v1/accounts/{accountId}/support/tickets` : lister les billets du compte
- `POST /v1/accounts/{accountId}/support/tickets` : créer un billet de soutien
- `GET /v1/accounts/{accountId}/support/tickets/{ticketName}` : lire un billet et ses messages
- `POST /v1/accounts/{accountId}/support/tickets/{ticketName}/messages` : publier une réponse

## Dépannage

- **`401 unauthorized`** : jeton de session OIDC manquant ou expiré. Reconnectez-vous sur
  `https://console.zcp.zsoftly.ca`.
- **`403 token_not_permitted`** : vous avez envoyé un jeton `zcp_pat_*`. Les routes de soutien
  exigent une session console JWT.
- **`404 Not Found` sur un billet** : vérifiez que vous interrogez le bon `{accountId}` et le nom
  exact `{ticketName}` renvoyé par `GET .../support/tickets`.
- **Demande de quota ou d'annulation** : soumettez les demandes structurées de quota ou de forfait
  dans [Activité du compte et limites](/fr/public-cloud/account/activity-and-limits/) (`/requests`)
  pour un traitement plus rapide.
- **`429 Too Many Requests`** : attendez avant d'envoyer des billets en double ou des réponses
  rapprochées.

Voir aussi : [Dépannage](/fr/troubleshooting/),
[Activité du compte et limites](/fr/public-cloud/account/activity-and-limits/).
