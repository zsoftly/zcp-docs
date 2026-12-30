---
title: Créer un VPC
sidebar_position: 1
---

Consultez la
[disponibilité par région](/fr/public-cloud/getting-started/regional-service-availability/) avant de
choisir une région.

Un cloud privé virtuel (VPC) regroupe plusieurs sous-réseaux, appelés niveaux, derrière une
passerelle réseau. Il offre des ACL réseau sur chaque niveau, des adresses IP publiques et des
options de réseau privé.

## Créer un VPC

1. Choisissez la région dans le sélecteur de région de l'en-tête. Un VPC et ses ressources résident
   dans une seule région.
2. Ouvrez **Réseau**, puis **Réseaux**, puis **VPC**.
3. Cliquez sur **Créer un VPC**.
4. Saisissez un **Nom** d'au plus 255 caractères. La **Description** est facultative.
5. Saisissez le **CIDR IPv4**. Utilisez un bloc privé de /8 à /28 qui commence à sa première
   adresse, par exemple `10.0.0.0/16`.
6. Choisissez le **Type de VPC**. Ce type détermine les services fournis par la passerelle du VPC.
   Le formulaire affiche une note sous le champ si le type sélectionné prend en charge la double
   pile.
7. Le **Domaine DNS** est facultatif. C'est le suffixe DNS que reçoivent les instances du VPC.
8. Cliquez sur **Vérifier le VPC**, puis sur **Créer ce VPC**.

![La page Créer un VPC affiche les champs Nom, Description, CIDR IPv4, Type de VPC, Domaine DNS et Région.](../../../../../../assets/networking/new-console/fr/12-vpc-create.webp)

La console ouvre le nouveau VPC quand il est prêt. Si vous avez atteint votre quota de VPC, le
formulaire l'indique. Supprimez un VPC ou demandez une limite plus élevée.

:::note

Un nouveau VPC n'a aucun niveau et ne peut pas encore héberger d'instance. Ajoutez ensuite un
niveau.

:::

## Ouvrir et gérer un VPC

La page du VPC affiche **État**, **CIDR IPv4**, **Région**, **Type de VPC**, **Domaine DNS** et
**ID**. Ses onglets sont **Niveaux**, **ACL réseau**, **IP publiques**, **Passerelles privées**,
**VPN site à site** et **Instances**. Les passerelles privées ne sont pas encore offertes.

![La page du VPC affiche ses renseignements et les boutons Renommer, Redémarrer et Supprimer le VPC.](../../../../../../assets/networking/new-console/fr/13-vpc-overview.webp)

- **Renommer** : modifiez le nom et la description, puis cliquez sur **Enregistrer le nom**.
- **Redémarrer** : applique de nouveau la configuration. Le trafic qui passe par la passerelle
  s'arrête brièvement. Cliquez sur **Redémarrer ce VPC**.
- **Supprimer le VPC** : supprimez d'abord tous les niveaux. La suppression d'un VPC libère ses IP
  publiques et retire ses listes ACL. Cette action est irréversible.

Voir aussi : [Ajouter un niveau](/fr/public-cloud/networking/vpc/add-subnet),
[ACL réseau](/fr/public-cloud/networking/vpc/network-acls),
[VPN de site à site](/fr/public-cloud/networking/vpc/site-vpn)
