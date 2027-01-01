---
title: Portail des éditeurs Marketplace
description:
  Inscrivez-vous comme éditeur sur la Marketplace ZCP, préparez et modifiez des fiches
  d'applications, soumettez-les à la révision et retirez une soumission depuis la console ou l'API
  Core v2.
---

Le portail des éditeurs de la Marketplace ZCP permet aux fournisseurs de logiciels et partenaires de
publier des applications déployables en un clic sur la
[Marketplace ZCP](/fr/public-cloud/marketplace/). Les éditeurs enregistrent un profil lié à leur
compte, créent des brouillons dans les catégories approuvées et soumettent leurs fiches à la
révision de l'équipe ZSoftly avant publication.

## Déroulement

1. **Inscrire un profil d'éditeur** lié à votre compte ZCP.
2. **Choisir une catégorie Marketplace** parmi la liste publiée.
3. **Créer et modifier un brouillon de fiche** avec description, métadonnées de version, modèle de
   déploiement et coordonnées de soutien (`support@example.ca`).
4. **Soumettre pour révision**. ZSoftly vérifie la sécurité, la qualité de l'image et la
   documentation avant publication.
5. **Retirer si des modifications s'imposent** pendant la révision, ajuster le brouillon et
   soumettre de nouveau.

## Prérequis et authentification

| Méthode                             | Opérations prises en charge                                                                              | Remarques                                                                                     |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Jeton de session console JWT (OIDC) | Les 8 opérations du portail éditeur (inscription, catégories, éditeurs, brouillons, soumission, retrait) | Exige une session active sur `console.zcp.zsoftly.ca` et les droits d'éditeur/propriétaire.   |
| Jeton d'API personnel (`zcp_pat_*`) | Non pris en charge                                                                                       | Toutes les routes `/v1/publisher/*` renvoient `403 token_not_permitted`.                      |
| Vérification MFA récente (`900s`)   | Requise pour l'inscription d'éditeur et la soumission lorsque demandée                                   | Renvoie `403 recent_auth_required` si le dernier deuxième facteur date de plus de 15 minutes. |
| CLI / Terraform                     | Pas encore pris en charge                                                                                | Les outils CLI et Terraform v1 hérités ne couvrent pas le portail des éditeurs.               |

## S'inscrire et soumettre une fiche

### Dans la console

1. Connectez-vous à `https://console.zcp.zsoftly.ca` et sélectionnez le compte d'organisation
   propriétaire de vos fiches.
2. Ouvrez **Marketplace** -> **Portail des éditeurs** et sélectionnez **Devenir éditeur**.
3. Une fois approuvé, sélectionnez **Créer un brouillon de fiche**, choisissez une catégorie,
   remplissez le résumé, les détails de déploiement et l'URL de soutien (`https://docs.example.ca`),
   puis enregistrez.
4. Sélectionnez **Soumettre pour révision** lorsque le brouillon est validé. Si vous devez modifier
   la fiche en cours d'examen, cliquez sur **Retirer de la révision**, modifiez le brouillon et
   soumettez-le de nouveau.

### Avec l'API Core v2

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"

# List available Marketplace categories
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/publisher/categories"

# Request publisher registration for your account
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"accountId":"6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b","displayName":"Example Software Inc.","website":"https://example.ca"}' \
  "$ZCP_API/v1/publisher/publishers"

# Create a draft listing under an approved publisher
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  -H "Content-Type: application/json" \
  -d '{"name":"Example App","categorySlug":"developer-tools","summary":"One-click Example App stack for example.ca teams."}' \
  "$ZCP_API/v1/publisher/publishers/$PUBLISHER_ID/listings"

# Submit the draft listing for ZSoftly staff review
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/publisher/listings/$LISTING_ID/submit"

# Withdraw a pending listing to continue editing
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/publisher/listings/$LISTING_ID/withdraw"
```

## Points de terminaison clés

Consultez les 8 opérations et leurs schémas dans
[l'explorateur d'API interactif (Publisher)](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/publisher).

- `GET /v1/publisher/categories` : lister les catégories Marketplace disponibles
- `GET /v1/publisher/publishers` et `POST /v1/publisher/publishers` : lister ou demander
  l'inscription d'éditeur
- `GET /v1/publisher/publishers/{publisherId}/listings` et `POST` : lister ou créer des brouillons
- `PUT /v1/publisher/listings/{listingId}` : enregistrer les modifications d'un brouillon
- `POST /v1/publisher/listings/{listingId}/submit` : soumettre une fiche à la révision
- `POST /v1/publisher/listings/{listingId}/withdraw` : retirer une fiche de la révision

## Dépannage

- **`401 unauthorized`** : jeton de session OIDC manquant ou expiré. Reconnectez-vous sur
  `https://console.zcp.zsoftly.ca`.
- **`403 token_not_permitted`** : vous avez envoyé un jeton `zcp_pat_*`. Les routes d'éditeur
  exigent une session console JWT.
- **`403 recent_auth_required`** : validez de nouveau votre deuxième facteur dans la console
  (fenêtre de 15 minutes, `900s`) et réessayez.
- **Impossible de modifier une fiche soumise** : une fiche en révision est verrouillée en écriture.
  Appelez d'abord `POST /v1/publisher/listings/{listingId}/withdraw`, modifiez le brouillon et
  soumettez-le de nouveau.
- **`429 Too Many Requests`** : attendez avant de répéter les demandes d'inscription ou de
  soumission.

Voir aussi : [Vue d'ensemble Marketplace](/fr/public-cloud/marketplace/),
[Billets de soutien](/fr/public-cloud/support/).
