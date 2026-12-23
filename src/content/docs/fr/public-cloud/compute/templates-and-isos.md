---
title: Modèles et ISO
sidebar_position: 2
description:
  Enregistrez, copiez, téléchargez et supprimez vos propres modèles et images ISO dans ZCP.
---

Un **modèle** est une image de disque amorçable à partir de laquelle vous pouvez lancer des
instances. Un **ISO** est une image de disque optique que vous joignez à une instance. Allez à
**Calcul → Modèles et ISO**. La page comprend les onglets **Modèles** et **ISO** et affiche vos
propres images dans la région courante.

## Enregistrer un modèle

1. Ouvrez l'onglet **Modèles** et repérez **Enregistrer un modèle**.
2. Entrez un **Nom**.
3. Entrez l'**URL**. Utilisez une URL de téléchargement direct que la plateforme peut joindre. Les
   liens qui redirigent échouent.
4. Choisissez le **Format** : QCOW2, RAW, VHD, VHDX, OVA ou VMDK.
5. Choisissez le **Type de SE**.
6. Cliquez sur **Vérifier le modèle**, puis sur **Enregistrer ce modèle**.

La plateforme télécharge le fichier. Attendez que la liste indique **Prêt** avant de l'utiliser.

![L’onglet Modèles affiche la liste des modèles à côté du formulaire Enregistrer un modèle.](../../../../../assets/compute/new-console/fr/06-templates-register.webp)

## Enregistrer un ISO

1. Ouvrez l'onglet **ISO** et repérez **Enregistrer un ISO**.
2. Entrez le **Nom**, l'**URL** et le **Type de SE**.
3. Cliquez sur **Vérifier l’ISO**, puis sur **Enregistrer cet ISO**.

![L’onglet ISO affiche la liste des ISO à côté du formulaire Enregistrer un ISO.](../../../../../assets/compute/new-console/fr/07-isos-register.webp)

## Joindre une ISO à une instance

1. Ouvrez l'instance, cliquez sur **Actions**, puis sur **Attacher l’ISO**.
2. Dans le panneau **ISO**, choisissez un ISO et cliquez sur **Attacher l’ISO**. L'instance peut
   être en marche ou arrêtée.
3. Pour le retirer, cliquez sur **Éjecter l’ISO**.

La liste propose les ISO prêts dans la région de l'instance.

## Modifier, copier et télécharger

Cliquez sur le nom d'une image pour ouvrir sa page.

- **Modifier** : changez le nom, la description, le type de SE et les options d'instance, puis
  cliquez sur **Enregistrer les modifications**.
- **Copier vers une autre région** : choisissez les régions cibles, cliquez sur **Vérifier la
  copie**, puis sur **Copier cette image**. La copie utilise du stockage dans chaque région cible.
- **Téléchargement** : obtenez un lien de téléchargement de l'image dans une région. Le lien est
  affiché une seule fois et expire.

## Supprimer une image

Dans la liste, cliquez sur **Supprimer l’image**, puis sur **Confirmer la suppression**. Les
instances qui utilisent déjà l'image continuent de fonctionner.

Vous ne pouvez pas supprimer une image ISO attachée à une instance, que celle-ci soit en marche ou
arrêtée. La plateforme refuse la demande. Cliquez d'abord sur **Éjecter l’ISO** pour chaque
instance.

## Voir aussi

- [Créer une instance](/fr/public-cloud/compute/create-instance)
- [Images des systèmes d'exploitation](/fr/public-cloud/operating-systems)
