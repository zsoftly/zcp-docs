---
title: Règles de sortie
sidebar_position: 4
---

Les règles de sortie contrôlent le trafic sortant d'un réseau isolé. Les niveaux d'un VPC utilisent
plutôt les [ACL réseau](/fr/public-cloud/networking/vpc/network-acls).

## Vérifier la valeur par défaut

Ouvrez l'onglet **Aperçu** du réseau et consultez **Trafic sortant par défaut**.

- **Bloqué tant qu’il n’y a pas de règle de sortie** : les instances joignent seulement les
  destinations que vos règles autorisent.
- **Autorisé** : le trafic sortant est ouvert. La console ne propose pas d'ajouter de règles à ce
  réseau.

![L’onglet Règles de sortie d’un réseau où le trafic sortant est ouvert par défaut affiche une liste de règles vide.](../../../../../../assets/networking/new-console/fr/02-egress-rules.webp)

Quand vous créez un réseau qui bloque le trafic sortant, **Autoriser tout le trafic sortant** est
cochée et ajoute une règle pour tous les protocoles. Si vous la décochez, les instances ne peuvent
joindre ni les dépôts de paquets, ni les registres, ni d'autres hôtes Internet tant que vous
n'ajoutez pas de règles.

## Ajouter une règle de sortie

1. Ouvrez **Réseau**, puis **Sécurité réseau**, puis **Règles de sortie**. Choisissez un **Réseau**.
   Vous pouvez aussi ouvrir le réseau et sélectionner son onglet **Règles de sortie**.
2. Sous **Ajouter une règle de sortie**, cliquez sur un préréglage (**HTTPS (tcp 443)**, **HTTP
   (tcp 80)** ou **DNS (udp 53)**), ou choisissez le **Protocole** : tcp, udp ou icmp.
3. Pour tcp ou udp, saisissez le **Port de début** et, pour une plage, le **Port de fin**.
4. Saisissez le **CIDR de destination**. La valeur par défaut, `0.0.0.0/0`, désigne toute
   destination IPv4.
5. Cliquez sur **Ajouter la règle de sortie**.

La règle s'applique à toutes les instances du CIDR du réseau. Vous ne saisissez aucune source.

## Supprimer une règle de sortie

Cliquez sur **Supprimer la règle**, puis sur **Confirmer la suppression**. Le formulaire d'ajout ne
propose pas d'option pour tous les protocoles. Si vous supprimez la règle qui autorise tout le
trafic sortant, ajoutez des règles tcp, udp et icmp distinctes.

:::caution

Des règles tcp, udp et icmp distinctes ne remplacent pas la règle qui autorise tout le trafic
sortant. Si vous la supprimez, le réseau bloque les autres protocoles IP, comme ESP et GRE, utilisés
par certains clients VPN.

:::

:::caution

La nouvelle console n'offre pas encore la gestion des règles de sortie par la CLI ou Terraform.

:::

Le port TCP 25 sortant reste bloqué. Voir
[Port SMTP 25](/fr/public-cloud/networking/public-network/smtp-port-25).
