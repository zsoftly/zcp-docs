---
title: Changer le système d'exploitation
sidebar_position: 4
---

## Réinstaller à partir d'une image

La réinstallation remplace le disque racine de l'instance par une nouvelle copie d'une image. Les
disques de données restent attachés. Vous pouvez choisir l'image actuelle ou une autre.

:::danger

Tout ce qui se trouve sur le disque racine est perdu et ne peut pas être récupéré. Sauvegardez
d'abord vos données.

:::

Avant de commencer :

- L'instance doit être en marche ou arrêtée.
- Supprimez ses instantanés de VM. La plateforme refuse la réinstallation tant qu'ils existent.
- Seul un propriétaire ou un membre du compte peut réinstaller.

Étapes :

1. Ouvrez l'instance, cliquez sur **Actions**, puis sur **Réinstaller**. L'onglet **Paramètres**
   s'ouvre.
2. Sous **Réinstaller à partir d’une image**, choisissez l'**Image**.
3. Cliquez sur **Vérifier la réinstallation**.
4. Vérifiez l'**Image actuelle** et la **Nouvelle image**.
5. Tapez le nom de l'instance, puis cliquez sur **Réinstaller cette instance**.

Une réinstallation n'affiche pas de nouveau mot de passe. Si l'image en utilise un, arrêtez
l'instance, utilisez **Réinitialiser le mot de passe**, copiez le nouveau mot de passe, puis
démarrez l'instance.

Certaines images exigent d'abord une commande. Commandez-les depuis la Boutique ou le Marché, puis
déployez une nouvelle instance.

Voir aussi : [Créer une instance](/fr/public-cloud/compute/create-instance)
