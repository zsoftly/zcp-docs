---
title: Clés SSH
sidebar_position: 10
---

## Gérer les paires de clés

Allez à **Sécurité → Clés d'accès → Paires de clés SSH**. La page **Clés SSH** liste chaque paire de
clés avec son empreinte et les instances de la région courante qui l'utilisent.

### Créer une paire de clés

1. Sous **Créer une paire de clés**, entrez le **Nom de la paire de clés**.
2. Cliquez sur **Créer la paire de clés**.
3. Cliquez sur **Télécharger la clé privée**, ou copiez-la, puis cliquez sur **J’ai enregistré la
   clé**.

:::caution

La clé privée est affichée une seule fois. Elle n'est pas conservée et ne peut pas être affichée de
nouveau.

:::

### Importer une clé publique

1. Sous **Importer une clé publique**, entrez le **Nom de la paire de clés**.
2. Collez une clé publique OpenSSH sur une seule ligne dans **Clé publique**.
3. Cliquez sur **Importer la paire de clés**.

### Supprimer une paire de clés

Cliquez sur **Supprimer la paire de clés**, puis sur **Confirmer la suppression**. Les instances qui
utilisent déjà la clé gardent leur copie de la clé publique. Les nouvelles instances ne pourront
plus l'utiliser.

## Utiliser une clé au lancement

À la page **Lancer une instance**, choisissez la paire de clés sous **Clé SSH**. Consultez
[Créer une instance](/fr/public-cloud/compute/create-instance).

## Réinitialiser la clé SSH d'une instance

1. Arrêtez l'instance.
2. Ouvrez-la et sélectionnez l'onglet **Paramètres**.
3. Sous **Réinitialiser la clé SSH**, choisissez la **Paire de clés SSH**.
4. Cliquez sur **Vérifier la réinitialisation de la clé SSH**, puis sur **Réinitialiser la clé
   SSH**.
5. Démarrez l'instance. Elle reçoit la clé à son prochain démarrage.

Le panneau indique aussi la clé actuellement sur l'instance.

Voir aussi : [Se connecter avec SSH](/fr/public-cloud/compute/connect-ssh)
