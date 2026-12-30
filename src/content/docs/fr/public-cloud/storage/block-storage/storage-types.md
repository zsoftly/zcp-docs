---
title: Types de stockage et résilience
sidebar_position: 2
---

Le stockage en mode bloc du nuage public ZCP est offert en niveaux de stockage locaux à l'hôte et en
niveaux partagés répliqués. Choisissez le niveau selon les besoins de performance, de reprise et la
criticité de la charge de travail.

## Disponibilité

Comparez les options de stockage en mode bloc dans la
[disponibilité des services par région](/fr/public-cloud/getting-started/regional-service-availability/).

- **YUL-1** est la région de production principale pour le stockage local.
- **YOW-1** est destiné au développement et aux tests. Ne l'utilisez pas comme cible de production
  pour cette offre de stockage.
- La disponibilité et la possibilité de commander dépendent de la région et du plan sélectionnés.
  Confirmez la sélection actuelle dans la console ou auprès de ZSoftly avant le déploiement.
- Les types de stockage affichés dans la console constituent la référence pour la disponibilité
  régionale actuelle. Si un type n'y figure pas, ne présumez pas qu'il est disponible pour un
  déploiement en libre-service.
- Pour voir les types et les prix d'une région, choisissez la région dans l'en-tête de la console,
  puis ouvrez **Stockage → Stockage en mode bloc → Types de stockage**.

## Tarification et commande

La [page de tarification de ZCP](https://zsoftly.ca/pricing/#block-storage) est la source des tarifs
actuels et de l'état de commande des niveaux locaux. La documentation explique le comportement et le
choix du stockage, sans recopier les tableaux de prix.

## Niveaux de stockage

| Niveau  | Stockage              | Résilience                            | Utilisation adaptée                                                                          |
| ------- | --------------------- | ------------------------------------- | -------------------------------------------------------------------------------------------- |
| `b2.l1` | SSD NVMe local        | Un hôte et un disque                  | Bases de données avec réplication applicative, caches, données temporaires et compilations   |
| `b2.l2` | SSD SATA local        | Un hôte et un disque                  | Capacité locale économique et charges avec moins d'I/O                                       |
| `b2.g1` | NVMe partagé répliqué | Distribué dans le cluster de stockage | Charges de production qui exigent une reprise sur hôte et une résilience du stockage partagé |
| `b2.g2` | SSD partagé répliqué  | Distribué dans le cluster de stockage | Charges de production qui exigent une reprise sur hôte et une résilience du stockage partagé |

Le stockage local attache la VM à un stockage situé sur son hôte. Il offre les performances directes
du disque, mais le volume dépend de cet hôte. Le stockage local n'offre ni réplication au niveau du
stockage ni migration à chaud normale entre hôtes.

Le stockage partagé répliqué ajoute le réseau et la réplication. Il offre une meilleure tolérance
aux pannes, car les données restent disponibles dans le cluster de stockage lorsque la plateforme
permet la reprise sur un autre hôte.

## Tailles et disques racine

Vous choisissez la taille du disque racine pour chaque instance. La taille du modèle est le minimum.
Pour un volume de données, le formulaire de création affiche la plage de tailles permise.

Le stockage racine n'est plus inclus dans le forfait de VM. Depuis le 11 octobre 2026, le disque
racine est un volume de stockage en mode bloc au niveau que vous choisissez sous **Configurer le
stockage** au lancement. Il est facturé par Go par mois au tarif de ce niveau. La taille minimale
est celle du modèle. Vous pouvez agrandir le disque en tout temps, mais pas le réduire. Consultez
[Types d'instances](/fr/public-cloud/compute/instance-types). Les serveurs créés avant cette date
conservent leur disque racine inclus et leur prix.

Utilisez un volume de données pour séparer les données applicatives du système d'exploitation,
modifier la VM sans toucher aux données ou sauvegarder les données selon leur propre plan.

Les prix ont été vérifiés le 11 octobre 2026. La [page de tarification](https://zsoftly.ca/pricing)
fait foi.

| Niveau  | Région | Support               | Prix par Go par mois |
| ------- | ------ | --------------------- | -------------------- |
| `b1.g1` | YOW    | NVMe partagé répliqué | 0,14 $               |
| `b1.g3` | YOW    | Disque dur partagé    | 0,03 $               |
| `b2.g1` | YUL    | NVMe partagé répliqué | 0,14 $               |
| `b2.g2` | YUL    | SSD partagé répliqué  | 0,09 $               |
| `b2.l1` | YUL    | NVMe local            | 0,10 $               |
| `b2.l2` | YUL    | SSD local             | 0,07 $               |

Les prix sont en dollars canadiens.

## Sauvegarde et reprise

Le stockage local ne remplace pas les sauvegardes. Une panne d'hôte, une opération de maintenance
sur l'hôte ou une panne de disque peut rendre un volume local indisponible. Utilisez la réplication
applicative, les instantanés de volume et les sauvegardes selon l'objectif de reprise de la charge
de travail.

Choisissez le stockage partagé répliqué si la charge exige une résilience au niveau du stockage ou
une reprise sur un autre hôte. Choisissez le stockage local si les performances directes du disque
ou un coût de stockage inférieur comptent davantage qu'une reprise inter-hôtes immédiate.

Voir aussi : [Créer un volume](/fr/public-cloud/storage/block-storage/create-volume),
[Instantanés de volume](/fr/public-cloud/storage/block-storage/snapshots),
[Sauvegardes](/fr/public-cloud/backups-snapshots/backups)
