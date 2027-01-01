---
title: Dépannage
description:
  Diagnostiquer les problèmes courants des produits ZSoftly, accéder aux guides de dépannage par
  service et ouvrir des billets de soutien dans la console ou l'API Core v2.
---

Cette section couvre les problèmes connus touchant ZCP (Public Cloud), ZPCP (Private Cloud) et ZCS
(Cloud Storage), ainsi que des liens directs vers le dépannage par service et les billets de
soutien.

## Problèmes connus

- [Détachement ou suppression bloqué par une erreur d'instantané](/fr/troubleshooting/detach-blocked-by-snapshot/)

## Guides de dépannage par service

- **API et authentification** : [Authentification de l'API](/fr/public-cloud/api/authentication/),
  [Démarrage rapide de l'API](/fr/public-cloud/api/quickstart/),
  [SDK et serveurs MCP](/fr/public-cloud/api/sdks-and-mcp/),
  [Accès API de calcul natif](/fr/public-cloud/api/native-access/)
- **Calcul et conteneurs** : [Vue d'ensemble Calcul](/fr/public-cloud/compute/),
  [Conteneurs](/fr/public-cloud/containers/), [Kubernetes géré](/fr/public-cloud/kubernetes/),
  [Registre de conteneurs](/fr/public-cloud/registry/)
- **Réseautage et DNS** : [Vue d'ensemble Réseautage](/fr/public-cloud/networking/),
  [Dépannage DNS](/fr/public-cloud/dns/troubleshooting/), [Domaines](/fr/public-cloud/dns/domains/)
- **Stockage et bases de données** : [Vue d'ensemble Stockage](/fr/public-cloud/storage/),
  [Bases de données gérées](/fr/public-cloud/databases/)
- **Sécurité** : [Certificats](/fr/public-cloud/security/certificates/),
  [KMS](/fr/public-cloud/security/kms/),
  [Gestionnaire de secrets](/fr/public-cloud/security/secrets/),
  [Magasin de paramètres](/fr/public-cloud/security/parameters/)
- **Compte et facturation** :
  [Activité du compte et limites](/fr/public-cloud/account/activity-and-limits/),
  [Étiquettes de ressources](/fr/public-cloud/account/tags/),
  [Gestion des coûts](/fr/public-cloud/billing/cost-management/)

## Joindre le soutien

Les billets de soutien sont intégrés directement dans la console ZCP V2
(`https://console.zcp.zsoftly.ca`) et dans l'API Core v2
(`https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/support`).

- **Billets de soutien dans la console (recommandé)** : connectez-vous à
  `https://console.zcp.zsoftly.ca`, sélectionnez votre compte et ouvrez **Soutien** -> **Billets**
  pour créer, suivre et répondre aux billets. Consultez le
  [guide des billets de soutien](/fr/public-cloud/support/) pour les procédures console et API.
- **Demandes de quota ou de forfait** : soumettez une demande structurée sous **Compte** ->
  **Limites et demandes**
  ([Activité du compte et limites](/fr/public-cloud/account/activity-and-limits/)).
- **Courriel** : si vous ne pouvez pas vous connecter, écrivez à
  [support@zsoftly.ca](mailto:support@zsoftly.ca).
- **Formulaire de contact** : remplissez le
  [formulaire](https://zsoftly.ca/fr/contact?source=docs&topic=support) et choisissez **Aide pour un
  service existant**.

Chaque compte comprend Basic Support sans frais. Comparez les forfaits Basic, Pro et Enterprise sur
la [page des tarifs](https://zsoftly.ca/pricing#support).

Incluez les renseignements suivants dans chaque billet pour accélérer la résolution :

1. L'identifiant du compte ainsi que le nom et le type de la ressource touchée.
2. La région (`YOW1` ou `YUL1`).
3. Le code HTTP exact, le code d'erreur (par exemple `token_not_permitted` ou
   `recent_auth_required`) ou la sortie du terminal.
4. L'action tentée et l'horodatage approximatif en UTC.

## Nous joindre par courriel

Vous n'avez pas besoin de vous connecter pour nous joindre :

- **Problèmes de connexion ou soutien technique** : [support@zsoftly.ca](mailto:support@zsoftly.ca)
- **Vulnérabilité de sécurité** : [security@zsoftly.ca](mailto:security@zsoftly.ca)
- **Abus provenant d'une adresse IP de ZSoftly** : [abuse@zsoftly.ca](mailto:abuse@zsoftly.ca)
- **Questions générales** : [hello@zsoftly.ca](mailto:hello@zsoftly.ca)
