---
title: Régions
description:
  Régions de ZSoftly Cloud Platform (YOW et YUL), ce que chacune offre et comment changer de région
  dans la console.
---

ZCP fonctionne dans deux régions canadiennes.

| Code  | Emplacement | Rôle                                                         | Processeurs |
| ----- | ----------- | ------------------------------------------------------------ | ----------- |
| `YUL` | Montréal    | Recommandée pour toutes les charges de travail en production | Intel, AMD  |
| `YOW` | Ottawa      | Développement, tests et démonstrations de nuage privé        | Intel, AMD  |

## Changer de région dans la console

La console affiche une seule région à la fois. Le bouton **Région** de l'en-tête indique la région
sélectionnée.

1. Sélectionnez **Région** dans l'en-tête.
2. Choisissez une région dans la liste. La console affiche les ressources de cette région.

Les pages des instances, des volumes, du stockage d'objets et de Kubernetes montrent ce que votre
compte possède dans la région choisie. La console crée les nouvelles instances et les nouveaux
volumes dans la région choisie.

Deux éléments appartiennent à tout le compte et ne changent pas avec la région :

- Vos limites de calcul et de Kubernetes. Les applications et tâches de conteneurs ont des limites
  distinctes dans chaque région. Consultez
  [Configuration du profil](/fr/public-cloud/getting-started/profile-setup).
- Vos paires de clés SSH.

Une instance utilise les réseaux et les volumes de sa propre région. Un volume ne s'attache qu'à une
instance de la même région.

## Choisir une région

- **Type de charge de travail** : exécutez les charges de production et les charges critiques pour
  l'entreprise dans YUL. Utilisez YOW pour le développement, les tests et les démonstrations de
  nuage privé.
- **Latence** : choisissez la région la plus proche de vos utilisateurs.
- **Processeur** : YOW et YUL offrent Intel et AMD.
- **Stockage** : l'onglet **Types de stockage** de la page **Stockage** liste les types de stockage
  de la région choisie. Choisissez n'importe quel type que la console affiche.
- **Tailles et prix** : si la console indique qu'un forfait n'est pas vendu dans la région, passez à
  une autre région pour le commander.
- **Résidence des données** : les deux régions sont au Canada.

## Voir aussi

- [Démarrage rapide](/fr/public-cloud/getting-started/quickstart)
- [Types d'instances](/fr/public-cloud/compute/instance-types)
