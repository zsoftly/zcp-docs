---
title: Réseautage
description:
  Connectez les charges de travail ZCP avec des réseaux isolés, des VPC, des adresses IP publiques
  et un accès VPN.
---

Consultez la
[disponibilité par région](/fr/public-cloud/getting-started/regional-service-availability/) des
réseaux, VPC, adresses IP, pare-feu, répartiteurs de charge et VPN avant un déploiement. Comparez
les forfaits réseau offerts dans la console pour la région sélectionnée.

Le réseautage connecte vos charges de travail ZCP à Internet, entre elles et à des réseaux externes.
Utilisez un réseau isolé pour un seul réseau avec un accès Internet sortant. Utilisez un VPC
lorsqu'une charge de travail a besoin de plusieurs sous-réseaux, de listes d'accès ou d'un VPN de
site à site.

Ces services font partie de la famille de réseau Canal 47, avec ZSoftly Virtual Private Cloud (VPC),
ZSoftly Load Balancer et ZSoftly VPN. Voir
[Noms de produits](/fr/public-cloud/getting-started/product-names).

Dans la console, ouvrez la section **Réseau** du menu. Elle contient **Réseaux**, **Accès public**,
**Sécurité réseau**, **Équilibreurs de charge** et **VPN**. Le sélecteur de région de l'en-tête
définit la région des nouveaux réseaux et VPC.

## Choisir un modèle réseau

- **Réseau isolé** : un sous-réseau privé derrière une passerelle réseau, avec accès Internet
  sortant, DHCP, DNS et pare-feu. Les instances peuvent avoir des adresses IP publiques.
- **VPC** : plusieurs sous-réseaux (niveaux) derrière une passerelle, avec des ACL réseau, des
  adresses IP publiques et un accès VPN.

Commencez par [Créer un réseau isolé](/fr/public-cloud/networking/public-network/create) ou
[Créer un VPC](/fr/public-cloud/networking/vpc/create-vpc), selon la charge de travail.

## Planifier l'accès

Avant le déploiement, déterminez quelles ressources ont besoin d'un accès public, lesquelles doivent
rester privées et comment les utilisateurs ou les systèmes externes vont se connecter. Configurez
ensuite les adresses, les règles et l'accès VPN dans la console.

## Étapes suivantes

- [Vue d'ensemble du réseau](/fr/public-cloud/networking/public-network/overview)
- [IP publiques, pare-feu, redirection de ports et NAT statique](/fr/public-cloud/networking/public-network/public-ips)
- [Ajouter un niveau à un VPC](/fr/public-cloud/networking/vpc/add-subnet)
- [Configurer un équilibreur de charge](/fr/public-cloud/load-balancer)
- [Configurer un VPN de site à site](/fr/public-cloud/networking/vpc/site-vpn)
