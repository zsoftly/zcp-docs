---
title: Groupes d'affinité
---

Les groupes d'affinité indiquent à la plateforme où placer les instances : sur des hôtes distincts,
pour qu'une panne d'hôte ne les arrête pas toutes, ou sur le même hôte, pour les garder proches.

Allez à **Calcul → Machines virtuelles → Groupes d’affinité**. Les groupes d'affinité ne sont pas
offerts à tous les comptes. Si le vôtre ne les comprend pas, l'entrée du menu est désactivée ou la
page l'indique.

## Créer un groupe d'affinité

1. Sous **Créer un groupe d’affinité**, entrez le **Nom du groupe** : jusqu'à 63 lettres, chiffres,
   points, traits d'union ou traits de soulignement, en commençant par une lettre ou un chiffre.
2. Choisissez la **Règle de placement**.
3. Au besoin, entrez une **Description (facultative)**.
4. Cliquez sur **Créer le groupe d’affinité**.

![Le formulaire Créer un groupe d’affinité affiche les champs Nom du groupe, Règle de placement et Description (facultative).](../../../../../assets/compute/new-console/fr/21-affinity-group-create.webp)

La liste présente les règles offertes à votre compte :

| Règle de placement               | Comportement                                                                                  |
| -------------------------------- | --------------------------------------------------------------------------------------------- |
| Affinité d’hôte                  | Tous les membres s'exécutent sur le même hôte. Un membre qui n'y tient pas n'est pas déployé. |
| Anti-affinité d’hôte             | Chaque membre s'exécute sur un hôte différent. Sans hôte libre, le membre n'est pas déployé.  |
| Affinité d’hôte non stricte      | Préfère un seul hôte et en utilise un autre quand celui-ci est plein.                         |
| Anti-affinité d’hôte non stricte | Préfère des hôtes différents et en partage un quand aucun autre n'est libre.                  |

![La page Groupes d’affinité liste un groupe avec sa règle de placement, ses membres, sa description et le bouton Supprimer le groupe.](../../../../../assets/compute/new-console/fr/22-affinity-groups-list.webp)

## Ajouter ou retirer des instances

Une instance rejoint un groupe après son lancement. Créez le groupe, lancez l'instance, arrêtez-la,
ajoutez-la au groupe, puis redémarrez-la. L'instance doit être arrêtée chaque fois que vous modifiez
ses groupes.

- À la page du groupe : sous **Ajouter une instance**, choisissez une **Instance arrêtée** et
  cliquez sur **Ajouter au groupe**. Pour retirer un membre, cliquez sur **Retirer** sous
  **Membres**.
- À la page de l'instance : ouvrez l'onglet **Affinité**, cochez les groupes et cliquez sur
  **Enregistrer les groupes d’affinité**.

![L’onglet Affinité d’une instance arrêtée affiche les cases à cocher des groupes et le bouton Enregistrer les groupes d’affinité.](../../../../../assets/compute/new-console/fr/20-instance-affinity.webp)

## Supprimer un groupe d'affinité

Retirez d'abord tous les membres. Cliquez ensuite sur **Supprimer le groupe**, puis sur **Supprimer
ce groupe**.

## Flux API

Les groupes d'affinité se gèrent dans la console et sont accessibles via
[l'API Compute Core v2](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/compute) avec une session
console JWT (les jetons `zcp_pat_*`, `zcp-cli` et `terraform-provider-zcp` ne couvrent pas les
groupes d'affinité Core v2).

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# List readable account resource kinds including affinity groups
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/resources"
```

## Dépannage

- **Impossible d'ajouter ou de retirer une instance** : arrêtez d'abord l'instance; ZCP exige que
  l'instance soit à l'état **Arrêtée** lors de toute modification d'affinité.
- **Échec de démarrage dans un groupe strict** : l'**anti-affinité stricte** exige un autre hôte
  libre et l'**affinité stricte** exige de la capacité sur l'hôte partagé. Utilisez une règle non
  stricte ou ouvrez un [billet de soutien](/fr/public-cloud/support/).
- **Suppression refusée** : retirez tous les membres avant de supprimer le groupe.

Voir aussi : [Vue d'ensemble Calcul](/fr/public-cloud/compute/),
[Explorateur d'API interactif : Compute](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/compute).
