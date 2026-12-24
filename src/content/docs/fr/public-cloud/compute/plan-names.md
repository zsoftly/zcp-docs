---
title: Noms des plans
sidebar_position: 8
description:
  Comment les ID de plans de calcul ZCP encodent le processeur, la famille, la région, le stockage
  et la taille.
---

Chaque plan de calcul possède un ID court et structuré, comme `ca2c.l` ou `cam2c.2xl`. Une fois le
modèle compris, vous pouvez lire directement le processeur, la famille, la région, le niveau de
stockage et la taille à partir du nom du plan. Aucune table de correspondance n'est nécessaire.

Dans la console, la liste **Type d’instance** affiche le code du forfait avec chaque forfait. Les
codes de niveaux de stockage, comme `b2.g1`, n'y sont pas affichés. La console liste les niveaux de
disque racine par leur nom.

Depuis le 11 octobre 2026, les plans couvrent seulement le CPU et la mémoire. Le disque racine est
facturé séparément, au Go. Consultez [Types d'instances](/fr/public-cloud/compute/instance-types).

## Anatomie d'un ID de plan

Un ID de plan est composé d'une **série**, suivie d'un `.` et d'une **taille** :

```mermaid
graph LR
  ID["ca2c.l"]
  ID --> C["c = compute"]
  ID --> P["a = processor (i Intel / a AMD)"]
  ID --> R["2 = region (1 YOW / 2 YUL)"]
  ID --> O["c before the size = compute-only, no root disk"]
  ID --> S["l = size"]
```

Les plans optimisés pour la mémoire et le CPU ajoutent une lettre de famille. Les niveaux de
stockage économiques ajoutent un `s` final (`b2.g2`, YUL) ou un `h` final (`b1.g3`, YOW) :

```mermaid
graph LR
  C["c = compute"] --> P["processor (i / a)"]
  P --> F["family (none = general / m = memory / c = CPU)"]
  F --> R["region (1 YOW / 2 YUL)"]
  R --> V["variant (none = standard / s = budget tier on b2.g2 / h = budget tier on b1.g3)"]
  V --> D["."]
  D --> Z["size (xs to 6xl)"]
```

## Segments

| Position         | Valeurs                                 | Signification                                                                               |
| ---------------- | --------------------------------------- | ------------------------------------------------------------------------------------------- |
| Préfixe          | `c`                                     | Compute                                                                                     |
| Processeur       | `i` / `a`                               | Intel / AMD                                                                                 |
| Famille          | _(aucune)_ / `m` / `c`                  | Usage général / optimisé pour la mémoire / optimisé pour le CPU                             |
| Région           | `1` / `2`                               | YOW / YUL                                                                                   |
| Variante         | _(aucune)_ / `s` / `h`                  | Niveau standard / niveau économique sur `b2.g2` (YUL) / niveau économique sur `b1.g3` (YOW) |
| Calcul seulement | `c` après la famille et la variante     | CPU et mémoire seulement, disque racine facturé séparément                                  |
| Taille           | `xs` `s` `m` `l` `xl` `2xl` `4xl` `6xl` | Capacité relative, de la plus petite à la plus grande                                       |

## Séries de plans

| Série    | Région | Processeur | Stockage                        | Famille                               |
| -------- | ------ | ---------- | ------------------------------- | ------------------------------------- |
| `ci1c`   | YOW    | Intel      | `b1.g1` (NVMe répliqué partagé) | Usage général                         |
| `ci1hc`  | YOW    | Intel      | `b1.g3` (HDD partagé)           | Usage général (économique)            |
| `ci2c`   | YUL    | Intel      | `b2.g1` (NVMe répliqué partagé) | Usage général                         |
| `ca1c`   | YOW    | AMD        | `b1.g1` (NVMe répliqué partagé) | Usage général                         |
| `ca1hc`  | YOW    | AMD        | `b1.g3` (HDD partagé)           | Usage général (économique)            |
| `ca2c`   | YUL    | AMD        | `b2.g1` (NVMe répliqué partagé) | Usage général                         |
| `ca2sc`  | YUL    | AMD        | `b2.g2` (SSD répliqué partagé)  | Usage général (économique)            |
| `cim1c`  | YOW    | Intel      | `b1.g1` (NVMe répliqué partagé) | Optimisé pour la mémoire              |
| `cim1hc` | YOW    | Intel      | `b1.g3` (HDD partagé)           | Optimisé pour la mémoire (économique) |
| `cim2c`  | YUL    | Intel      | `b2.g1` (NVMe répliqué partagé) | Optimisé pour la mémoire              |
| `cam1c`  | YOW    | AMD        | `b1.g1` (NVMe répliqué partagé) | Optimisé pour la mémoire              |
| `cam2c`  | YUL    | AMD        | `b2.g1` (NVMe répliqué partagé) | Optimisé pour la mémoire              |
| `cam2sc` | YUL    | AMD        | `b2.g2` (SSD répliqué partagé)  | Optimisé pour la mémoire (économique) |
| `cac1c`  | YOW    | AMD        | `b1.g1` (NVMe répliqué partagé) | Optimisé pour le CPU                  |
| `cac2c`  | YUL    | AMD        | `b2.g1` (NVMe répliqué partagé) | Optimisé pour le CPU                  |
| `cac2sc` | YUL    | AMD        | `b2.g2` (SSD répliqué partagé)  | Optimisé pour le CPU (économique)     |

## Ratios vCPU/RAM

La famille détermine l'évolution conjointe des vCPU et de la RAM :

| Famille                        | Ratio (RAM:vCPU) | Notes                                         |
| ------------------------------ | ---------------- | --------------------------------------------- |
| Usage général `xs` à `l`       | 2:1              |                                               |
| Usage général `xl` et plus     | 4:1              | Plafonné à 16 vCPU                            |
| Optimisé pour la mémoire (`m`) | 8:1              | Pour les charges de travail exigeantes en RAM |
| Optimisé pour le CPU (`c`)     | 1:1              | Calcul haute densité                          |

:::tip

Le catalogue complet des plans, avec vCPU, RAM, disque et tarification pour chaque taille, se trouve
sur la [page de tarification](https://zsoftly.ca/pricing).

:::
