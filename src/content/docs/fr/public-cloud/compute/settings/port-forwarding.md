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
choisissez le **Niveau du VPC** avant l'instance, puis autorisez le port privé dans la liste ACL du
niveau. Si le port public 8080 est redirigé vers le port 80, autorisez TCP 80. Consultez les étapes
du niveau de VPC dans [Pare-feu](/fr/public-cloud/compute/settings/firewall).

**Réseau → Accès public → Redirection de ports** liste les règles de toutes les IP publiques.
