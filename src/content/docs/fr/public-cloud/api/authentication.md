---
title: Authentification
sidebar_position: 1
description:
  Comprenez les hôtes canoniques ZCP V2, les routes publiques, les jetons d'API personnels
  (zcp_pat_*), les sessions OIDC interactives, la fenêtre MFA (900s), les formats d'erreur, la
  pagination et les limites de débit.
---

L'API ZSoftly Cloud (`https://api.zcp.zsoftly.ca`) sépare les routes publiques sans
authentification, les jetons d'API personnels en lecture seule (`zcp_pat_*`), les sessions
interactives OIDC de la console et les vérifications MFA récentes.

## Hôtes canoniques et alias hérités

| Service                | Hôte canonique V2                | Alias hérité conservé | Remarques                                                  |
| ---------------------- | -------------------------------- | --------------------- | ---------------------------------------------------------- |
| API REST client        | `https://api.zcp.zsoftly.ca`     | Aucun (utiliser V2)   | Toutes les routes client sont sous `/v1/*`                 |
| Console Web            | `https://console.zcp.zsoftly.ca` | `cloud.zsoftly.ca`    | Connexion interactive et opérations d'écriture             |
| Fournisseur d'identité | `https://id.zcp.zsoftly.ca`      | `id.zsoftly.ca`       | Authentification OIDC et validation du deuxième facteur    |
| Documentation et MCP   | `https://docs.zcp.zsoftly.ca`    | Aucun                 | Documentation publique et MCP Docs en lecture seule `/mcp` |

## Modes d'authentification

| Mode                         | Identifiant                                             | Accès autorisé                                                                                                                    |
| ---------------------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **Routes publiques**         | Aucun                                                   | Lectures sans authentification sous `/v1/public/*` (disponibilité, métadonnées)                                                   |
| **Jetons d'API personnels**  | `Authorization: Bearer zcp_pat_...`                     | Requêtes `GET` en lecture seule sur 41 routes dans 6 portées (durée max 365 jours)                                                |
| **Session OIDC interactive** | Jeton de session JWT (`id.zcp.zsoftly.ca`)              | Lecture et écriture dans la console selon votre rôle RBAC dans le compte                                                          |
| **Validation MFA récente**   | Deuxième facteur validé depuis moins de `900s` (15 min) | Exigée pour les actions sensibles (jetons API, DNSSEC, suppression de zone, IAM, transferts, révélation de secrets, clés natives) |

Les jetons du personnel (`zcp_sat_*`) sont des identifiants opérateurs protégés par VPN et isolés
des flux clients publics. Consultez
[Architecture de sécurité et d'authentification](/fr/architecture/security-and-auth/).

## Routes publiques

Les routes sous `/v1/public/*` n'exigent aucun identifiant :

```bash
curl -sS "https://api.zcp.zsoftly.ca/v1/openapi.json"
```

## Jetons d'API personnels (`zcp_pat_*`)

Créez vos jetons personnels dans la console sous **Mon profil** -> **Jetons d'API**. Chaque jeton
est strictement en lecture seule, lié à un seul compte et valide au plus **365 jours**.

### Avant de commencer

- Un compte ZCP dont vous êtes propriétaire ou membre. Le jeton lit uniquement le compte choisi à sa
  création.
- Une vérification par deuxième facteur datant de moins de 15 minutes (`900s`).

### Créer un jeton

Un utilisateur connecté crée le jeton dans la console. Un jeton ne peut pas créer un autre jeton.

1. Connectez-vous sur `https://console.zcp.zsoftly.ca`.
2. Ouvrez **Mon profil** -> **Jetons d'API**.
3. Sous **Créer un jeton**, saisissez un **Nom du jeton** unique et choisissez un **Compte**.
4. Sélectionnez uniquement les portées nécessaires (`account`, `billing`, `team`, `domains`, `dns`,
   `certificates`).
5. Choisissez une expiration jusqu'à **365 jours** et cliquez sur **Créer le jeton**. Confirmez le
   deuxième facteur si la console le demande (`900s`).
6. Copiez et enregistrez le jeton dans votre coffre de secrets. Il n'est affiché qu'une fois.

Le jeton commence par `zcp_pat_`, suivi d'un identifiant de 32 caractères (sans danger pour les
journaux) et du secret :

```text
zcp_pat_0f3a6c2e9b8d4f1a7c5e3b2d1f0a9e8c_<43 caractères>
```

### Envoyer le jeton

