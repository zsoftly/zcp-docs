---
title: Adresses IP publiques
sidebar_position: 5
---

Les adresses IP publiques permettent aux ressources d'un VPC de communiquer avec Internet.

## Obtenir une IP publique

L'obtention d'une adresse peut être facturée.

1. Ouvrez le VPC et sélectionnez l'onglet **IP publiques**.
2. Sous **Obtenir une IP publique**, cliquez sur **Obtenir une IP**.
3. Cliquez sur **Confirmer l'obtention**.

Le tableau présente chaque adresse, son état, son type et son niveau. L'IP publique par défaut
appartient au VPC et est libérée avec lui. Pour libérer une autre adresse, cliquez sur **Libérer**,
vérifiez les règles retirées avec elle, puis confirmez.

![Le tableau Adresses IP publiques d’un VPC affiche l’IP publique par défaut au-dessus du bouton Obtenir une IP.](../../../../../../assets/networking/new-console/fr/15-vpc-public-ips.webp)

## Rediriger un port ou utiliser la NAT statique

Ouvrez **Réseau**, puis **Accès public**, puis **IP publiques**, et cliquez sur l'adresse du VPC.

- **Redirection de ports** : choisissez un **Niveau du VPC** public, l'**Instance**, le
  **Protocole**, le **Port public** et le **Port privé**. Cliquez sur **Ajouter la redirection de
  port**. Un niveau privé n'a qu'un accès sortant.
- **NAT statique** : choisissez le **Niveau de VPC**, l'**Instance** et l'**IP invitée**. Cliquez
  sur **Vérifier la NAT statique**, puis sur **Activer la NAT statique**. Une IP publique par défaut
  n'offre pas la NAT statique. Supprimez d'abord les règles de redirection de ports et de
  répartition de charge de l'adresse. Si la liste ACL du niveau autorise tout le trafic entrant, la
  console vous avertit, car tous les ports de l'instance seraient joignables.

Les adresses d'un VPC n'ont pas de règles de pare-feu.
L'[ACL réseau](/fr/public-cloud/networking/vpc/network-acls) du niveau doit autoriser le port privé.

Voir aussi : [Créer un VPC](/fr/public-cloud/networking/vpc/create-vpc),
[Adresses IP publiques](/fr/public-cloud/networking/public-network/public-ips)
