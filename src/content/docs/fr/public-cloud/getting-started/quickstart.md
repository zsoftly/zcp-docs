---
title: Démarrage rapide
sidebar_position: 4
description:
  Déployez votre première VM sur ZSoftly Cloud Platform (ZCP V2), connectez-vous par SSH, attachez
  un volume de stockage bloc et validez l'accès à l'API en lecture seule.
---

Déployez une machine virtuelle dans la console ZCP V2 (`https://console.zcp.zsoftly.ca`),
connectez-vous par SSH, attachez un volume de stockage bloc et testez un appel en lecture seule sur
`https://api.zcp.zsoftly.ca`.

## Prérequis

- Un compte ZCP actif ([créer un compte](/fr/public-cloud/getting-started/account-signup/)). Dans
  ZCP V2, les ressources appartiennent à un **compte personnel** ou un **compte d'organisation** (en
  remplacement des projets V1).
- Un client SSH (Terminal sur macOS/Linux, PowerShell ou Windows Terminal sur Windows).
- Une paire de clés SSH. Affichez votre fichier `.pub` existant ou générez une clé Ed25519 :

```bash
ssh-keygen -t ed25519 -C "admin@example.ca"
cat ~/.ssh/id_ed25519.pub
```

## Étape 1 : sélectionner votre compte et votre région

1. Connectez-vous sur `https://console.zcp.zsoftly.ca` (authentification via `id.zcp.zsoftly.ca`).
2. Vérifiez votre **compte** actif dans le sélecteur en haut à gauche.
3. Choisissez une **région** (`YOW1` Ottawa ou `YUL1` Montréal) dans l'en-tête. La console affiche
   une région à la fois.
4. Ajoutez votre clé publique SSH sous **Sécurité** -> **Clés d'accès** -> **Paires de clés SSH**
   afin qu'elle soit disponible au lancement de l'instance.

## Étape 2 : créer un réseau

1. Ouvrez **Réseautage** -> **Réseau public** (ou **VPC** pour des sous-réseaux privés).
2. Sélectionnez **Créer un réseau**, saisissez un nom (par exemple `web-net-yow1`), choisissez un
   forfait réseau et validez.
3. Attendez que l'état du réseau affiche **Actif**.

## Étape 3 : déployer une machine virtuelle

1. Ouvrez **Calcul** -> **Instances** et sélectionnez **Créer une instance**.
2. Configurez l'instance :
   - **Région** : identique à celle de votre réseau.
   - **Image** : choisissez un système d'exploitation (par exemple Ubuntu 24.04).
   - **Forfait** : CPU partagé pour `dev`/`stg` ou CPU dédié pour `prd`.
   - **Disque racine** : choisissez le niveau de stockage et la taille (les forfaits couvrent le
     processeur et la mémoire; le disque racine est facturé au Go).
   - **Réseau** : sélectionnez votre réseau et activez une **IPv4 publique** pour un accès SSH
     direct.
   - **Paire de clés SSH** : sélectionnez la clé ajoutée à l'étape 1.
   - **Nom et nom d'hôte** : entrez un nom clair comme `web-01`.
3. Vérifiez le sommaire tarifaire et sélectionnez **Déployer**.
4. Attendez que l'état de l'instance passe à **En cours d'exécution**. Suivez les opérations en
   cours dans [Activité du compte et limites](/fr/public-cloud/account/activity-and-limits/).

## Étape 4 : se connecter par SSH

1. Ouvrez la page **Vue d'ensemble** de l'instance et copiez son **Adresse IP publique**.
2. Dans les paramètres réseau de l'instance, ajoutez une règle de
   [pare-feu](/fr/public-cloud/compute/settings/firewall/) autorisant le port TCP `22` (limitez le
   CIDR source à votre adresse IP) ainsi qu'une règle de
   [redirection de ports](/fr/public-cloud/compute/settings/port-forwarding/) reliant le port public
   `22` au port `22` de la VM.
3. Connectez-vous depuis votre terminal :

```bash
ssh ubuntu@203.0.113.10
```

Remplacez `203.0.113.10` par l'adresse IP publique de votre instance. Consultez
[Connexion par SSH](/fr/public-cloud/compute/connect-ssh/) pour les noms d'utilisateur par défaut
des autres images.

## Étape 5 : attacher du stockage bloc (facultatif)

1. Ouvrez **Stockage** -> **Volumes** et sélectionnez **Créer un volume**.
2. Choisissez la même **région** que votre VM, sélectionnez un type de stockage et une taille,
   indiquez la VM cible, nommez le volume et confirmez.
3. Consultez [Créer un volume](/fr/public-cloud/storage/block-storage/create-volume/) et
   [Types de stockage et résilience](/fr/public-cloud/storage/block-storage/storage-types/).

## Étape 6 : valider l'accès à l'API Core v2 (facultatif)

ZCP V2 sépare les **sessions console JWT** (lecture et écriture complètes dans la console) des
**jetons d'API personnels** en lecture seule (`zcp_pat_*`, 6 portées de lecture).

1. Ouvrez **Mon profil** -> **Jetons API** dans `https://console.zcp.zsoftly.ca` et créez un jeton
   avec la portée **Compte et activation** (`account`).
2. Appelez `GET /v1/accounts` sur `https://api.zcp.zsoftly.ca` :

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
curl -sS -H "Authorization: Bearer $ZCP_TOKEN" "$ZCP_API/v1/accounts"
```

## Dépannage

- **Limites initiales atteintes** : les nouveaux comptes débutent avec des quotas par défaut (4
  vCPU, 8 Go de mémoire, 2 instances, 2 IP publiques). Consultez vos limites et demandez une hausse
  sous **Compte** -> **Limites et demandes**
  ([Activité du compte et limites](/fr/public-cloud/account/activity-and-limits/)).
- **Connexion SSH refusée ou expirée** : vérifiez que l'instance est en cours d'exécution, que le
  port TCP `22` est ouvert dans le pare-feu et que la redirection de ports pointe vers le port `22`.
- **Besoin d'aide** : ouvrez un billet directement dans la console sous **Soutien** -> **Billets**
  ([Billets de soutien](/fr/public-cloud/support/)).

## Prochaines étapes

- [Configuration du profil et limites du compte](/fr/public-cloud/getting-started/profile-setup/)
- [Authentification de l'API](/fr/public-cloud/api/authentication/)
- [Réseau VPC](/fr/public-cloud/networking/vpc/create-vpc/)
- [Stockage objet](/fr/public-cloud/storage/object-storage/create-bucket/)
- [Bases de données gérées](/fr/public-cloud/databases/)
- [Conteneurs](/fr/public-cloud/containers/)
