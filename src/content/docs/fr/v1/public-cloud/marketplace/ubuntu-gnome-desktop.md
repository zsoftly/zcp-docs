---
title: Ubuntu GNOME
description: Connectez-vous à distance à GNOME et ouvrez votre session Ubuntu.
slug: fr/v1/public-cloud/marketplace/ubuntu-gnome-desktop
---

Ubuntu GNOME fournit un bureau graphique sur votre machine virtuelle. La connexion à distance de
GNOME accepte une connexion RDP, puis affiche l’écran de connexion Ubuntu. Chaque étape utilise un
mot de passe distinct.

## Préparer la machine

- Choisissez au moins 2 processeurs virtuels, 2 Go de mémoire et 20 Go de stockage. Vérifiez le prix
  avant le déploiement.
- Sélectionnez une clé SSH. Limitez les accès SSH et RDP à votre réseau de confiance.
- Conservez le mot de passe du bureau reçu au déploiement dans un gestionnaire de mots de passe.

## Accéder au bureau

1. Connectez-vous par SSH avec le compte `ubuntu`. Consultez les identifiants de connexion à
   distance dans `/etc/ubuntugnome/credentials.env` avec les droits d’administration. Gardez ce
   fichier privé.
2. Ouvrez un client RDP et connectez-vous à la machine sur le port TCP `3389`. Saisissez les
   identifiants de connexion à distance.
3. À l’écran de connexion de GNOME, saisissez les identifiants du bureau. Le compte par défaut est
   `ubuntu`. Le fichier omet le mot de passe par défaut lorsque la plateforme le fournit au
   déploiement.

Si la connexion échoue, vérifiez les règles réseau et exécutez
`sudo systemctl status gnome-remote-desktop.service` sur la machine. Copiez vos fichiers avant de
supprimer la machine.
