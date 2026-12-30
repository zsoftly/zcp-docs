---
title: Créer un compartiment
sidebar_position: 1
---

Consultez la [référence régionale](/fr/public-cloud/getting-started/regional-service-availability/)
avant de créer un compartiment. La console affiche les classes et les tarifs offerts pour votre
compte dans la région sélectionnée. Changer la région sélectionnée ne déplace pas un compartiment
existant.

Le stockage d’objets ZSoftly Public Cloud est compatible S3. Utilisez-le pour les fichiers, les
sauvegardes, les ressources statiques ou toute donnée non structurée.

Vous créez les compartiments directement. Il n'y a ni instance de stockage ni forfait à acheter.
Chaque compartiment a sa propre classe de stockage et son propre quota. Vous payez les données qu'il
contient, au tarif de sa classe de stockage. Le stockage d’objets ne fait pas partie du forfait
gratuit.

## Créer un compartiment

1. Choisissez votre région dans l'en-tête de la console. Le compartiment est créé dans cette région.
2. Dans le menu latéral, sous **Stockage**, ouvrez **Stockage objet (S3)**, puis **Compartiments**.
3. Cliquez sur **Créer un compartiment**.
4. Entrez un **Nom du compartiment**. Utilisez de 3 à 63 lettres minuscules, chiffres, points et
   traits d'union. Le nom doit commencer et finir par une lettre ou un chiffre. Les points ne
   peuvent pas se suivre ni toucher un trait d'union. Le nom ne peut pas ressembler à une adresse IP
   ni utiliser un préfixe ou un suffixe réservé par S3. Il doit être unique sur le point de
   terminaison et ne peut pas être modifié par la suite.
5. Entrez un **Quota (Gio)**, un nombre entier d'au moins 1. La valeur par défaut est 100. Le
   stockage refuse les écritures au-delà du quota.
6. Choisissez une **Classe de stockage**. La console affiche les classes de votre région
   (**Standard**, **Performance** et **Premium**) avec leur prix par Go-mois, ou la raison pour
   laquelle une classe n'est pas offerte. Vous ne pouvez pas changer la classe par la suite.
7. Sous **Options**, cochez ce dont vous avez besoin. Tout est désactivé par défaut.
   - **Conserver les versions précédentes des objets**.
   - **Verrouillage des objets** : protège les objets contre la suppression pendant une période de
     rétention. Il active la gestion des versions.
8. Sous **Politique d’accès**, choisissez une option.
   - **Privé** (par défaut) : seules les requêtes signées avec les clés de votre compte peuvent lire
     et écrire.
   - **Public** : quiconque possède l'URL d'un objet peut le lire. L'écriture exige toujours les
     clés.
9. Cliquez sur **Créer le compartiment**.

La console revient à la liste des compartiments. Un nouveau compartiment peut afficher **Allocation
en cours** avant d'afficher **Prêt**.

:::caution

Vous ne pouvez pas désactiver le **Verrouillage des objets** après la création du compartiment. La
console ne permet pas encore de définir les périodes de rétention.

:::

Si la page indique **Le stockage d’objets n’est pas encore disponible dans cette région.**,
choisissez une autre région ou réessayez plus tard.

Un compartiment créé dans l'ancien portail porte un suffixe numérique dans son nom S3, par exemple
`my-bucket-001024`. Utilisez le nom complet affiché dans la colonne **Nom**.

## Se connecter à un compartiment

