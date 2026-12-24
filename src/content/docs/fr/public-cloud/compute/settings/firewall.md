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

Vous pouvez aussi partir de l'instance : à l'onglet **Réseau**, ouvrez le réseau dans la colonne
**Réseau**.

**Niveau de VPC**

Une adresse IP publique de VPC n'a pas de règles de pare-feu. La liste ACL du niveau décide du
trafic qui entre. Pour autoriser un port :

1. Allez à **Réseau → VPC**, ouvrez le VPC et sélectionnez l'onglet **ACL réseau**.
2. Sous **Listes ACL**, cliquez sur **Afficher les règles** pour une liste de ce VPC. Les listes de
   la plateforme ne peuvent pas être modifiées. Si le VPC n'a pas sa propre liste, utilisez d'abord
   **Créer une liste ACL**. Une nouvelle liste bloque tout le trafic entrant jusqu'à ce que vous y
   ajoutiez des règles.
3. Sous **Ajouter une règle**, réglez **Trafic** sur **Entrant**, **Action** sur **Autoriser** et
   **Protocole** sur **TCP**. Entrez le port de l'instance dans **Port de début** et **Port de
   fin**. Avec la redirection de ports, entrez le port privé. Par exemple, si le port public 8080
   est redirigé vers le port 80, autorisez le port 80. Entrez les sources autorisées dans **Liste de
   CIDR**.
4. Cliquez sur **Ajouter la règle**.
5. Si le niveau utilise une autre liste, ajoutez d'abord à la liste ouverte à l'étape 2 toutes les
   règles dont le niveau a encore besoin, comme ses règles HTTP et HTTPS actuelles. Appliquer une
   liste remplace la liste actuelle du niveau. Choisissez ensuite le niveau et la liste de l'étape 2
   sous **Appliquer une liste à un niveau**, puis cliquez sur **Appliquer la liste**.

**Réseau → Sécurité réseau → Listes de contrôle d'accès réseau** affiche les listes ACL de tous vos
VPC.

Par exemple, autorisez seulement les ports TCP 22, 80 et 443. N'utilisez `0.0.0.0/0` comme source
que pour les ports qui doivent être joignables de partout. Pour SSH, entrez votre propre plage
d'adresses.

Voir aussi : [Réseaux](/fr/public-cloud/compute/settings/networks),
[Redirection de ports](/fr/public-cloud/compute/settings/port-forwarding)
