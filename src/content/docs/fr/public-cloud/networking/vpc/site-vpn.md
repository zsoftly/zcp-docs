---
title: Passerelle VPN
sidebar_position: 6
---

Consultez la
[disponibilité par région](/fr/public-cloud/getting-started/regional-service-availability/) et
vérifiez que votre **Type de VPC** prend en charge le VPN site à site. Configurez le VPN dans la
région du VPC.

Un VPN de site à site relie un VPC à un autre réseau, comme votre bureau, par un tunnel IPsec
chiffré. Vous ajoutez une passerelle client pour l'autre extrémité, créez une passerelle VPN pour le
VPC, puis reliez les deux.

Ouvrez **Réseau**, puis **VPN**. Les pages **VPN site à site** et **Passerelles client** s'affichent
lorsque votre rôle dans le compte le permet.

## 1. Ajouter une passerelle client

1. Ouvrez **Passerelles client** et cliquez sur **Ajouter une passerelle client**.
2. Saisissez un **Nom** unique.
3. Saisissez l'**Adresse de la passerelle** : l'adresse IPv4 publique ou le nom d'hôte de l'autre
   extrémité.
4. Saisissez les **Réseaux distants (CIDR)**, séparés par des virgules. Ils ne doivent pas
   chevaucher le VPC.
5. Saisissez la **Clé prépartagée**. Elle n'est plus affichée après l'enregistrement.
6. Réglez les valeurs IKE et ESP selon l'autre extrémité. Le formulaire propose au départ AES 128,
   SHA-1, le groupe IKE 2 (MODP 1024), la version IKE automatique et le groupe PFS 5 (MODP 1536).
   Les durées de vie sont de 86400 secondes pour IKE et de 3600 secondes pour ESP. Utilisez des
   algorithmes et des groupes plus robustes lorsque l'autre extrémité les prend en charge.
7. Au besoin, cochez **Détection d'homologue inactif**, **Forcer l'encapsulation UDP (traversée
   NAT)** ou **Connexions séparées** (IKEv2 seulement).
8. Cliquez sur **Vérifier la passerelle client**, puis sur **Ajouter la passerelle client**.

![L’onglet Passerelles client affiche une liste vide et le bouton Ajouter une passerelle client.](../../../../../../assets/networking/new-console/fr/17-vpn-customer-gateways.webp)

## 2. Créer la passerelle VPN

Ouvrez **VPN site à site**, ou l'onglet **VPN site à site** de votre VPC. Dans le tableau des
passerelles VPN, cliquez sur **Créer une passerelle VPN** pour le VPC. Communiquez l'**IP publique**
de la passerelle à l'autre extrémité.

## 3. Ajouter la connexion

1. Sous **Ajouter une connexion VPN**, choisissez le **VPC** et la **Passerelle client**.
2. Cochez **Passive : attendre que l'autre extrémité ouvre le tunnel** seulement si l'autre
   extrémité ouvre la connexion.
3. Cliquez sur **Créer la connexion**.

![L’onglet VPN site à site affiche le tableau Passerelles VPN, le tableau Connexions VPN et le formulaire Ajouter une connexion VPN.](../../../../../../assets/networking/new-console/fr/11-site-to-site-vpn.webp)

Configurez l'autre extrémité avec les mêmes paramètres. Le tableau des connexions affiche
l'**État**.

## Réinitialiser ou supprimer

- Cliquez sur **Réinitialiser** et confirmez pour rétablir le tunnel. Le trafic s'arrête jusqu'à son
  retour.
- Cliquez sur **Supprimer** et confirmez pour retirer une connexion.
- Supprimez les connexions avant de supprimer la passerelle VPN ou la passerelle client.

Voir aussi : [Créer un VPC](/fr/public-cloud/networking/vpc/create-vpc),
[Utilisateurs VPN](/fr/public-cloud/networking/vpc/vpn-users)