Définissez `ZCP_API` à `https://api.zcp.zsoftly.ca` sans barre oblique finale et passez le jeton
dans l'en-tête `Authorization` :

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
curl -sS -H "Authorization: Bearer $ZCP_TOKEN" "$ZCP_API/v1/accounts"
```

### Les 6 portées PAT exactes (41 routes `GET`)

Un jeton `zcp_pat_*` envoie uniquement des requêtes `GET` vers les 41 routes approuvées réparties
dans ces 6 portées (`{id}` est un identifiant issu de `GET /v1/accounts`) :

| Portée         | Libellé console            | Routes `GET` en lecture seule couvertes                                                                                                          |
| -------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `account`      | Compte et activation       | `/v1/accounts`, `/v1/accounts/{id}/activation`                                                                                                   |
| `billing`      | Facturation et utilisation | `/v1/accounts/{id}/billing/status`, `/v1/accounts/{id}/billing/invoices`, `/v1/accounts/{id}/billing/payment-methods`, `/v1/accounts/{id}/usage` |
| `team`         | Membres et invitations     | `/v1/accounts/{id}/members`, `/v1/accounts/{id}/invitations`                                                                                     |
| `domains`      | Domaines                   | `/v1/accounts/{id}/domains` et sous-routes de lecture                                                                                            |
| `dns`          | DNS et DNS inverse         | `/v1/accounts/{id}/dns`, `/v1/accounts/{id}/reverse-dns` et sous-routes de lecture                                                               |
| `certificates` | Certificats                | `/v1/accounts/{id}/certificates` et sous-routes de lecture (métadonnées et liaisons seulement, jamais les clés privées)                          |

Chaque route vérifie aussi votre rôle RBAC dans le compte. La lecture de la facturation et de
l'utilisation exige le rôle `owner` ou `billing_admin`. Si votre rôle interdit la lecture, l'API
renvoie `404`.

### Ce qu'un jeton PAT ne peut pas faire

Un jeton `zcp_pat_*` ne peut rien créer, modifier ni supprimer. Toute méthode autre que `GET` et
toute route hors des 6 portées ci-dessus (Calcul, Réseautage, Stockage, Bases de données gérées,
Kubernetes, Conteneurs, Registre, KMS, Secrets, Magasin de paramètres, Étiquettes, Audit, Cost
Explorer, Budgets, Commandes, Demandes, Soutien, Portail éditeur, Accès natif et `/v1/me/*`)
renvoient `403` avec le code `token_not_permitted`.

## Sessions interactives et MFA récente (`900s`)

Les écritures et les services hors PAT exigent une session OIDC JWT émise par
`https://id.zcp.zsoftly.ca` pour `https://console.zcp.zsoftly.ca`.

Les opérations sensibles imposent une fenêtre MFA récente de **900 secondes (15 minutes)**. Au-delà
de `900s`, l'API renvoie HTTP `403` avec le code `recent_auth_required` et la console vous invite à
valider votre deuxième facteur.

## Formats des réponses d'erreur

Vérifiez d'abord le code d'état HTTP, puis analysez le corps JSON. Les routes Core v2 renvoient soit
un objet structuré **`CodedApiError`** (avec un champ `code` stable), soit un objet plat :

```json
// CodedApiError (utilisez `code` par programme; le message peut évoluer)
{
  "error": "Token is not permitted for this route",
  "code": "token_not_permitted"
}
```

```json
// Format d'erreur plat
{
  "error": "unauthorized"
}
```

Codes courants :

- `400` : paramètre de requête ou charge utile JSON invalide.
- `401` (`{"error": "unauthorized"}`) : identifiant absent, erroné, expiré ou révoqué.
- `403` (`code: "token_not_permitted"`) : route ou méthode HTTP interdite pour un jeton `zcp_pat_*`.
- `403` (`code: "recent_auth_required"`) : validation MFA datant de plus de `900s`.
- `404` : compte ou ressource introuvable, ou accès interdit par votre rôle.
- `429` : limite de débit atteinte (voir ci-dessous).
- `502` / `503` : dépendance temporairement indisponible; réessayez avec délai progressif.

## Modèles de pagination

Les listes utilisent l'un de ces trois mécanismes selon le sous-système (vérifiez chaque route dans
[l'explorateur d'API interactif](https://api.zcp.zsoftly.ca/v1/docs?lang=fr)) :

- **Pagination par curseur (`cursor` / `limit`)** : utilisée pour les flux volumineux comme
  `/usage`. Transmettez `nextCursor` dans `cursor` jusqu'à obtenir `null`.
- **Pagination par page (`page` / `pageSize`)** : utilisée pour les tableaux et catalogues. Suivez
  `nextPage` ou incrémentez `page`.
- **Pagination par jeton chronologique (`after`)** : utilisée pour les flux d'audit et journaux de
  conteneurs. Passez le jeton de suite dans `after`.

## Limites de débit (`429`)

Les limites de débit s'appliquent **par sous-système** (vérifications d'authentification, exports
d'utilisation et d'audit, requêtes DNS/domaines et écritures) et renvoient HTTP
`429 Too Many Requests` en cas de dépassement.

- **Blocage après échecs PAT** : après **20 vérifications de jeton échouées en moins d'une minute**,
  votre adresse IP source est bloquée pendant une minute. Corrigez le jeton avant de réessayer.
- **Gestion des `429`** : respectez l'en-tête `Retry-After` et appliquez un délai exponentiel avec
  gigue.

## Révoquer ou remplacer un jeton

- **Révoquer** : ouvrez **Mon profil** -> **Jetons d'API**, cliquez sur **Révoquer le jeton** et
  confirmez. L'effet est immédiat et irréversible.
- **Remplacer** : créez un nouveau jeton sous un autre nom, mettez votre coffre à jour, vérifiez le
  trafic, puis révoquez l'ancien jeton.
- **Départ ou désactivation du propriétaire** : les jetons cessent de fonctionner automatiquement.

Voir aussi : [Démarrage rapide de l'API](/fr/public-cloud/api/quickstart/),
[Référence de l'API](/fr/public-cloud/api/reference/),
[SDK et serveurs MCP](/fr/public-cloud/api/sdks-and-mcp/).
