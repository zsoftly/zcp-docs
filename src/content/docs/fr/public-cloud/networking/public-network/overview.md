---
title: Vue d'ensemble du réseau
sidebar_position: 2
---

Ouvrez **Réseau**, puis **Réseaux**, puis **Réseaux isolés**. Cliquez sur le nom d'un réseau pour
l'ouvrir.

## Onglets du réseau

- **Aperçu** : les renseignements du réseau, l'adressage et les actions **Gérer le réseau**.
- **Instances** : les instances du réseau, avec leurs adresses IP privées et leurs noms internes.
- **Règles de sortie** : les règles du trafic sortant. Voir
  [Règles de sortie](/fr/public-cloud/networking/public-network/egress-rules).
- **Pare-feu IPv6** : pas encore offert.
- **IP publiques** : les adresses publiques associées au réseau. Le réseau reçoit son IP publique
  par défaut au démarrage de sa première instance.

## Détails du réseau

L'onglet **Aperçu** affiche **État**, **Type**, **CIDR IPv4**, **Passerelle**, **Masque de réseau**,
**Région**, **Type de réseau**, **Domaine DNS**, **Trafic sortant par défaut**, **Redémarrage
requis**, **Créé** et **ID**. Le panneau **Adressage** ajoute les serveurs DNS, le format des noms
internes et les renseignements IPv6.

![L’onglet Aperçu d’un réseau isolé affiche les renseignements du réseau, le panneau Adressage et les actions sous Gérer le réseau.](../../../../../../assets/networking/new-console/fr/01-network-overview.webp)

## Gérer le réseau

- **Renommer** : modifiez le nom et la description, puis cliquez sur **Enregistrer le nom**.
- **Redémarrer le réseau** : applique de nouveau la configuration du réseau. Le trafic qui passe par
  la passerelle peut s'arrêter brièvement. Cochez **Nettoyer : remplacer la passerelle réseau par
  une nouvelle** seulement si la passerelle fonctionne mal. Cliquez sur **Redémarrer ce réseau**.
- **Supprimer le réseau** : retirez d'abord toutes les instances du réseau. Cliquez sur **Supprimer
  le réseau**, puis sur **Confirmer la suppression du réseau**. Le réseau et ses règles sont
  supprimés.

Voir aussi : [Créer un réseau isolé](/fr/public-cloud/networking/public-network/create),
[IP publiques](/fr/public-cloud/networking/public-network/public-ips)
