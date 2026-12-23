---
title: Introduction
sidebar_position: 1
description:
  Ce qu'est ZSoftly Cloud Platform (ZCP), ce qu'offre la nouvelle console et par où commencer.
---

**ZCP** (ZSoftly Cloud Platform) est un nuage public canadien. Vous créez et gérez des machines
virtuelles, des réseaux, du stockage, des grappes Kubernetes et le DNS à partir d'une seule console,
à l'adresse [cloud.zsoftly.ca](https://cloud.zsoftly.ca).

Ces pages décrivent la nouvelle console, que les clients pourront utiliser à compter du 26 décembre.
Vous trouverez la documentation de l'ancien portail sous **V1 Legacy CMP**. Pour transférer un
compte existant, lisez [Passer à la nouvelle console](/fr/public-cloud/getting-started/new-console).

:::note

Dans cette documentation :

- **ZCP** : ZSoftly Cloud Platform, le nuage public et sa console.
- **ZPCP** : ZSoftly Private Cloud Platform, le produit de nuage privé dédié.

:::

## Ce que vous pouvez faire dans la console

- **Calcul** : créez, démarrez, arrêtez, redimensionnez et détruisez des instances (machines
  virtuelles), et ouvrez leur console.
- **Réseau** : créez des réseaux isolés, obtenez des adresses IP publiques et ouvrez des ports avec
  des règles de pare-feu et de redirection de ports. Un VPN d'accès à distance est offert sur les
  réseaux dont l'offre l'inclut.
- **Stockage par blocs** : créez des volumes, attachez-les à des instances et prenez des
  instantanés.
- **Stockage d'objets** : créez des compartiments compatibles S3 et gérez leurs objets.
- **Sauvegardes** : protégez vos instances, sauvegardez selon un calendrier et restaurez.
- **Kubernetes** : créez des grappes et connectez-vous-y avec `kubectl`.
- **DNS et domaines** : hébergez des zones DNS, et recherchez, enregistrez et transférez des noms de
  domaine.
- **Clés SSH et images** : créez ou importez des paires de clés SSH, et enregistrez vos propres
  modèles et ISO.
- **Compte** : consultez vos limites, l'activité de votre compte, la facturation, l'utilisation et
  votre équipe.

## Méthodes d'accès

| Méthode   | Ce qui est offert                                                                                                                                                                                                                                                          |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Console   | La console Web, à l'adresse [cloud.zsoftly.ca](https://cloud.zsoftly.ca).                                                                                                                                                                                                  |
| API       | Un jeton d'API personnel lit vos comptes, la facturation, l'utilisation, l'équipe, les domaines, le DNS et les certificats. Un jeton ne peut pas encore créer ni modifier de ressources. Demandez l'adresse de l'API au [soutien](/fr/troubleshooting#joindre-le-soutien). |
| CLI       | Pas encore offerte dans la nouvelle console. L'outil `zcp` fonctionne seulement avec l'ancien portail.                                                                                                                                                                     |
| Terraform | Pas encore offert dans la nouvelle console. Le fournisseur Terraform de ZSoftly fonctionne seulement avec l'ancien portail.                                                                                                                                                |

## Commencer

1. [Passer à la nouvelle console](/fr/public-cloud/getting-started/new-console) : dates et première
   connexion pour les clients existants.
2. [Créer votre compte](/fr/public-cloud/getting-started/account-signup) : inscrivez-vous et
   vérifiez votre courriel.
3. [Configurer votre profil](/fr/public-cloud/getting-started/profile-setup) : votre nom, votre
   langue, vos méthodes de connexion et les limites du compte.
4. [Régions](/fr/public-cloud/getting-started/regions) : choisissez où vos ressources s'exécutent.
5. [Démarrage rapide](/fr/public-cloud/getting-started/quickstart) : créez votre première instance,
   connectez-vous avec SSH et attachez un volume.
