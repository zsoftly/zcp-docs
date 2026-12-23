---
title: Accès à la console
sidebar_position: 5
---

**Accéder**, sur une instance, ouvre une session **VNC** dans le navigateur. Utilisez-la pour
atteindre le système d'exploitation sans SSH ni RDP, observer l'écran de démarrage pendant un
dépannage, ou récupérer une instance dont vous avez perdu l'accès.

## Ouvrir la console

1. Allez à **Calcul → Machines virtuelles → Instances**.
2. Cliquez sur **Accéder** dans la ligne de l'instance, ou ouvrez l'instance et cliquez sur
   **Accéder**.

La console s'ouvre dans un nouvel onglet. L'instance doit être en marche. Si aucun onglet ne
s'ouvre, cliquez sur **Ouvrir la console dans un nouvel onglet.** dans la page. Le lien fonctionne
environ une minute. S'il a expiré, cliquez de nouveau sur **Accéder**.

![La page de l’instance affiche le bouton Accéder et le lien Ouvrir la console dans un nouvel onglet.](../../../../../assets/compute/new-console/fr/15-instance-console-access.webp)

## Se connecter

Saisissez le nom d'utilisateur et le mot de passe à l'invite de connexion.

- **Nom d'utilisateur** : l'utilisateur de connexion sous **Informations de connexion**, par exemple
  `ubuntu` sur Ubuntu ou `Administrator` sur Windows.
- **Mot de passe** : le mot de passe que la console a affiché une seule fois, à la création ou à la
  dernière réinitialisation. Si vous ne l'avez pas, arrêtez l'instance, cliquez sur **Actions →
  Réinitialiser le mot de passe**, puis sur **Réinitialiser le mot de passe**. Copiez le nouveau mot
  de passe, puis démarrez l'instance.

![La console dans le navigateur affiche l’invite de connexion d’une instance Debian parmi les messages de démarrage.](../../../../../assets/compute/new-console/fr/18-instance-console.webp)

## Barre d'outils de la console

Une petite barre d'outils se trouve sur le bord gauche de la console :

- **Touches supplémentaires** : envoie les touches interceptées par le navigateur (voir
  [Raccourcis clavier](#raccourcis-clavier)).
- **Presse-papiers** : copie du texte entre votre machine et l'instance.
- **Plein écran** : agrandit la console à tout l'écran.

### Raccourcis clavier

Le bouton **Touches supplémentaires** ouvre ces entrées :

- **Toggle Control (Ctrl)** : simule l'appui sur la touche Contrôle.
- **Toggle Alt** : simule l'appui sur la touche Alt.
- **Toggle Shift** : simule l'appui sur la touche Maj.
- **Toggle Windows Key** : simule la touche Windows.
- **Send Tab** : envoie une touche Tab.
- **Send Escape (Esc)** : envoie une touche Échap.
- **Send Ctrl+Alt+Delete** : envoie la combinaison Ctrl+Alt+Suppr.
- **Clipboard** : copie du texte entre la machine locale et la VM.
- **Full-Screen Mode** : agrandit la console de la VM en plein écran.

## Quand utiliser la console

- Atteindre une instance avant que SSH ou RDP soit configuré ou accessible.
- Corriger un réseau, un pare-feu ou un paramètre SSH défaillant qui bloque l'accès distant.
- Lire les messages du noyau ou de connexion pendant le démarrage de l'instance.
- Récupérer l'accès après la perte d'une clé ou d'un mot de passe (réinitialisez d'abord le mot de
  passe depuis la console).

## Voir aussi

- [Se connecter avec SSH](/fr/public-cloud/compute/connect-ssh)
- [Se connecter avec RDP](/fr/public-cloud/compute/connect-rdp)
- [Images de système d'exploitation](/fr/public-cloud/operating-systems/)
