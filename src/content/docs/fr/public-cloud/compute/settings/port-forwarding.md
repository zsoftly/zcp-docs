---
title: Redirection de ports
sidebar_position: 8
---

La redirection de ports envoie le trafic d'un port d'une IP publique vers un port d'une instance.
Par exemple, redirigez le port public 8080 vers le port 80 pour un serveur Web.

1. Allez à **Réseau → Accès public → Adresses IP publiques** et ouvrez l'adresse IP publique.
2. Sélectionnez l'onglet **Redirection de ports**.
3. Sous **Ajouter une redirection de port**, indiquez le **Protocole**, le **Port public**, le
   **Port privé** et l'**Instance**.
4. Cliquez sur **Ajouter la redirection de port**.

Sur un réseau isolé, ajoutez aussi une
[règle de pare-feu](/fr/public-cloud/compute/settings/firewall) pour le port public. Dans un VPC,
autorisez le trafic dans la
[liste de contrôle d'accès réseau](/fr/public-cloud/networking/vpc/network-acls).

**Réseau → Accès public → Redirection de ports** liste les règles de toutes les IP publiques.
