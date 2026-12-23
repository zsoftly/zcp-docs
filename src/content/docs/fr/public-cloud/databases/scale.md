---
title: Changer le forfait et le stockage
description:
  Faites passer une base de données gérée à un autre forfait ou agrandissez son stockage dans la
  console ZSoftly Cloud.
sidebar_position: 4
---

Un forfait plus grand donne plus de processeur et de mémoire. Là où la région le permet, le stockage
peut croître. Le stockage ne diminue jamais.

## Avant de commencer

- Connectez-vous en tant que propriétaire du compte, ou avec un rôle autorisé à modifier les bases.
- Le compte doit être admissible aux modifications de service.
- La base doit être **Disponible**. Démarrez d’abord une base arrêtée. Vous pouvez seulement
  supprimer une base en échec.
- Pour agrandir le stockage, vérifiez que le catalogue régional le permet. **Versions et forfaits**
  l’indique sous **Agrandissement du stockage**.

:::caution

Une augmentation du stockage est définitive.

:::

## Changer le forfait ou agrandir le stockage

1. Dans l’en-tête de la console, sélectionnez le compte et la région qui contiennent la base.
2. Dans la barre latérale, sous **Bases de données**, ouvrez **PostgreSQL** ou **MySQL**, puis
   **Mise à l’échelle**.
3. Sous **Base de données**, choisissez la base.
4. Sous **Forfait et stockage**, faites la modification :
   - Pour changer de forfait, choisissez un autre forfait sous **Forfait**. Chaque forfait indique
     ses vCPU, sa mémoire et son prix mensuel.
   - Pour agrandir le stockage, entrez un nombre entier de Go plus grand sous **Stockage (Go)**.
     L’indication donne la capacité actuelle, le palier et la taille maximale du forfait.
5. Vérifiez l’estimation. Quand vous agrandissez le stockage, la console affiche le coût mensuel
   estimé du forfait et du nouveau stockage, pour 720 heures.
6. Sélectionnez **Enregistrer les modifications**.
7. Attendez que la base soit de nouveau **Disponible** avant une autre modification. Actualisez la
   page pour confirmer le nouveau forfait ou la nouvelle taille.

Vous pouvez changer de forfait et agrandir le stockage en un seul enregistrement seulement si la
taille finale respecte le forfait choisi. Vous pouvez garder la taille actuelle en changeant de
forfait.

Vous pouvez faire la même modification dans l’onglet **Configuration** de la base.

## À quoi vous attendre

- Changer de forfait redémarre la base pendant environ une minute. Une base à un seul nœud est
  brièvement indisponible.
- La base affiche **Mise à jour** pendant la modification.
- La console vérifie que le quota de stockage restant du compte dans la région suffit pour
  l’augmentation.
- ZCP facture le nouveau forfait ou la nouvelle taille dès que la modification réussit.

L’agrandissement change seulement la taille du disque attribué à la base. Il ne crée ni ne supprime
de sauvegarde, ne modifie pas les règles d’accès et ne supprime pas la base.

## Dépannage

- **La taille du stockage ne peut pas être changée dans cette région.** Gardez la taille actuelle.
- **Le stockage peut seulement grandir.** Choisissez une taille au moins égale à l’actuelle.
- **Cette taille de stockage est hors de la plage du forfait.** Utilisez une taille et un palier
  permis par le forfait.
- **Ce forfait n’est plus offert dans cette région.** Choisissez un autre forfait.
- **Cela dépasserait le quota de bases de données du compte dans cette région.** Choisissez moins de
  stockage, supprimez une base ou demandez plus de quota à la page **Tableau de bord** du moteur.
- **La base est occupée par une autre opération.** Attendez qu’elle soit **Disponible**, puis
  réessayez.
- **Quelqu’un a modifié cette base avant vous.** Le formulaire affiche les dernières valeurs.
  Vérifiez-les et enregistrez de nouveau.

Si un enregistrement n’a pas donné de résultat clair, ne le renvoyez pas tout de suite. Actualisez
d’abord la page. Si le forfait ou la taille a déjà changé, la console a accepté la modification.
