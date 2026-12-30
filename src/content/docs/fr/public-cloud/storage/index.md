---
title: Stockage
description:
  Choisissez le stockage en mode bloc ou le stockage d’objets compatible S3 pour les charges de
  travail ZCP.
---

Comparez les niveaux de stockage bloc, les classes de stockage objet et les options de protection
dans la [disponibilité par région](/fr/public-cloud/getting-started/regional-service-availability/).
Vérifiez la région sélectionnée avant de créer un volume ou un compartiment.

ZCP fournit du stockage en mode bloc pour les machines virtuelles et du stockage d’objets compatible
S3 pour les données accessibles avec des compartiments et une API. Choisissez le type de stockage
selon la façon dont votre application lit et écrit les données.

## Choisir un type de stockage

- **Stockage en mode bloc** : attachez un volume à une machine virtuelle lorsqu’une application a
  besoin d’un disque monté. Utilisez-le pour les systèmes de fichiers, bases de données et données
  d’application qui s’exécutent sur une instance. Dans la console, ouvrez **Stockage → Stockage en
  mode bloc → Volumes**.
- **Stockage d’objets** : stockez les données dans des compartiments lorsqu’une application accède
  aux objets avec une API compatible S3. Utilisez-le pour les téléversements, sauvegardes, médias et
  données d’application partagées. Vous créez les compartiments directement dans la console et payez
  pour ce que chacun stocke.

Lisez [Types de stockage et résilience](/fr/public-cloud/storage/block-storage/storage-types) avant
de choisir un niveau de stockage en mode bloc.

## Protéger vos données

Planifiez des instantanés et des sauvegardes pour les données qui ont besoin d’être récupérées. Un
niveau de stockage ne remplace pas un plan de sauvegarde. Examinez les besoins de récupération de
chaque charge de travail avant le déploiement.

## Étapes suivantes

- [Créer un volume bloc](/fr/public-cloud/storage/block-storage/create-volume)
- [Créer un compartiment de stockage d’objets](/fr/public-cloud/storage/object-storage/create-bucket)
- [Créer un instantané de volume](/fr/public-cloud/storage/block-storage/snapshots)
- [Gérer les clés d’accès au stockage d’objets](/fr/public-cloud/storage/object-storage/access-keys)
