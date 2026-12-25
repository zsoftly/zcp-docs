---
title: Ajouter un sous-réseau
sidebar_position: 3
---

Dans la console, un sous-réseau de VPC s'appelle un niveau.

## Ajouter un niveau

1. Ouvrez le VPC et sélectionnez l'onglet **Niveaux**.
2. Sous **Ajouter un niveau**, saisissez un **Nom**.
3. Saisissez le **CIDR du niveau**, de /16 à /29. Il doit se trouver dans le CIDR du VPC et ne
   chevaucher aucun autre niveau. La console propose un bloc libre et affiche la passerelle et le
   masque de votre valeur.
4. Choisissez un **Type de sous-réseau**. Un sous-réseau public peut recevoir des IP publiques, une
   redirection de ports et un équilibreur de charge. Un sous-réseau privé n'a qu'un accès sortant.
5. Choisissez la liste **ACL réseau (option avancée)**. La valeur par défaut est **Refuser l'entrant
   venant d'Internet (recommandé)**. Elle autorise tout le trafic sortant et le trafic entre les
   niveaux du VPC. Elle refuse les nouvelles connexions venant d'Internet par la NAT statique ou la
   redirection de ports jusqu'à ce que vous ajoutiez une règle d'autorisation. Une règle de
   répartition de charge ouvre son port à Internet, quelle que soit la liste. **Autoriser tout le
   trafic, entrant et sortant** rend accessibles depuis Internet tous les ports ouverts par une
   règle d'adresse IP publique. **Bloquer tout le trafic, entrant et sortant** interrompt la
   circulation dans les deux sens.
6. Cliquez sur **Ajouter le niveau**.

![Le formulaire Ajouter un niveau affiche les champs Nom, CIDR du niveau, Type de sous-réseau et ACL réseau (option avancée).](../../../../../../assets/networking/new-console/fr/14-vpc-add-tier.webp)

Le niveau apparaît dans le tableau avec son CIDR, sa passerelle, son état, sa liste ACL et son type
de sous-réseau.

![Le tableau Niveaux liste un niveau avec son CIDR IPv4, sa passerelle, son état, sa liste ACL et son type de sous-réseau.](../../../../../../assets/networking/new-console/fr/14b-vpc-tiers.webp)

## Supprimer un niveau

Retirez d'abord ses instances. Dans le tableau des niveaux, cliquez sur **Supprimer**, puis
confirmez.

Voir aussi : [ACL réseau](/fr/public-cloud/networking/vpc/network-acls),
[Créer un VPC](/fr/public-cloud/networking/vpc/create-vpc)
