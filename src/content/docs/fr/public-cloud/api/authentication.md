---
title: Authentification
sidebar_position: 1
description:
  Comprenez les routes publiques, les jetons d’API personnels (zcp_pat_*), les sessions interactives
  Keycloak OIDC et les exigences MFA de l’API ZSoftly Cloud.
---

L’API ZSoftly Cloud (`https://api.zcp.zsoftly.ca`) sépare les routes publiques sans
authentification, les jetons d’API personnels en lecture seule, les sessions interactives de la
console et les vérifications MFA renforcées.

## Modes d’authentification

| Mode                         | Identifiant                                 | Accès autorisé                                                                  |
| ---------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------- |
| **Routes publiques**         | Aucun                                       | Lectures sans authentification sous `/v1/public/*` (disponibilité, métadonnées) |
| **Jetons d’API personnels**  | `Authorization: Bearer zcp_pat_...`         | Requêtes `GET` en lecture seule sur un compte et les routes clients autorisées  |
| **Session OIDC interactive** | Session Keycloak OIDC (`id.zcp.zsoftly.ca`) | Lecture et écriture dans la console selon votre rôle RBAC dans le compte        |
| **Validation MFA renforcée** | Second facteur dans les 15 dernières min    | Exigée pour les actions sensibles (jetons, DNSSEC, IAM, transferts de domaine)  |

Les jetons du personnel (`zcp_sat_*`) sont des identifiants opérateurs protégés par VPN et isolés
des flux clients publics. Consultez
[Architecture de sécurité et d’authentification](/fr/architecture/security-and-auth/) pour le modèle
complet.

## Routes publiques

Les routes sous `/v1/public/*` n’exigent aucun identifiant et peuvent être appelées directement en
HTTPS :

```bash
curl -sS "https://api.zcp.zsoftly.ca/v1/openapi.json"
```

## Jetons d’API personnels (`zcp_pat_*`)

Vous créez les jetons d’API personnels dans la console, sous **Mon profil → Jetons d’API**. Chaque
jeton est en lecture seule et couvre un seul compte.

### Avant de commencer

- Un compte ZSoftly Cloud dont vous êtes propriétaire ou membre. Un jeton lit uniquement un compte
  dont le propriétaire du jeton est membre.
- Un second facteur de connexion. Pour créer un jeton, vous devez l’avoir utilisé dans les 15
  dernières minutes.

## Créer un jeton

Une personne crée le jeton dans la console. Un jeton ne peut pas créer un autre jeton.

1. Connectez-vous à la console à l’adresse `https://console.zcp.zsoftly.ca`.
2. Ouvrez **Mon profil**, puis **Jetons d’API**.
3. Dans la section **Créer un jeton**, entrez un **Nom du jeton** et choisissez un seul **Compte**.
4. Dans la section **Sélectionnez les droits de lecture**, choisissez seulement ce que votre outil
   doit lire :
   - **Compte et activation** : la liste des comptes et l’état d’approbation du compte.
   - **Facturation et utilisation** : l’état de la facturation, les factures, les modes de paiement
     et l’utilisation.
   - **Membres et invitations** : les membres du compte et les invitations en attente.
   - **Domaines**, **DNS et DNS inverse** et **Certificats** : ces services, en lecture seule.
5. Dans le champ **Expire après**, choisissez une durée. Un jeton dure au plus 365 jours.
6. Sélectionnez **Créer le jeton**. Si la console le demande, sélectionnez **Se reconnecter**,
   connectez-vous avec votre second facteur et confirmez.
7. Dans la section **Copiez votre jeton maintenant**, sélectionnez **Copier** et enregistrez le
   jeton dans votre coffre de secrets. Il n’est affiché qu’une fois.
8. Sélectionnez **Je l’ai enregistré**.

Chaque jeton actif doit porter un nom unique dans le compte. Utilisez un jeton distinct pour chaque
outil. Un jeton ne donne jamais accès à un compte que vous rejoignez plus tard.

Un jeton ressemble à ceci. Les 32 caractères qui suivent `zcp_pat_` forment l’identifiant du jeton,
que vous pouvez montrer sans risque. Le reste est le secret.

```text
zcp_pat_0f3a6c2e9b8d4f1a7c5e3b2d1f0a9e8c_<43 caractères>
```

## Envoyer le jeton

Attribuez à `ZCP_API` l’adresse de l’API (`https://api.zcp.zsoftly.ca`), sans barre oblique finale.
Gardez le jeton dans `ZCP_TOKEN`. Toutes les routes commencent par `/v1`.

