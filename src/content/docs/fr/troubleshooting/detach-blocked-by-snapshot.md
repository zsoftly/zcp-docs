---
title: Détachement bloqué par un instantané de VM
description:
  Le détachement d’un volume échoue tant que son instance a des instantanés de VM. Supprimez les
  instantanés de VM, puis détachez de nouveau le volume.
---

## Symptôme

Vous sélectionnez **Détacher le volume** sur un volume de données et vous confirmez. La tâche
échoue, et la console affiche :

```text
La modification n’a pas pu être effectuée. Réessayez dans quelques minutes. Si l’échec persiste, communiquez avec le soutien.
```

Une nouvelle tentative donne le même résultat. L’instance à laquelle le volume est attaché a un ou
plusieurs instantanés de VM.

## Cause

Un instantané de VM capture tous les disques d’une instance au même moment. La plateforme ne détache
pas un volume de données d’une instance tant que cette instance a des instantanés de VM, quel que
soit leur état. Un instantané de VM à l’état **Erreur** bloque aussi le détachement. Un instantané
de VM qui échoue en cours de route peut rester à cet état.

## Résolution

Supprimez les instantanés de VM de l’instance, puis détachez le volume.

1. Ouvrez l’instance à laquelle le volume est attaché, puis son onglet **Instantanés**. La liste
   **Instantanés de VM** affiche chaque instantané de VM de l’instance, avec son **État**.
2. Sur un instantané de VM, sélectionnez **Supprimer**, vérifiez le résumé, puis sélectionnez
   **Supprimer cet instantané de VM**. Vous pouvez supprimer un instantané de VM à l’état **Prêt**,
   **Suppression** ou **Erreur**.
3. Répétez pour chaque instantané de VM de l’instance. Attendez la fin de chaque tâche.
4. Ouvrez **Stockage**, ouvrez les actions du volume et sélectionnez de nouveau **Détacher le
   volume**.

La suppression d’un instantané de VM est définitive. L’instance elle-même ne change pas. Si vous
avez encore besoin de ce point de récupération, sauvegardez d’abord l’instance. Consultez
[Sauvegardes](/fr/public-cloud/backups-snapshots/backups/).

:::note

La console liste aussi les instantanés de VM de toutes les instances de votre compte sous
**Instantanés**, à la page **Instantanés de MV**.

:::

## Quand communiquer avec le soutien

[Communiquez avec le soutien](/fr/troubleshooting#joindre-le-soutien) dans l’un de ces cas :

- La liste **Instantanés de VM** est vide, et le détachement échoue encore.
- **Supprimer** reste indisponible sur un instantané de VM, ou la tâche de suppression échoue.

Incluez les éléments suivants dans votre demande :

1. Le nom de l’instance et le nom du volume.
2. La région où se trouve l’instance.
3. La **Référence pour le soutien** de la tâche échouée. Sélectionnez **Copier la référence pour le
   soutien** sous **Détails pour le soutien**.
4. La date et l’heure approximatives de votre dernière tentative.

Voir aussi : [Instantanés de VM](/fr/public-cloud/backups-snapshots/vm-snapshots/),
[Stockage](/fr/public-cloud/storage/)
