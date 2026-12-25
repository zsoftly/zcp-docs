---
title: Adresses IP publiques
sidebar_position: 3
---

Les adresses IP publiques permettent aux ressources d'un réseau de communiquer avec Internet. Toutes
les IP publiques incluent une atténuation DDoS au niveau réseau, qui absorbe les attaques
volumétriques avant qu'elles n'atteignent vos charges de travail.

Ouvrez **Réseau**, puis **Accès public**, puis **IP publiques**. La liste présente chaque adresse,
son réseau, son type, son état et son DNS inverse. L'**IP publique par défaut** d'un réseau
appartient à ce réseau. Les autres adresses sont de type **Supplémentaire**.

![L’onglet IP publiques liste une IP publique par défaut avec son réseau, son état et son DNS inverse.](../../../../../../assets/networking/new-console/fr/03-public-ips.webp)

## Obtenir une IP publique

L'obtention d'une adresse peut être facturée.

1. Dans le panneau **Obtenir une IP publique**, choisissez un **Réseau**. Seuls les réseaux isolés
   sont proposés. Pour un VPC, consultez les
   [IP publiques d'un VPC](/fr/public-cloud/networking/vpc/public-ips).
2. Cliquez sur **Vérifier l’obtention**.
3. Cliquez sur **Confirmer l’obtention**.

![Le panneau Obtenir une IP publique affiche la liste Réseau et le bouton Vérifier l’obtention.](../../../../../../assets/networking/new-console/fr/03b-acquire-public-ip.webp)

Cliquez sur une adresse pour l'ouvrir. Ses onglets sont **Aperçu**, **Pare-feu**, **Redirection de
ports**, **Répartition de charge**, **VPN** et **NAT statique**.

## Ajouter une règle de pare-feu

Les règles de pare-feu autorisent le trafic entrant vers une IP publique d'un réseau isolé. Les
adresses d'un VPC utilisent plutôt les [ACL réseau](/fr/public-cloud/networking/vpc/network-acls).

1. Ouvrez l'adresse et sélectionnez **Pare-feu**.
2. Choisissez le **Protocole** : tcp, udp ou icmp.
3. Pour tcp ou udp, saisissez le **Port de début** et, pour une plage, le **Port de fin**.
4. Saisissez le **CIDR source**. La valeur par défaut, `0.0.0.0/0`, autorise toute source.
5. Cliquez sur **Ajouter la règle de pare-feu**.

![Le panneau Règles de pare-feu d’une IP publique affiche une liste vide avec les colonnes Protocole, Ports, Source et État.](../../../../../../assets/networking/new-console/fr/06-public-ip-firewall.webp)

Pour retirer une règle, cliquez sur **Supprimer la règle**, puis sur **Confirmer la suppression**.
Le trafic s'arrête immédiatement.

## Rediriger un port

La redirection de ports envoie un port public de l'adresse vers une instance.

1. Ouvrez l'adresse et sélectionnez **Redirection de ports**.
2. Sous **Ajouter une redirection de port**, choisissez l'**Instance** et le **Protocole** (tcp ou
   udp).
3. Saisissez le **Port public** et le **Port privé**.
4. Laissez **Ouvrir aussi le pare-feu pour ce port** cochée pour autoriser le trafic. Décochez-la
   pour gérer vous-même la règle de pare-feu.
5. Cliquez sur **Ajouter la redirection de port**.

![L’onglet Redirection de port affiche la liste des redirections au-dessus des formulaires Ajouter une règle de pare-feu et Ajouter une redirection de port.](../../../../../../assets/networking/new-console/fr/05-public-ip-port-forwarding.webp)

Pour la retirer, cliquez sur **Supprimer la règle**, puis sur **Confirmer la suppression**. L'onglet
**Redirection de port** de la page **Accès public** présente toutes les redirections de votre
compte.

## Activer la NAT statique

La NAT statique envoie tout le trafic d'une adresse publique vers une seule instance. Les règles de
pare-feu de l'adresse déterminent toujours les ports ouverts. La NAT statique n'est pas offerte sur
une IP publique par défaut. Supprimez d'abord les redirections de ports et les règles de répartition
de charge de l'adresse.

1. Ouvrez l'adresse et sélectionnez **NAT statique**.
2. Choisissez l'**Instance**.
3. Choisissez l'**IP invitée**, ou conservez l'adresse principale.
4. Cliquez sur **Vérifier la NAT statique**, puis sur **Activer la NAT statique**.

Pour la désactiver, cliquez sur **Désactiver la NAT statique**, puis sur **Confirmer la
désactivation**. Les règles de pare-feu de l'adresse sont aussi retirées. L'instance garde son
adresse privée.

## Définir le DNS inverse

Ajoutez d'abord un enregistrement A qui fait pointer le nom vers l'adresse. Ensuite, dans la colonne
**DNS inverse** de la liste des adresses, cliquez sur **Modifier**, saisissez le nom et cliquez sur
**Enregistrer**. **Rétablir le nom générique** remet le nom générique. Certaines plages d'adresses
n'offrent pas cette fonction.

## Libérer une IP publique

1. Ouvrez l'adresse. Dans **Aperçu**, cliquez sur **Libérer l'IP**.
2. Lisez la liste des règles retirées avec l'adresse.
3. Cliquez sur **Confirmer la libération**.

Les règles de pare-feu, de redirection de ports et de répartition de charge sont retirées avec
l'adresse. Les instances jointes par elle perdent cette adresse publique. Une IP publique par défaut
ne peut pas être libérée. Elle disparaît avec le réseau lorsque vous le supprimez.

Voir aussi : [Vue d'ensemble du réseau](/fr/public-cloud/networking/public-network/overview),
[Équilibreur de charge](/fr/public-cloud/load-balancer)
