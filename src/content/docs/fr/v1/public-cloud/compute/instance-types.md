---
title: Types d'instances
sidebar_position: 9
description:
  Plans d'instances ZCP pour le calcul seulement, disques racine au Go et niveaux de stockage. Les
  caractéristiques et prix à jour par taille se trouvent sur la page de tarification.
slug: fr/v1/public-cloud/compute/instance-types
---

Les plans de calcul ZCP sont offerts en trois familles, dans deux régions et avec quatre niveaux de
stockage. Pour comprendre comment un ID de plan encode ces informations, consultez
[Noms des plans](/fr/v1/public-cloud/compute/plan-names). Pour les **caractéristiques à jour par
taille (vCPU, RAM) et les prix de chaque plan**, consultez la
[page de tarification](https://zsoftly.ca/pricing), qui est la source de référence.

## Calcul et stockage sont vendus séparément

Depuis le 11 octobre 2026, chaque plan couvre seulement le CPU et la mémoire. Le disque racine est
un volume de stockage par blocs distinct, dont vous choisissez la taille et que vous payez au Go. Le
sommaire de vérification présente le calcul, le réseau, l'IP publique et le disque racine (stockage
par blocs) sur des lignes distinctes.

Nous avons vérifié les prix de cette page le 11 octobre 2026. Les commandes `zcp plan vm` et
`zcp plan storage` affichent les prix à jour.

Les noms de plans portent un `c` avant la taille. `ca2c.m` offre 2 vCPU et 4 Go de mémoire à YUL
pour 24,80 $ par mois, sans disque racine. Son disque racine utilise par défaut `b2.g1` (NVMe
répliqué partagé) et est facturé à part. L'ancien plan groupé `ca2.m` coûtait 36 $ par mois, disque
de 80 Go inclus. Consultez [Noms des plans](/fr/v1/public-cloud/compute/plan-names).

Les serveurs existants conservent leur plan et leur prix. Le redimensionnement du plan d'un serveur
existant ne modifie pas son disque racine.

## Disque racine

Vous choisissez le disque racine à l'étape **OS Disk Offering** lors de la création de l'instance.

- Le disque est facturé au Go par mois, selon le niveau choisi. L'étape présente des niveaux comme
  `b2.g1` (YUL, NVMe répliqué partagé) et `b1.g1` (YOW, NVMe répliqué partagé).
- La taille minimale correspond à la taille de l'image du système. Vous ne pouvez pas choisir moins.
- Vous pouvez agrandir le disque racine en tout temps, mais pas le réduire.

| Niveau  | Région | Média                 | Prix par Go par mois |
| ------- | ------ | --------------------- | -------------------- |
| `b1.g1` | YOW    | NVMe répliqué partagé | 0,14 $               |
| `b1.g3` | YOW    | HDD partagé           | 0,03 $               |
| `b2.g1` | YUL    | NVMe répliqué partagé | 0,14 $               |
| `b2.g2` | YUL    | SSD répliqué partagé  | 0,09 $               |
| `b2.l1` | YUL    | NVMe local            | 0,10 $               |
| `b2.l2` | YUL    | SSD local             | 0,07 $               |

Les prix sont en dollars canadiens. La console liste les niveaux disponibles pour chaque région.

Exemple détaillé : un serveur de 2 vCPU et 4 Go à YUL, avec un disque racine de 80 Go sur `b2.g1` à
0,14 $ le Go :

- Calcul, `ca2c.m` : 24,80 $ par mois
- Disque racine, 80 Go à 0,14 $ : 11,20 $ par mois
- Total : 36,00 $ par mois

Ce total correspond au prix de l'ancien plan groupé `ca2.m`. Avec un disque de 80 Go sur le niveau
par défaut, vous payez donc le même montant qu'avant. Un disque plus grand ou plus petit ne change
que la ligne de stockage.

## Tailles recommandées

Le catalogue désigne ces plans comme recommandés. La page de création n'affiche pas encore cette
étiquette.

| Catégorie                | YOW (`b1.g1`, `b1.g3`) | YUL (`b2.g1`, `b2.g2`) |
| ------------------------ | ---------------------- | ---------------------- |
| Usage général            | `ca1c.l`, `ca1hc.l`    | `ca2c.l`, `ca2sc.l`    |
| Optimisé pour le CPU     | `cac1c.m`              | `cac2c.m`, `cac2sc.m`  |
| Optimisé pour la mémoire | `cam1c.m`              | `cam2c.m`, `cam2sc.m`  |

## Plans personnalisés

Les plans personnalisés, où vous choisissiez le CPU et la mémoire, ne sont plus offerts. Choisissez
une taille fixe. Les serveurs créés avec un plan personnalisé gardent ce plan.

## Familles

| Famille                        | Ratio RAM/vCPU                                 | Idéal pour                                                                            |
| ------------------------------ | ---------------------------------------------- | ------------------------------------------------------------------------------------- |
| Usage général                  | 2:1 (4:1 à partir de `xl`, plafonné à 16 vCPU) | Charges de travail Web et applicatives équilibrées                                    |
| Optimisé pour la mémoire (`m`) | 8:1                                            | Charges de travail exigeantes en RAM, comme les caches et bases de données en mémoire |
| Optimisé pour le CPU (`c`)     | 1:1                                            | Calcul haute densité                                                                  |

## Niveaux de stockage

Chaque série a un niveau de stockage par défaut, qui varie selon la région (consultez
[Régions](/fr/v1/public-cloud/getting-started/regions)). Ce niveau est celui prévu pour la série,
mais ce n'est pas le seul choix. À l'étape **OS Disk Offering**, choisissez n'importe quel niveau
que la console liste comme disponible dans votre région.

| Niveau par défaut               | Régions | Séries                                          |
| ------------------------------- | ------- | ----------------------------------------------- |
| `b1.g1` (NVMe répliqué partagé) | YOW     | `ci1c`, `ca1c`, `cim1c`, `cam1c`, `cac1c`       |
| `b2.g1` (NVMe répliqué partagé) | YUL     | `ca2c`, `cam2c`, `cac2c`                        |
| `b2.g1` (NVMe répliqué partagé) | YUL     | `ci2c`, `cim2c`                                 |
| `b2.g2` (SSD répliqué partagé)  | YUL     | `ca2sc`, `cam2sc`, `cac2sc` (niveau économique) |
| `b1.g3` (HDD partagé)           | YOW     | `ci1hc`, `ca1hc`, `cim1hc` (niveau économique)  |

## Tailles

Les tailles vont de `xs`, `s`, `m`, `l`, `xl`, `2xl`, `4xl` à `6xl`, de la plus petite à la plus
grande. Certaines séries n'offrent pas toutes les tailles. La
[page de tarification](https://zsoftly.ca/pricing) indique les vCPU et la RAM exactement offerts
pour chaque taille. Le portail affiche aussi les options courantes lors de la création d'une
instance.

## Voir aussi

- [Noms des plans](/fr/v1/public-cloud/compute/plan-names)
- [Créer une instance](/fr/v1/public-cloud/compute/create-instance)
- [Régions](/fr/v1/public-cloud/getting-started/regions)
