---
title: Référence API
sidebar_position: 3
---

L’API de ZSoftly Cloud est une API JSON sur HTTPS. Attribuez à `ZCP_API` l’adresse de l’API
(`https://cloud.zsoftly.ca/api`), sans barre oblique finale. Toutes les routes commencent par
`$ZCP_API/v1`.

## Spécification

ZSoftly ne publie pas de fichier OpenAPI pour cette API. Les routes qu’un jeton peut lire sont
décrites sur cette page et dans les pages qui y sont liées.

La spécification décrit les routes qu’utilise la console, avec leurs paramètres et leurs réponses.
Un jeton d’API personnel lit seulement les routes listées dans la section « Ce qu’un jeton peut
faire » de la page [Authentification](/fr/public-cloud/api/authentication/).

## Organisation des routes

- `/v1/accounts` liste les comptes dont vous êtes membre.
- `/v1/accounts/{id}/...` regroupe tout ce qui appartient à un compte. `{id}` est un identifiant de
  compte tiré de `GET /v1/accounts`.
- `/v1/me/...` regroupe vos propres paramètres, comme vos jetons d’API.
- `/v1/public/...` regroupe des paramètres publics qui ne demandent aucune authentification.

| Domaine                    | Routes sous `/v1/accounts/{id}`                                              | Avec un jeton |
| -------------------------- | ---------------------------------------------------------------------------- | ------------- |
| Compte                     | `/activation`                                                                | Lecture       |
| Équipe                     | `/members`, `/invitations`                                                   | Lecture       |
| Facturation et utilisation | `/billing/status`, `/billing/invoices`, `/billing/payment-methods`, `/usage` | Lecture       |
| Domaines                   | `/domains`                                                                   | Lecture       |
| DNS et DNS inverse         | `/dns`, `/reverse-dns`                                                       | Lecture       |
| Certificats                | `/certificates`                                                              | Lecture       |
| Ressources et commandes    | `/resources`, `/orders`, `/instances`                                        | Aucun accès   |
| Conteneurs                 | `/registry`, `/container-apps`, `/container-jobs`                            | Aucun accès   |
| Secrets                    | `/secrets`                                                                   | Aucun accès   |
| Bases de données gérées    | `/databases`                                                                 | Aucun accès   |
| Crédits de facturation     | `/billing/coupons`                                                           | Aucun accès   |

**Lecture** signifie des requêtes `GET` seulement. **Aucun accès** signifie que les routes refusent
un jeton avec `403` et le code `token_not_permitted`. Les routes sous `/v1/me`, y compris vos jetons
d’API, refusent aussi un jeton. Pour faire des modifications, connectez-vous à la console.

## Versions

La version figure dans le chemin : `/v1`. De nouveaux champs peuvent apparaître dans les réponses de
`/v1`. Ignorez les champs que vous ne connaissez pas.

## Pagination

Les listes qui peuvent être longues renvoient une page à la fois. La spécification précise le mode
de pagination de chaque route :

- L’utilisation accepte `limit` et `cursor`. Passez le `nextCursor` d’une réponse dans le paramètre
  `cursor` de la requête suivante. `nextCursor` vaut `null` à la dernière page.
- Les listes de ressources renvoient au plus 25 éléments par page. Suivez `nextPage`, même quand une
  page est vide.

## Erreurs

Les erreurs prennent l’une de trois formes. Lisez `code` quand il y en a un : il est stable, et le
message peut changer.

- `{"error": "<message>", "code": "<code>"}`. Certaines réponses n’ont pas de `code`.
- `{"error": {"code": "<code>", "message": "<message>", "fields": ["<champ>"]}}`. Lorsque le service
  les précise, `fields` indique les parties refusées de la requête.
- Sur les routes des domaines seulement : `{"error": {"message": "<message>"}}`. Certaines réponses
  ajoutent un `code` dans `error`.

| État  | Signification                                                                                |
| ----- | -------------------------------------------------------------------------------------------- |
| `400` | Un paramètre n’est pas valide.                                                               |
| `401` | Le jeton est absent, erroné, expiré ou révoqué.                                              |
| `403` | `token_not_permitted` : la route n’accepte pas de jeton, ou la requête est une modification. |
| `404` | Le compte ou la ressource n’existe pas, ou votre rôle ne permet pas la lecture.              |
| `502` | Un fournisseur derrière le service n’a pas répondu. Réessayez plus tard.                     |
| `503` | Le service ne peut pas répondre pour le moment. Réessayez plus tard, en allongeant le délai. |

## Documentation de la console

La console offre ses propres guides pour chaque service, avec les requêtes et les réponses des
routes qu’un jeton peut lire. Connectez-vous à `https://cloud.zsoftly.ca` et ouvrez
**Documentation**. Commencez par **Pour les agents, commencez ici**.

Voir aussi : [Authentification](/fr/public-cloud/api/authentication/),
[Démarrage rapide de l’API](/fr/public-cloud/api/quickstart/)
