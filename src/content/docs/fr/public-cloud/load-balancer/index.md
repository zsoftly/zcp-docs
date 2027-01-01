---
title: Équilibreur de charge
---

Consultez la
[disponibilité par région](/fr/public-cloud/getting-started/regional-service-availability/) et les
services pris en charge par le réseau sélectionné avant d’ajouter un répartiteur de charge. Gérez-le
dans la région du réseau.

Un équilibreur de charge réseau répartit le trafic reçu sur un port public entre plusieurs
instances. Vous le créez sur une adresse IP publique d'un réseau isolé ou d'un VPC.

Ouvrez **Réseau**, puis **Équilibreurs de charge**, puis **Équilibreurs de charge réseau** pour voir
les équilibreurs de charge de la région sélectionnée. **Créer sur une IP publique** ouvre la liste
des adresses.

:::caution

La nouvelle console n'offre pas encore les vérifications de santé, les équilibreurs de charge
internes ni la modification de l'algorithme d'un équilibreur existant.

:::

## Créer un équilibreur de charge

1. Ouvrez **Réseau**, puis **Accès public**, puis **IP publiques**. Cliquez sur l'adresse. Pour un
   VPC, vous pouvez aussi ouvrir le VPC et sélectionner l'onglet **IP publiques**. Pour obtenir une
   autre adresse, voir
   [Obtenir une IP publique](/fr/public-cloud/networking/public-network/public-ips#obtenir-une-ip-publique).
2. Sélectionnez l'onglet **Répartition de charge**. Une adresse avec la NAT statique ne peut pas
   recevoir de règles de répartition de charge.
3. Sous **Ajouter une règle de répartition de charge**, saisissez un **Nom**.
4. Choisissez l'**Algorithme** : **Tourniquet**, **Moins de connexions** ou **Adresse source**.
5. Choisissez le **Protocole** : tcp ou udp. Les règles HTTPS/TLS ne sont pas encore offertes.
6. Saisissez le **Port public** et le **Port privé**.
7. Sur un réseau isolé, laissez la case **Ouvrir aussi le pare-feu pour ce port** cochée pour
   autoriser le trafic d'Internet. Dans un VPC, choisissez le **Niveau** dont les instances
   reçoivent le trafic. Ce doit être un niveau public, car un niveau privé n'a qu'un accès sortant.
   L'[ACL réseau](/fr/public-cloud/networking/vpc/network-acls) du niveau ne limite pas qui joint un
   équilibreur de charge : la règle ouvre son port public à Internet.
8. Cliquez sur **Vérifier la règle d'équilibrage**, puis sur **Créer cette règle**.

![L’onglet Répartition de charge affiche le formulaire Ajouter une règle de répartition de charge, avec l’algorithme, le protocole et les ports.](../../../../../assets/load-balancer/new-console/fr/04-public-ip-load-balancing.webp)

## Ajouter des instances

1. Dans le tableau des règles, cliquez sur **Gérer les instances**.
2. Sous **Ajouter une instance**, choisissez une instance du même réseau.
3. Cliquez sur **Vérifier l'instance**, puis sur **Ajouter cette instance**.

Pour en retirer une, cliquez sur **Retirer l'instance**, puis sur **Confirmer le retrait**.
L'instance elle-même n'est pas modifiée.

## Persistance de session

Sous la liste des instances, choisissez une **Méthode** et un **Nom**, puis cliquez sur **Activer la
persistance**.

- **Par témoin (cookie)** : pour le trafic Web en HTTP.
- **Par source (adresse IP du client)** : pour tout protocole.

Pour la retirer, cliquez sur **Désactiver la persistance**, puis sur **Confirmer la désactivation**.
Certains comptes n'offrent pas la persistance.

## Supprimer un équilibreur de charge

Cliquez sur **Supprimer la règle**, puis sur **Confirmer la suppression**.

:::caution

Les équilibreurs de charge Core v2 ne prennent pas encore en charge `zcp-cli` ni Terraform.
Gérez-les dans la console ou inspectez les relations réseau avec l'API Networking Core v2.

:::

## Flux API

Inspectez les relations entre IP publiques, règles d'équilibrage et instances via
[l'API Networking Core v2](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/networking) avec une
session console JWT (les jetons `zcp_pat_*` ne couvrent pas le réseautage).

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# Read network resource map (public IPs, load balancer rules, and instances)
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/networks/$NETWORK_ID/map"
```

## Dépannage

- **Impossible d'ajouter une règle sur une IP publique** : vérifiez que l'adresse n'utilise pas déjà
  le NAT statique et que le port public n'entre pas en conflit avec une redirection de ports.
- **Le trafic n'atteint pas les instances** : vérifiez que les instances appartiennent au même
  réseau isolé ou niveau public VPC, écoutent sur le port privé défini et autorisent ce port dans
  leur pare-feu système.
- **Besoin de terminaison TLS** : l'équilibreur réseau transfère TCP/UDP; terminez TLS sur votre
  mandataire d'application ou associez des [certificats](/fr/public-cloud/security/certificates/)
  sur les services pris en charge.

Voir aussi : [Créer un réseau isolé](/fr/public-cloud/networking/public-network/create),
[IP publiques](/fr/public-cloud/networking/public-network/public-ips),
[Explorateur d'API interactif : Networking](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/networking)
