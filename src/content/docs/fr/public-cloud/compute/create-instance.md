---
title: Instance de calcul
sidebar_position: 1
---

Avant de commencer, consultez la
[disponibilité par région](/fr/public-cloud/getting-started/regional-service-availability/) de la
famille de VM, de l’image et du stockage dont vous avez besoin. Choisissez parmi les forfaits
offerts pour votre compte et votre région.

Une **instance de calcul** est un serveur virtuel dans le nuage. Elle possède son propre CPU, sa
mémoire et son stockage. Vous pouvez y installer des logiciels, exécuter des applications ou
héberger des sites Web.

## Créer une instance de calcul

1. Choisissez la région dans l'en-tête de la page. L'instance est créée dans cette région.
2. Allez à **Calcul → Machines virtuelles → Instances**.
3. Cliquez sur **Créer une instance**. La page **Lancer une instance** s'ouvre.

La page comprend les sections ci-dessous et un **Résumé** qui présente vos choix et le prix avant
toute création.

![La page Lancer une instance affiche Nom et étiquettes et les tuiles Démarrage rapide.](../../../../../assets/compute/new-console/fr/01-create-instance-top.webp)

## Nom et étiquettes

Sous **Nom**, entrez de 1 à 63 lettres, chiffres ou traits d'union. Commencez par une lettre et
terminez par une lettre ou un chiffre. Par exemple, `serveur-web-1`.

## Images d’applications et de systèmes

