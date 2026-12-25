---
title: Utilisateurs VPN
sidebar_position: 7
---

Le VPN d'accès à distance permet à des personnes de se connecter à un réseau de l'extérieur avec un
client VPN. Il est distinct du VPN de site à site. Il fonctionne sur l'IP publique par défaut d'un
réseau isolé ou d'un VPC.

## Activer le VPN d'accès à distance

1. Ouvrez **Réseau**, puis **Accès public**, puis **IP publiques**. Cliquez sur l'IP publique par
   défaut du réseau.
2. Sélectionnez l'onglet **VPN**.
3. Sur un réseau isolé, laissez **Ouvrir aussi le pare-feu pour le VPN** cochée, sauf si vous gérez
   vous-même les règles. Dans un VPC, l'option n'a aucun effet : le VPN d'accès à distance utilise
   l'IP publique par défaut du VPC, et le routeur ouvre lui-même les ports du VPN.
4. Cliquez sur **Vérifier le VPN**. La console choisit une **Plage d’adresses des clients** qui ne
   chevauche pas votre réseau.
5. Cliquez sur **Activer ce VPN**.

![Le panneau VPN d’accès à distance d’une IP publique affiche l’option Ouvrir aussi le pare-feu pour le VPN et le bouton Vérifier le VPN.](../../../../../../assets/networking/new-console/fr/09-public-ip-vpn.webp)

L'onglet affiche ensuite l'état, la plage d'adresses des clients et la **Clé prépartagée** masquée.
Cliquez sur **Afficher la clé** pour la lire.

## Ajouter un utilisateur VPN

1. Ouvrez **Réseau**, puis **VPN**, puis **Utilisateurs VPN**.
2. Saisissez un **Nom d’utilisateur** : de 3 à 64 caractères, commençant par une lettre ou un
   chiffre. Les caractères `@ . _ -` sont aussi permis.
3. Saisissez un **Mot de passe** : de 8 à 32 caractères, commençant par une lettre ou un chiffre.
   Les caractères `@ + = . _ -` sont aussi permis.
4. Cliquez sur **Ajouter l’utilisateur VPN**.

![L’onglet Utilisateurs VPN affiche la liste des utilisateurs, les champs Nom d’utilisateur et Mot de passe et le bouton Ajouter l’utilisateur VPN.](../../../../../../assets/networking/new-console/fr/10-vpn-users.webp)

Le mot de passe n'est plus affiché. Transmettez à la personne l'IP publique, la clé prépartagée, le
nom d'utilisateur et le mot de passe par un canal sécurisé.

:::caution

La nouvelle console n'offre pas encore de configuration de client VPN à télécharger.

:::

## Retirer un utilisateur ou désactiver le VPN

Pour retirer un utilisateur, cliquez sur **Retirer l'utilisateur**, puis sur **Confirmer le
retrait**. Pour désactiver le VPN, ouvrez l'onglet **VPN** de l'IP publique par défaut, cliquez sur
**Désactiver le VPN**, puis sur **Confirmer la désactivation**. Toutes les personnes connectées sont
déconnectées.

Voir aussi : [VPN de site à site](/fr/public-cloud/networking/vpc/site-vpn),
[Créer un VPC](/fr/public-cloud/networking/vpc/create-vpc)