Ouvrez un compartiment à partir de la liste. Pour travailler avec les objets ou les règles de cycle
de vie dans la console, entrez une **Clé d’accès** et une **Clé secrète** au haut de la page, puis
cliquez sur **Connexion à S3**. Créez une clé sur la
[page Clés d'accès](/fr/public-cloud/storage/object-storage/access-keys) si vous n'en avez pas.

Les clés restent dans la mémoire de la page. Cliquez sur **Déconnexion de S3** ou quittez la page
pour les effacer.

## Téléverser et gérer les objets

Ouvrez l'onglet **Objets**.

- **Parcourir** : sélectionnez un dossier pour l'ouvrir. Utilisez le chemin au-dessus de la liste
  pour remonter. Cliquez sur **Charger plus** pour afficher d'autres objets. Sélectionnez le nom
  d'un objet pour voir sa clé, sa taille, son type de contenu, sa dernière modification et son ETag.
- **Téléverser** : déposez des fichiers sur la zone de téléversement, ou cliquez sur **Choisir des
  fichiers**. Les fichiers vont dans le dossier ouvert, un à la fois. La console téléverse les gros
  fichiers en plusieurs parties. Vous pouvez annuler un téléversement en cours.
- **Remplacer** : quand le dossier contient déjà un objet du même nom, la console vous demande de
  choisir **Remplacer** ou **Ignorer**.
- **Télécharger** : cliquez sur **Télécharger** sur la ligne de l'objet. Le lien signé est valide 5
  minutes.
- **Supprimer** : cliquez sur **Supprimer** sur la ligne de l'objet, puis confirmez. Cette action
  est irréversible. Quand la gestion des versions est activée, les versions antérieures restent dans
  le compartiment et comptent dans son utilisation.

## Partager un objet

Pour permettre à tous de lire un objet, réglez l'**Accès** du compartiment à **Public**. L'URL de
l'objet est l'**URL** du compartiment affichée dans l'onglet **Accès**, suivie de `/` et de la clé
de l'objet. Tous les objets d'un compartiment public sont lisibles par quiconque possède leur URL.

:::caution

La nouvelle console n'offre pas encore ce qui suit :

- Un bouton pour créer un dossier vide. Les dossiers apparaissent à partir des clés d'objet, par
  exemple `photos/cat.jpg`. Utilisez un
  [outil S3](/fr/public-cloud/storage/object-storage/s3-usage/) pour téléverser des objets dans un
  nouveau dossier.
- Des liens de partage avec une date d'expiration.
- L'augmentation automatique du quota. Modifiez le quota vous-même dans l'onglet **Réglages**.

:::

## Modifier les réglages d'un compartiment

1. Ouvrez le compartiment, puis l'onglet **Réglages**.
2. Modifiez la **Gestion des versions**, le **Quota (Gio)** ou l'**Accès**. La gestion des versions
   reste activée tant que le verrouillage des objets l'est.
3. Cliquez sur **Vérifier les changements**.
4. Relisez le résumé, puis cliquez sur **Appliquer les changements**.

## Définir des règles de cycle de vie

Les règles de cycle de vie suppriment les anciens objets et les téléversements inachevés, pour tous
les objets du compartiment. Vous devez d'abord
[vous connecter au compartiment](#se-connecter-à-un-compartiment).

1. Ouvrez l'onglet **Réglages** et repérez **Règles de cycle de vie**.
2. Remplissez au moins un des champs **Supprimer les objets après (jours)**, **Supprimer les
   anciennes versions après (jours)** et **Annuler les téléversements inachevés après (jours)**.
3. Cliquez sur **Enregistrer les règles**.

Les règles s'exécutent une fois par nuit, entre minuit et 6 h (UTC). Une règle enregistrée ou
supprimée prend effet à la prochaine exécution de nuit. Pour retirer votre règle, cliquez sur
**Supprimer les règles**. Si le compartiment a des règles définies en dehors de la console, la
console ne peut ni les afficher ni les modifier. Cliquez sur **Les remplacer par une règle de la
console** pour les écraser.

## Supprimer un compartiment

Vous ne pouvez supprimer qu'un compartiment vide.

1. Supprimez les objets du compartiment. La console ne supprime pas les versions antérieures.
   Retirez-les avec un outil S3.
2. Ouvrez l'onglet **Réglages** et cliquez sur **Supprimer le compartiment**.
3. Cliquez sur **Supprimer ce compartiment** pour confirmer. Cette action est irréversible.

Voir aussi : [Clés d'accès](/fr/public-cloud/storage/object-storage/access-keys),
[Utilisation de S3](/fr/public-cloud/storage/object-storage/s3-usage/)

:::tip

Il s'agit du stockage d’objets **géré et mutualisé** de ZSoftly Public Cloud. Vous avez besoin d'un
**cluster de stockage dédié, mono-locataire, avec accès root**, que vous administrez vous-même?
Consultez [ZSoftly Cloud Storage](/fr/cloud-storage/overview).

:::
