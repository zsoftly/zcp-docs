---
title: SDK et serveurs MCP
description:
  Utilisez le SDK TypeScript expérimental ZCP Core v2, le serveur MCP d'API client en lecture seule
  et le serveur MCP public de documentation ZCP.
---

ZCP propose trois intégrations pour développeurs et assistants IA générées directement à partir du
contrat OpenAPI 3.1 client publié (`https://api.zcp.zsoftly.ca/v1/openapi.json`) et de la
documentation publique :

1. **SDK TypeScript expérimental** (377 opérations réparties en 34 groupes de services)
2. **MCP d'API client en lecture seule** (41 outils `GET` couvrant les 6 portées de jeton personnel)
3. **MCP public de documentation en lecture seule** (`https://docs.zcp.zsoftly.ca/mcp`, 5 outils,
   aucun identifiant requis)

## SDK TypeScript expérimental (Cloudflare Forge 0.5.1)

Le SDK TypeScript est généré depuis le contrat OpenAPI 3.1 client avec **Cloudflare Forge 0.5.1** et
couvre l'ensemble des **377 opérations client réparties en 34 groupes de services**.

:::note

Le SDK TypeScript est actuellement **expérimental**. Il est livré sous forme d'artefact de version
ZCP Core et n'est **pas encore publié sur le registre npm public**.

:::

### Exigences et utilisation

- Configurez `baseUrl` (`https://api.zcp.zsoftly.ca`) et `token` (un jeton `zcp_pat_*` pour les 41
  opérations en lecture seule autorisées, ou une session console JWT pour les opérations
  interactives et d'écriture).
- Installez le paquet à partir de l'archive d'artefact de version ZCP Core plutôt que par
  `npm install` sur le registre public.

```ts
import { createClient } from '@zsoftly/zcp-sdk';

const client = createClient({
  baseUrl: 'https://api.zcp.zsoftly.ca',
  token: process.env.ZCP_TOKEN!,
});

const accounts = await client.accounts.listAccounts();
console.log(accounts);
```

## MCP d'API client en lecture seule

Le serveur MCP d'API client expose **41 outils strictement en lecture seule (`GET`)** alignés un à
un sur les 6 portées de jeton d'API personnel (`zcp_pat_*`) :

| Portée PAT     | Ce que le MCP d'API client permet de lire                                                     |
| -------------- | --------------------------------------------------------------------------------------------- |
| `account`      | Liste des comptes (`/v1/accounts`) et état d'activation du compte                             |
| `billing`      | Statut de facturation, factures, modes de paiement et relevés d'utilisation paginés           |
| `team`         | Membres de l'organisation et invitations ouvertes                                             |
| `domains`      | Domaines enregistrés, contacts, serveurs de noms, verrous et métadonnées                      |
| `dns`          | Zones DNS publiques et privées, ensembles d'enregistrements, état DNSSEC et DNS inversé (PTR) |
| `certificates` | Métadonnées des certificats TLS gérés et importés et liaisons (jamais les clés privées)       |

### Limites explicites

- **Lecture seule uniquement** : aucune mutation (`POST`, `PUT`, `PATCH`, `DELETE`) n'est exposée.
  Tout appel en écriture renvoie `403 token_not_permitted`.
- **Services non pris en charge par les PAT et le MCP d'API client** : calcul (instances),
  réseautage, stockage bloc et objet, bases de données gérées, Kubernetes, conteneurs, registre de
  conteneurs, KMS, gestionnaire de secrets, magasin de paramètres, étiquettes, audit, notifications,
  opérations, Cost Explorer, budgets, économies, commandes, demandes, billets de soutien, portail
  éditeur et accès natif ne sont **pas** accessibles avec `zcp_pat_*` ni par le MCP d'API client.
  Utilisez la console ou une session OIDC interactive pour ces services.
- Gérez vos jetons dans la console sous **Mon profil** -> **Jetons API**, ou consultez les routes
  dans
  [l'explorateur d'API interactif (API Tokens)](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/api-tokens).

## MCP public de documentation en lecture seule

Connectez tout client IA ou éditeur compatible MCP au serveur public de documentation à l'adresse
**`https://docs.zcp.zsoftly.ca/mcp`** (Streamable HTTP, JSON-RPC 2.0,
`protocolVersion: "2025-03-26"`).

- **Authentification** : aucune. Tout en-tête `Authorization` est ignoré.
- **Périmètre de confidentialité** : fonctionne uniquement sur la documentation publique et le
  contrat OpenAPI 3.1 client public. N'envoyez jamais de jetons, secrets ou identifiants de compte à
  ce serveur.

### Outils MCP de documentation disponibles (5)

| Outil                   | Rôle                                                                           |
| ----------------------- | ------------------------------------------------------------------------------ |
| `search_docs`           | Rechercher dans la documentation ZCP en anglais ou en français (V2 par défaut) |
| `get_doc_page`          | Récupérer le Markdown complet et les métadonnées d'une page par chemin         |
| `list_doc_sections`     | Lister les sections et pages disponibles pour une langue et une version        |
| `search_api_operations` | Rechercher dans les opérations OpenAPI 3.1 client par requête, service ou auth |
| `get_api_operation`     | Lire les paramètres, réponses, mode d'auth et exemple curl d'un `operationId`  |

### Test rapide avec curl

```bash
# Read MCP discovery metadata
curl -sS "https://docs.zcp.zsoftly.ca/mcp"

# Call search_docs over JSON-RPC 2.0
curl -sS -X POST "https://docs.zcp.zsoftly.ca/mcp" \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search_docs","arguments":{"query":"certificates","lang":"fr","limit":3}}}'
```

## Dépannage

- **`npm ERR! 404` à l'installation de `@zsoftly/zcp-sdk`** : le SDK TypeScript expérimental n'est
  pas encore publié sur npm public. Installez-le depuis l'archive d'artefact de version ZCP Core.
- **`401 unauthorized`** : jeton `zcp_pat_*` manquant, expiré ou révoqué. Vérifiez votre variable
  d'environnement et l'état du jeton sous **Mon profil** -> **Jetons API**.
- **`403 token_not_permitted` dans le SDK ou le MCP d'API client** : vous avez appelé une route
  d'écriture ou un service hors des 6 portées PAT (`account`, `billing`, `team`, `domains`, `dns`,
  `certificates`). Utilisez une session console JWT ou effectuez l'action dans
  `https://console.zcp.zsoftly.ca`.
- **`403 recent_auth_required`** : créer ou gérer des jetons API exige une validation MFA récente
  (15 minutes, `900s`).
- **`429 Too Many Requests`** : appliquez un délai progressif. En cas d'échec d'authentification, 20
  vérifications PAT échouées en une minute bloquent temporairement votre adresse IP source.

Voir aussi : [Authentification de l'API](/fr/public-cloud/api/authentication/),
[Référence de l'API](/fr/public-cloud/api/reference/),
[Architecture de sécurité et d'authentification](/fr/architecture/security-and-auth/).