Envoyez le jeton dans l’en-tête `Authorization` :

```bash
curl -sS -H "Authorization: Bearer $ZCP_TOKEN" "$ZCP_API/v1/accounts"
```

Un jeton absent, erroné, expiré ou révoqué reçoit `401` avec `{"error": "unauthorized"}`. Après 20
échecs de vérification du jeton en moins d’une minute, votre adresse IP est bloquée jusqu’à une
minute après le premier échec. Corrigez le jeton avant de réessayer.

## Ce qu’un jeton peut faire

Avec un jeton, vous envoyez uniquement des requêtes `GET`, et seulement vers ces routes. `{id}` est
un identifiant de compte tiré de `GET /v1/accounts`.

| Droit de lecture           | Routes                                                                                                                                           |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Compte et activation       | `/v1/accounts`, `/v1/accounts/{id}/activation`                                                                                                   |
| Facturation et utilisation | `/v1/accounts/{id}/billing/status`, `/v1/accounts/{id}/billing/invoices`, `/v1/accounts/{id}/billing/payment-methods`, `/v1/accounts/{id}/usage` |
| Membres et invitations     | `/v1/accounts/{id}/members`, `/v1/accounts/{id}/invitations`                                                                                     |
| Domaines                   | `/v1/accounts/{id}/domains` et les routes sous celle-ci                                                                                          |
| DNS et DNS inverse         | `/v1/accounts/{id}/dns`, `/v1/accounts/{id}/reverse-dns` et les routes sous celles-ci                                                            |
| Certificats                | `/v1/accounts/{id}/certificates` et les routes sous celle-ci, jamais une clé privée                                                              |

Chaque route vérifie aussi votre rôle dans le compte. Pour lire la facturation et l’utilisation,
vous devez être propriétaire ou administrateur de la facturation. Pour lire les membres et les
invitations, vous devez être propriétaire d’une organisation. Si votre rôle ne permet pas la
lecture, vous recevez `404`, comme si le compte n’existait pas.

## Ce qu’un jeton ne peut pas faire

Un jeton ne peut rien créer, modifier ni supprimer. Toute requête autre que `GET`, et toute route
absente de la liste ci-dessus, reçoit `403` avec le code `token_not_permitted`. C’est aussi le cas
des routes des jetons elles-mêmes, des instances, des commandes, des conteneurs, des secrets et des
bases de données gérées. Pour faire une modification, connectez-vous à la console.

## Révoquer ou remplacer un jeton

- **Révoquer :** ouvrez **Mon profil**, puis **Jetons d’API**, sélectionnez **Révoquer le jeton** et
  confirmez. Les outils qui l’utilisent cessent de fonctionner à leur prochaine requête. La
  révocation est définitive.
- **Remplacer :** créez un nouveau jeton sous un autre nom, mettez votre outil à jour, puis révoquez
  l’ancien jeton.
- **Expiration :** le jeton cesse de fonctionner à son expiration. La page **Jetons d’API** affiche,
  pour chaque jeton, les champs **Expire** et **Dernière utilisation**.
- **Départ du propriétaire :** un jeton cesse de fonctionner peu après la désactivation de la
  connexion de son propriétaire. Quand le propriétaire quitte un compte, le jeton ne lit plus ce
  compte.

## Sessions interactives et exigences MFA

Les opérations d’écriture (création d’instances, modification d’enregistrements DNS, invitation de
membres, enregistrement de domaines ou gestion de bases de données) exigent une session interactive
Keycloak OIDC dans la console Web à `https://console.zcp.zsoftly.ca`.

Les opérations sensibles appliquent une fenêtre de validation MFA de 15 minutes. Si votre dernière
vérification par second facteur remonte à plus de 15 minutes, la console vous demande de vous
reconnecter avec votre second facteur avant d’appliquer le changement.

## Garder les jetons secrets

Toute personne qui détient un jeton peut lire ce qu’il permet jusqu’à son expiration ou sa
révocation.

- Gardez-le dans une variable d’environnement ou un coffre de secrets.
- Ne le mettez jamais dans du code source, un dépôt, les données utilisateur d’une instance, un
  journal, un billet ou un clavardage.
- S’il a peut-être été divulgué, révoquez-le immédiatement.

Les jetons et les lectures au moyen de l’API sont gratuits.

Voir aussi : [Démarrage rapide de l’API](/fr/public-cloud/api/quickstart/),
[Référence API](/fr/public-cloud/api/reference/)
