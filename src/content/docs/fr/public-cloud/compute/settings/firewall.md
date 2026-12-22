---
title: Pare-feu
sidebar_position: 7
---

## Règles de pare-feu

Les règles de pare-feu se définissent sur le réseau ou le VPC, et non sur l'instance.

**Réseau isolé**

1. Allez à **Réseau → Accès public → Adresses IP publiques** et ouvrez l'adresse IP publique.
2. Sélectionnez l'onglet **Pare-feu**.
3. Sous **Ajouter une règle de pare-feu**, indiquez le **Protocole**, le **Port de début**, le
   **Port de fin** et le **CIDR source**.
4. Cliquez sur **Ajouter la règle de pare-feu**.

Vous pouvez aussi partir de l'instance : à l'onglet **Réseau**, ouvrez le réseau dans la colonne
**Réseau**.

**Niveau de VPC**

Utilisez une [liste de contrôle d'accès réseau](/fr/public-cloud/networking/vpc/network-acls), sous
**Réseau → Sécurité réseau → Listes de contrôle d'accès réseau**.

Par exemple, autorisez seulement les ports TCP 22, 80 et 443. N'utilisez `0.0.0.0/0` comme source
que pour les ports qui doivent être joignables de partout. Pour SSH, entrez votre propre plage
d'adresses.

Voir aussi : [Réseaux](/fr/public-cloud/compute/settings/networks),
[Redirection de ports](/fr/public-cloud/compute/settings/port-forwarding)
