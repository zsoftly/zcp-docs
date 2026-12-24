---
title: Paperclip
description:
  Ouvrez le tableau de bord Paperclip par SSH et prenez le contrôle de votre espace privé.
slug: fr/v1/public-cloud/marketplace/paperclip
---

Paperclip fonctionne sur votre machine virtuelle Ubuntu. Le tableau de bord sert à organiser les
tâches et à connecter des agents d’IA. Il accepte uniquement les connexions locales.

## Ouvrir le tableau de bord

1. Prévoyez assez d’espace disque pour vos fichiers et vos espaces de travail. Vérifiez le coût de
   la machine et du stockage avant le déploiement.

2. Sélectionnez votre clé SSH. Limitez l’accès SSH à votre réseau de confiance.

3. Sur votre ordinateur, remplacez `ADRESSE_VM` par l’adresse de la machine et ouvrez un tunnel.

   ```bash
   ssh -L 3100:127.0.0.1:3100 ubuntu@ADRESSE_VM
   ```

4. Gardez la session SSH ouverte et accédez à `http://localhost:3100`. Créez le premier compte et
   revendiquez l’instance avant de connecter un fournisseur. Gardez le port `3100` fermé à Internet.

## Vérifier le démarrage et protéger les données

Si le tableau de bord ne répond pas, exécutez `sudo systemctl status paperclip-first-boot.service`
sur la machine. Vérifiez les conteneurs avec `cd /opt/paperclip && sudo docker compose ps`.

Avant de supprimer la machine, sauvegardez le volume `paperclip-data` et protégez les secrets
d’exécution. Consultez la
[procédure de sauvegarde de Paperclip en anglais](/v1/tutorials/paperclip-on-zcp/).