1. Choisissez une tuile **Démarrage rapide** (**Toutes les images** ou un système d'exploitation),
   ou utilisez **Chercher une image** pour chercher par nom, système ou version.
2. Sélectionnez une image. La mention **Vérifiée par ZSoftly** désigne les images publiées par
   ZSoftly. La mention **Votre image** désigne vos propres modèles.

L'encadré **Image choisie** indique le système d'exploitation, l'architecture et le nom
d'utilisateur par défaut.

![La liste Image affiche des images marquées Vérifiée par ZSoftly et l’encadré Image choisie avec Système d’exploitation, Architecture et Nom d’utilisateur par défaut.](../../../../../assets/compute/new-console/fr/08-os-image-list.webp)

La liste contient les images prêtes dans la région courante. Les images ISO et les images de disque
de données ne permettent pas de lancer une instance. Pour ajouter votre propre image, consultez
[Modèles et ISO](/fr/public-cloud/compute/templates-and-isos).

Les tuiles sous **Applications du Marché** ouvrent le Marché, qui a ses propres étapes de
déploiement.

## Type d’instance

Choisissez d'abord une image. Choisissez ensuite une entrée sous **Type d’instance**. Chaque entrée
indique le code du forfait, son nom, sa taille et son prix. Cliquez sur **Comparer les types
d’instance** pour les chercher et les comparer dans un tableau, avec les prix mensuel et horaire.

![La section Type d’instance affiche le forfait choisi avec ses prix au mois et à l’heure, ainsi que le bouton Comparer les types d’instance.](../../../../../assets/compute/new-console/fr/02-create-instance-plan.webp)

Les forfaits couvrent le CPU et la mémoire. Le disque racine est facturé séparément. Consultez
[Types d'instances](/fr/public-cloud/compute/instance-types) et
[Noms des plans](/fr/public-cloud/compute/plan-names). Les tailles personnalisées de CPU et de
mémoire ne sont pas offertes.

## Paire de clés (connexion)

Sous **Clé SSH**, choisissez une paire de clés ou gardez **Aucune clé SSH**. Pour en ajouter une,
cliquez sur **Créer une paire de clés**. Consultez
[Clés SSH](/fr/public-cloud/compute/settings/ssh-keys).

## Paramètres réseau

Sous **Réseau**, gardez **Réseau par défaut** ou choisissez l'un de vos réseaux.

- L'instance reçoit une adresse privée sur le réseau. Pour la joindre depuis Internet, utilisez une
  adresse IP publique du réseau. Vous la configurez après le lancement.
- Les règles de pare-feu appartiennent au réseau. Cliquez sur **Ouvrir Accès public** pour les
  gérer.
- Un réseau marqué **Réseau privé, sans IP publique** (L2) ne donne à l'instance ni IP publique ni
  adresse du nuage. Définissez l'adresse dans l'instance. La paire de clés et les données
  utilisateur pourraient ne pas parvenir à l'instance. Dans ce cas, connectez-vous par la console
  dans le navigateur.

## Configurer le stockage

1. Choisissez le **Niveau du disque racine**. La liste indique le nom et le prix de chaque niveau.
   Un niveau peut être présélectionné selon le type d'instance. Vous pouvez le changer.
2. Si le niveau permet une taille personnalisée, entrez la **Taille du disque racine (Gio)**. La
   valeur initiale correspond à la taille de l'image. Le champ indique la plage permise.

Un type d'instance sans disque racine propre exige un niveau. Les volumes de données s'ajoutent
après le lancement, à la [page Volumes](/fr/public-cloud/storage/block-storage/create-volume).

![Les sections Paire de clés (connexion), Paramètres réseau et Configurer le stockage affichent la clé SSH, le réseau et le disque racine.](../../../../../assets/compute/new-console/fr/03-create-instance-disk-network.webp)

## Détails avancés (facultatif)

- **Données utilisateur au premier démarrage (facultatif)** : collez un script cloud-init de 24 Kio
  maximum. L'instance peut le lire. N'y mettez aucun mot de passe ni aucune clé.

Vous ne pouvez pas choisir le mode d'amorçage, le type d'amorçage ni la mise à l'échelle dynamique.
Pour ajouter l'instance à un [groupe d'affinité](/fr/public-cloud/affinity-groups), arrêtez-la après
son lancement, puis ajoutez-la depuis son onglet **Affinité**.

## Vérifier et lancer

1. Vérifiez le **Résumé**. Il présente le nombre d'instances (une), le nom, la région, l'image, le
   type d'instance, le stockage, le réseau, le pare-feu, la paire de clés et l'estimation du prix.
   L'estimation couvre le type d'instance et le disque racine. Le réseau, les sauvegardes, les
   volumes de données et les taxes sont en sus.
2. Cliquez sur **Lancer l’instance**, ou sur **Annuler** pour quitter.

Gardez la page ouverte pendant la création. Le premier démarrage à partir d'une image peut prendre
plusieurs minutes. La page de l'instance s'ouvre une fois la création terminée.

:::caution

Si l'image accepte les mots de passe, la page de l'instance affiche le mot de passe généré une seule
fois, dans un panneau **Mot de passe de** l'instance. Copiez-le avant de cliquer sur **Fermer**. La
console ne le conserve pas.

:::

Si la console indique qu'elle n'a pas pu confirmer le déploiement, ne relancez pas. Vérifiez d'abord
la page **Instances**.

## Se connecter à votre instance

À la page de l'instance, la section **Informations de connexion** présente l'IPv4 privée, l'IPv4
publique, l'utilisateur de connexion et la commande SSH.

Pour joindre l'instance en SSH (port 22) depuis Internet, il faut une IP publique **et** une règle
qui autorise le trafic. Rien n'est ouvert automatiquement.

**Réseau isolé**

- Utilisez l'**IP publique par défaut** du réseau, listée sous **Réseau → Accès public → Adresses IP
  publiques**. Pour ajouter une autre adresse, utilisez **Obtenir une IP publique** : choisissez le
  réseau, cliquez sur **Vérifier l’obtention**, puis sur **Confirmer l'obtention**. Une adresse peut
  être facturée, et vos limites d'adresses s'appliquent.
- Ajoutez une règle de [pare-feu](/fr/public-cloud/compute/settings/firewall) pour le port TCP
  **22** sur l'IP publique du réseau.
- Ajoutez une règle de [redirection de ports](/fr/public-cloud/compute/settings/port-forwarding) qui
  associe le port public 22 au port 22 de l'instance.

**Niveau de VPC**

- Ajoutez une règle de [redirection de ports](/fr/public-cloud/compute/settings/port-forwarding)
  pour le port 22 sur une [IP publique du VPC](/fr/public-cloud/networking/vpc/public-ips).
- Autorisez le trafic entrant sur le port TCP 22 dans la liste ACL du niveau. Consultez les étapes
  du niveau de VPC dans [Pare-feu](/fr/public-cloud/compute/settings/firewall).

Connectez-vous ensuite :

- **Clé SSH** : utilisez la clé privée de la paire choisie.
- **Mot de passe** : utilisez le mot de passe affiché à la création (voir
  [Se connecter avec SSH](/fr/public-cloud/compute/connect-ssh#où-trouver-le-mot-de-passe)).

L'[accès à la console](/fr/public-cloud/compute/console-access) n'exige aucune règle réseau. Pour
Windows, consultez [Se connecter avec RDP](/fr/public-cloud/compute/connect-rdp).

## Voir aussi

- [Vue d'ensemble des instances](/fr/public-cloud/compute/instance-overview)
- [Journaux d'activité](/fr/public-cloud/compute/activity-logs)
