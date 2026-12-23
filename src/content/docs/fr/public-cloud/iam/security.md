---
title: Sécurité du compte
description:
  Gérer vos méthodes de connexion, vos codes de récupération, vos sessions et vos jetons d'API
  personnels dans la console ZSoftly Cloud.
---

Vos paramètres de connexion se trouvent dans **Mon profil**. Ils s'appliquent à tous les comptes que
vous utilisez.

## Méthodes de connexion

1. Ouvrez **Mon profil**, puis **Authentification**.
2. Choisissez **Changer le mot de passe**, **Configurer une application d'authentification**,
   **Enregistrer une clé de sécurité** ou **Enregistrer une clé d'accès**.
3. Suivez les instructions sur la page de connexion. Si vous annulez, recommencez dans
   **Authentification**.

Pour chaque changement, la page de connexion s'ouvre et vous demande de confirmer. La console ne
demande jamais votre mot de passe ni vos codes.

**Authentification** indique si l'authentification à deux facteurs est activée et liste ces méthodes
:

- **Mot de passe** : utilisé avec votre adresse courriel.
- **Clé de sécurité** : une clé matérielle ou une clé d'accès sur votre appareil.
- **Application d'authentification** : des codes à six chiffres fournis par une application
  d'authentification.
- **Codes par courriel** : un code à usage unique que vous recevez à la connexion, à votre adresse
  courriel vérifiée.

Si la connexion demande un deuxième code, utilisez votre application d'authentification.

## Remplacer une application d'authentification

Si vous n'avez qu'une seule application d'authentification, configurez d'abord la nouvelle.
Supprimez ensuite l'ancienne sous **Vos méthodes d'authentification**.

## Codes de récupération

Un code de récupération vous permet de vous connecter lorsque vous n'avez pas votre application
d'authentification.

1. Ouvrez **Mon profil**, puis **Authentification**.
2. Sous **Codes de récupération**, sélectionnez **Obtenir des codes de récupération**, ou **Obtenir
   de nouveaux codes de récupération** si vous en avez déjà.
3. Conservez les codes en lieu sûr.

Les nouveaux codes remplacent les anciens.

:::caution

Conservez votre application d'authentification sur un appareil que vous sauvegardez. Sans elle,
l'assistance ZSoftly ne peut pas encore rétablir l'accès à un compte client.

:::

## Sessions actives

**Mon profil** > **Sessions actives** indique où vous êtes connecté.

- Pour déconnecter un navigateur, sélectionnez **Déconnecter** sur sa session.
- Pour déconnecter tous les navigateurs sauf celui-ci, sélectionnez **Déconnecter toutes les autres
  sessions**.

Si vous voyez une session que vous ne reconnaissez pas, déconnectez-la, puis changez votre mot de
passe.

## Applications connectées

**Mon profil** > **Applications connectées** liste les applications que vous avez autorisées à
utiliser votre identité. Pour retirer l'accès à une application, sélectionnez **Révoquer**.
L'application redemandera l'accès la prochaine fois que vous l'utiliserez.

## Jetons d'API personnels

Un jeton d'API personnel permet à un script ou à un outil de lire un compte. Un jeton est en lecture
seule. Il ne peut rien créer, modifier ni supprimer.

1. Ouvrez **Mon profil**, puis **Jetons d'API**.
2. Entrez un **Nom du jeton** et choisissez un **Compte**.
3. Sélectionnez les droits de lecture requis par l'outil : **Compte et activation**, **Facturation
   et utilisation**, **Membres et invitations**, **Domaines**, **DNS et DNS inverse** ou
   **Certificats**.
4. Choisissez la date d'expiration du jeton sous **Expire après**.
5. Sélectionnez **Créer le jeton**. Pour créer un jeton, vous devez avoir validé un second facteur
   au cours des 15 dernières minutes. Si la console le demande, reconnectez-vous, saisissez à
   nouveau les renseignements et confirmez.
6. Copiez le jeton dans votre coffre de secrets. La console ne l'affiche qu'une fois.
7. Sélectionnez **Je l'ai enregistré**.

Votre rôle dans le compte limite toujours ce que le jeton peut lire. Un jeton ne donne jamais accès
à un compte que vous rejoignez plus tard.

Pour désactiver un jeton, sélectionnez **Révoquer le jeton**. Les scripts qui l'utilisent cessent de
fonctionner à leur prochaine requête. Cette action est définitive.

:::danger

Ne collez jamais un jeton dans un clavardage, une requête à une IA, un journal, un billet ou un
dépôt. Si vous soupçonnez qu'un jeton a été divulgué, révoquez-le immédiatement.

:::

Si la page affiche **Les jetons d'API personnels ne sont pas encore offerts.**, les jetons ne sont
pas encore activés pour vous.

Pour l'adresse de l'API, les requêtes et les codes d'erreur, sélectionnez **Documentation** dans le
menu de navigation de la console et ouvrez **Pour les agents, commencez ici**.

## Voir aussi

- [Utilisateurs](/fr/public-cloud/iam/users) : gérer les membres de votre organisation.
- [Vue d'ensemble IAM](/fr/public-cloud/iam/overview) : comptes, rôles et politiques.
