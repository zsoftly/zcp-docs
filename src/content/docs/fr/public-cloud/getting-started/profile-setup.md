---
sidebar_position: 3
title: Configuration du profil
description:
  Gérez votre profil utilisateur ZCP V2, vos préférences, vos jetons d'API personnels, vos
  notifications, les limites du compte et les journaux d'activité sur console.zcp.zsoftly.ca.
---

Dans ZCP V2 (`https://console.zcp.zsoftly.ca`), vos réglages personnels se trouvent sous **Mon
profil**, tandis que les ressources, la facturation, l'équipe, les limites et les journaux d'audit
relèvent de **Compte** et **IAM** pour le compte personnel ou d'organisation sélectionné.

:::tip

Pour inviter des membres dans une organisation, gérer des rôles et politiques IAM, imposer SSO ou
configurer la sécurité du compte, consultez [Vue d'ensemble IAM](/fr/public-cloud/iam/overview/) et
[Sécurité du compte](/fr/public-cloud/iam/security/).

:::

## Gérer Mon profil

Connectez-vous à `https://console.zcp.zsoftly.ca` et ouvrez **Mon profil** dans le menu de compte :

- **Profil et préférences** : choisissez la langue d'affichage (français canadien ou anglais), le
  thème (clair ou sombre), le fuseau horaire et vos préférences (`/v1/me/*`).
- **Authentification multifacteur (MFA)** : gérez votre deuxième facteur auprès du fournisseur
  d'identité (`https://id.zcp.zsoftly.ca`). Les actions sensibles dans ZCP V2 exigent une
  vérification MFA de moins de 15 minutes (`900s`).
- **Paramètres de notification** : réglez vos alertes intégrées et par courriel sous **Mon profil**
  -> **Notifications** (`/v1/me/notification-settings`).
- **Jetons d'API personnels (`zcp_pat_*`)** : créez et révoquez vos jetons en lecture seule liés à
  un compte sous **Mon profil** -> **Jetons API**.

## Jetons d'API personnels et sessions console JWT

ZCP V2 applique une séparation stricte entre les sessions navigateur et les jetons personnels :

| Identifiant                         | Où le gérer                                        | Portée                                                                                                                                      |
| ----------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Session console JWT (OIDC)          | Connexion interactive sur `console.zcp.zsoftly.ca` | Lecture et écriture complètes selon votre rôle RBAC, avec validation MFA `900s` pour les actions sensibles                                  |
| Jeton d'API personnel (`zcp_pat_*`) | **Mon profil** -> **Jetons API**                   | Lecture seule (`GET`) sur un seul compte et 6 portées (`account`, `billing`, `team`, `domains`, `dns`, `certificates`), durée max 365 jours |

Consultez [Authentification de l'API](/fr/public-cloud/api/authentication/) pour la création et la
révocation étape par étape.

## Limites du compte et demandes de hausse

Les nouveaux comptes démarrent avec des limites de base pour prévenir les abus tout en couvrant les
premiers déploiements :

- **4** vCPU
- **8 Go** de mémoire
- **2** instances
- **2** adresses IP publiques

Ces limites restent en place jusqu'au premier paiement réussi (facture réglée ou crédit prépayé
couvrant l'utilisation prévue). Une hausse de quota est sans frais; seules les ressources utilisées
sont facturées aux tarifs habituels.

Pour consulter vos limites ou demander une augmentation :

1. Sélectionnez le compte cible dans `https://console.zcp.zsoftly.ca`.
2. Ouvrez **Compte** -> **Limites et demandes** (ou utilisez
   `POST /v1/accounts/{accountId}/requests`).
3. Choisissez **Hausse de quota**, indiquez la région (`YOW1` ou `YUL1`), la limite souhaitée et le
   besoin, puis soumettez.

Vous pouvez aussi ouvrir un [billet de soutien](/fr/public-cloud/support/) dans la console ou écrire
à [support@zsoftly.ca](mailto:support@zsoftly.ca) avec votre identifiant de compte.

## Journaux d'activité et pistes d'audit

Ouvrez **Compte** -> **Activité** pour consulter les journaux d'audit fusionnés d'infrastructure et
Core v2 et exporter les événements filtrés en CSV ou JSON. Consultez
[Activité du compte, notifications et limites](/fr/public-cloud/account/activity-and-limits/).

## Renseignements de facturation

Les propriétaires et administrateurs de facturation gèrent l'adresse de facturation, les taxes, les
modes de paiement, le portefeuille prépayé et les factures sous **Facturation**. Consultez
[Vue d'ensemble de la facturation](/fr/public-cloud/billing/) et
[Gestion des coûts](/fr/public-cloud/billing/cost-management/).
