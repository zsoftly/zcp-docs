---
title: Se connecter à une base de données
description:
  Trouvez les détails de connexion, téléchargez le certificat de l’autorité et affichez ou
  renouvelez le mot de passe d’une base de données gérée.
sidebar_position: 2
---

Les détails de connexion apparaissent quand la base est **Disponible**. Une base en échec n’a pas de
détails de connexion.

## Trouver les détails de connexion

1. Sélectionnez le compte et la région dans l’en-tête de la console.
2. Dans la barre latérale, sous **Bases de données**, ouvrez **PostgreSQL** ou **MySQL**, puis
   **Bases de données**.
3. Ouvrez la base et sélectionnez l’onglet **Connexion**.

Vous pouvez aussi ouvrir **Accès** sous le moteur et choisir la base sous **Base de données**.

La section **Détails de connexion** affiche :

- **Hôte** et **Port**. Chaque base a son propre port. Utilisez-le plutôt que 5432 ou 3306.
- **Base de données** : le nom de la base par défaut.
- **Utilisateur** : l’administrateur de la base.
- **Mode SSL** : le paramètre qu’il faut à votre client.
- **Chaîne de connexion** : sélectionnez le bouton de copie à côté pour la copier.

Le mot de passe ne fait jamais partie de la chaîne de connexion. Affichez-le séparément au besoin.

## Chiffrement et certificat de l’autorité

ZCP chiffre les connexions. La ligne **Mode SSL** indique comment votre client vérifie le serveur :

- **verify-full** (PostgreSQL) ou **VERIFY_IDENTITY** (MySQL) : votre client vérifie le certificat
  de la base et le nom du serveur. Utilisez-le avec le certificat de l’autorité.
- **verify-ca** (PostgreSQL) ou **VERIFY_CA** (MySQL) : votre client vérifie le certificat avec le
  certificat de l’autorité. Votre client ne vérifie pas encore le nom du serveur.
- **require** (PostgreSQL) ou **REQUIRED** (MySQL) : la connexion est chiffrée, mais votre client ne
  vérifie pas le serveur. La vérification commence quand le certificat de l’autorité de la base est
  prêt.

Quand le certificat de l’autorité est prêt, l’onglet affiche **Télécharger le certificat de
l’autorité** :

1. Sélectionnez **Télécharger le certificat de l’autorité**.
2. Enregistrez le fichier sous le nom affiché par la console, à un endroit lisible par votre client.
   La chaîne de connexion attend ce nom de fichier.

Si la console affiche **Le certificat n’est pas encore prêt**, réessayez dans quelques minutes.

## L’utilisateur administrateur

La console crée un utilisateur administrateur pour chaque base.

- Sur PostgreSQL, il peut créer des bases, des rôles et des tables. Il ne peut ni exécuter de
  programmes ni lire de fichiers sur le serveur.
- Sur MySQL, il peut créer des schémas, des tables et des routines. Il ne peut ni créer
  d’utilisateurs, ni exécuter de programmes, ni lire de fichiers sur le serveur.

## Afficher le mot de passe

Seul le propriétaire du compte peut révéler le mot de passe, après une connexion multifacteur dans
les cinq dernières minutes.

1. Dans l’onglet **Connexion**, sélectionnez **Afficher le mot de passe**.
2. Si la console demande une connexion récente, sélectionnez **Se reconnecter**, terminez la
   connexion avec votre second facteur, puis sélectionnez de nouveau **Afficher le mot de passe**.
3. Sélectionnez **Copier le mot de passe**, puis conservez-le dans un gestionnaire de secrets.
4. Sélectionnez **Masquer** quand vous avez terminé.

La console affiche le mot de passe une fois et ne le garde jamais. Elle le masque après 60 secondes
ou quand vous quittez l’onglet. Vous pouvez afficher des mots de passe de base de données jusqu’à 10
fois par heure, tous vos comptes confondus.

:::caution

Ne mettez pas le mot de passe dans le code source, les tickets ou les conversations.

:::

## Renouveler le mot de passe

Le renouvellement du mot de passe est offert là où le catalogue régional le permet pour le moteur.
**Versions et forfaits** l’indique sous **Renouvellement du mot de passe**. Seul le propriétaire du
compte peut renouveler le mot de passe d'une base de données gérée, après une connexion multifacteur
récente. Les rôles personnalisés ne peuvent pas le renouveler. La base doit être **Disponible**.

1. Dans l’onglet **Connexion**, sélectionnez **Renouveler le mot de passe**.
2. Lisez l’avertissement. Les applications qui utilisent le mot de passe actuel perdent l’accès
   jusqu’à ce qu’elles utilisent le nouveau.
3. Sélectionnez **Renouveler maintenant**.

La base affiche **Mise à jour** pendant le renouvellement. Une fois qu’elle est de nouveau
**Disponible**, sélectionnez **Afficher le mot de passe** pour copier le nouveau. Si vous affichez
le mot de passe pendant le renouvellement, la console vous avertit que vous voyez l’ancien mot de
passe, qui peut cesser de fonctionner.

## Dépannage

- **Les détails de connexion apparaissent quand la base est disponible.** Attendez que l’état passe
  à **Disponible**, puis sélectionnez **Réessayer**.
- **Cette action exige une connexion récente avec votre second facteur.** Sélectionnez **Se
  reconnecter**, puis réessayez.
- **Seul un propriétaire de ce compte peut faire cela.** Demandez à un propriétaire du compte
  d’afficher ou de renouveler le mot de passe.
- Votre client ne peut pas se connecter : vérifiez que son adresse, son réseau ou son cluster est
  autorisé. Consultez [Contrôler l’accès réseau](/fr/public-cloud/databases/network-access).
