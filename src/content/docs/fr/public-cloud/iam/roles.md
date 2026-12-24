---
title: Rôles et permissions
description:
  Les rôles, les politiques gérées par ZCP et les rôles personnalisés qui contrôlent les accès dans
  une organisation ZSoftly Cloud.
---

Chaque membre d'une organisation y a un seul rôle. Ce rôle détermine ce qu'il peut faire dans ce
compte. Une personne peut avoir un rôle différent dans chaque compte.

Ouvrez **Équipe et accès** pour l'organisation afin de voir les rôles. L'onglet **Rôles** liste
chaque rôle et ses autorisations. L'onglet **Politiques** liste les politiques gérées par ZCP et vos
politiques gérées par le client.

## Rôles

| Rôle                                 | Politique gérée       | Ce qu'il permet                                                                                                            |
| ------------------------------------ | --------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Propriétaire**                     | `AdministratorAccess` | Gère l'équipe, utilise les ressources infonuagiques et gère la facturation. Vous ne pouvez ni copier ni attribuer ce rôle. |
| **Membre**                           | `PowerUserAccess`     | Utilise les ressources infonuagiques et consulte les domaines. Ne peut ni gérer l'équipe ni accéder à la facturation.      |
| **Administrateur de la facturation** | `Billing`             | Gère les modes de paiement et consulte les factures et l'utilisation.                                                      |
| **Personnalisé**                     | Votre sélection       | Seulement les actions par service que vous sélectionnez.                                                                   |

Seuls les propriétaires actuels ont le rôle **Propriétaire**. Vous ne pouvez pas retirer le dernier
propriétaire d'une organisation.

:::note

Certains administrateurs de la facturation géraient déjà les domaines. Ils conservent ce droit
direct jusqu'à ce qu'un propriétaire change leur rôle ou les retire. Les nouveaux administrateurs de
la facturation ne l'obtiennent pas.

:::

Vérifiez le rôle complet avant de l'attribuer. Certaines opérations sur les ressources peuvent
donner accès à des données ou à des identifiants. Les règles d'approbation du compte, les limites de
dépenses et les contrôles des services s'appliquent à chaque rôle.

## Autorisations

Une autorisation est une action sur un service, écrite `service.action`. Par exemple, `compute.read`
permet de consulter les instances, et `dns.update` permet de modifier les enregistrements DNS.

Les actions sont **Consulter** (`read`), **Créer** (`create`), **Modifier** (`update`),
**Supprimer** (`delete`) et **Gérer** (`manage`). Certains services ont leurs propres actions, comme
`secrets.getValue` pour révéler la valeur d'un secret.

Les services sont : Calcul, Stockage, Réseau, Sauvegardes, Stockage objet, KMS, Gestionnaire de
secrets, Magasin de paramètres, Sauvegardes de bases de données, DNS, Gestionnaire de certificats,
Domaines, Bases de données, Kubernetes, Applications conteneurisées, Tâches et Registre.

## Créer un rôle personnalisé

1. Ouvrez **Équipe et accès** pour l'organisation et sélectionnez **Inviter un membre**.
2. Entrez l'adresse courriel de la personne et choisissez **Personnalisé**.
3. Sélectionnez un rôle comme `DatabaseReader`, ou recherchez des autorisations.
4. Vérifiez l'adresse courriel, le compte et les actions sélectionnées.
5. Indiquez le motif et sélectionnez **Créer l’invitation**, puis transmettez le jeton d'invitation
   comme l'explique [Inviter un membre](/fr/public-cloud/iam/users#inviter-un-membre).

La console copie une seule fois les autorisations du modèle. Si le modèle change plus tard, les
membres et les invitations conservent les autorisations reçues.

Pour donner le même accès à la même personne dans un autre compte, passez à ce compte et répétez ces
étapes.

:::note

Pendant une mise à niveau, un administrateur peut suspendre l'attribution de rôles personnalisés. La
console affiche **L'attribution de rôles personnalisés est suspendue. Les autorisations existantes
restent en vigueur.** Pendant la suspension, vous ne pouvez pas attribuer de rôles personnalisés.
Vous ne pouvez pas non plus inviter ou réactiver des personnes avec ces rôles, ni accepter une
invitation qui en comporte un.

:::

## Politiques gérées par ZCP

Choisissez une politique gérée comme point de départ d'un rôle personnalisé.

| Politique                 | Ce qu'elle permet                                                                                                                                                                                                                                            |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ViewOnlyAccess`          | Affiche les noms, les états et les autres champs d'inventaire du calcul, du stockage, des sauvegardes, du stockage d’objets et du réseau.                                                                                                                    |
| `ReadOnlyAccess`          | Ajoute la consultation des bases de données, de Kubernetes, du registre, du DNS, des domaines et des certificats. Exclut les secrets, les paramètres, les opérations sur les clés, le contenu des objets et la configuration des applications et des tâches. |
| `SystemAdministrator`     | Consulte, démarre, arrête, redémarre et renomme les instances, et gère le stockage et les sauvegardes. Ne peut ni créer ni supprimer d'instances, ni modifier les réseaux.                                                                                   |
| `ComputeOperator`         | Consulte, renomme, démarre, arrête et redémarre les instances.                                                                                                                                                                                               |
| `StorageFullAccess`       | Gère les volumes, les instantanés et les systèmes de fichiers.                                                                                                                                                                                               |
| `BackupFullAccess`        | Gère les points de récupération et les instantanés d'instances.                                                                                                                                                                                              |
| `ObjectStorageFullAccess` | Gère les compartiments.                                                                                                                                                                                                                                      |
| `NetworkFullAccess`       | Gère le réseau.                                                                                                                                                                                                                                              |
| `NetworkAdministrator`    | Gère le réseau et modifie le DNS.                                                                                                                                                                                                                            |
| `DNSReadOnlyAccess`       | Consulte les zones et les enregistrements DNS.                                                                                                                                                                                                               |
| `DomainOperator`          | Consulte les domaines et change les serveurs de noms.                                                                                                                                                                                                        |
| `CertificateOperator`     | Consulte, demande, importe et met à jour les certificats. Ne donne jamais accès à une clé privée.                                                                                                                                                            |
| `DatabaseFullAccess`      | Toutes les actions délégables sur les bases de données gérées.                                                                                                                                                                                               |
| `DatabaseAdministrator`   | Ajoute la sauvegarde et la restauration à `DatabaseFullAccess`.                                                                                                                                                                                              |
| `DatabaseBackupOperator`  | Liste les bases de données et lance des sauvegardes sur demande.                                                                                                                                                                                             |

Pour un service, recherchez son nom suivi de `ReadOnlyAccess` pour la lecture, ou de `FullAccess`
pour toutes les actions délégables du service. Par exemple, recherchez `Database`, `ZKE`,
`ContainerApps`, `Jobs`, `Registry`, `DNS`, `Domain`, `CertificateManager`, `KMS`, `SecretsManager`
ou `ParameterStore`.

Les politiques de service n'incluent jamais les contrôles du propriétaire, comme l'émission
d'identifiants, la récupération d'un kubeconfig ou la modification de l'accès public à un
compartiment. Elles ne peuvent pas accorder de droits de facturation : seule la politique
**Billing**, utilisée par le rôle **Administrateur de la facturation**, le peut.

Pour les autorisations exactes requises par chaque service, sélectionnez **Documentation** dans le
menu de navigation de la console et ouvrez **Équipe et accès**.

## Limiter un rôle à certaines ressources

Pour un compte payant approuvé, vous pouvez limiter la lecture à certaines ressources.

1. Dans le rôle personnalisé, choisissez **Choisir des ressources précises**.
2. Sélectionnez un type de ressource, comme **Instances** ou **Volumes**.
3. Sélectionnez la ligne de la ressource que la personne peut consulter.
4. Vérifiez l'identifiant de la ressource, puis enregistrez.

Une autorisation sur tout le compte, comme `compute.read`, couvre toutes les instances. Une
autorisation limitée couvre une seule ressource, par exemple
`compute.read:instances:8db466f3-779d-4fdb-b49c-9a56d3d62a18`. Utilisez l'identifiant de la
ressource sélectionnée, et ajoutez une entrée par ressource. La personne voit ensuite cet inventaire
dans **Aperçu**.

Les droits sur l'inventaire sont en lecture seule. Si vous accordez aussi des droits de création, la
personne peut créer des ressources facturées au compte.

## Politiques gérées par le client

Un propriétaire peut copier une politique gérée par ZCP pour créer une politique gérée par le client
dans l'organisation.

1. Ouvrez **Équipe et accès**, puis l'onglet **Politiques**, et choisissez une politique comme
   **Billing**.
2. Sélectionnez **Copier la politique** et entrez un **Nom de la politique**, par exemple `Finance`.
   Commencez par une lettre. Utilisez au plus 64 lettres (A à Z, a à z), chiffres, traits d'union ou
   tirets bas.
3. Vérifiez les autorisations dans **Éditeur visuel**.
4. Sélectionnez **Vérifier les modifications**, indiquez le motif et enregistrez.

ZCP conserve la politique gérée d'origine sans la modifier.

Pour attribuer la politique :

1. Ouvrez la fiche du membre dans l'onglet **Utilisateurs**.
2. Sous **Choisir une politique pour remplacer le rôle**, sélectionnez la politique.
3. Vérifiez les autorisations que la personne obtient et celles qu'elle perd.
4. Indiquez le motif et enregistrez.

Pour modifier la politique, ouvrez-la et sélectionnez **Modifier la politique**. Pour revenir à une
sélection antérieure, choisissez **Rétablir** dans **Historique des versions**, puis vérifiez et
enregistrez. Chaque enregistrement crée une nouvelle révision.

:::caution

Une attribution copie les autorisations une seule fois. Modifier ou rétablir une politique ne change
pas les membres qui l'ont déjà. Vérifiez chaque membre concerné séparément.

:::

L'**Éditeur visuel** affiche la sélection. Les onglets **JSON** et **YAML** affichent la même
sélection sous forme de texte :

```yaml
version: 1
scope: organization
permissions:
  - 'databases.read'
  - 'databases.manage'
```

Faites vos changements dans l'**Éditeur visuel**.

## Clés, secrets et paramètres

Les résumés de rôles de l'onglet **Utilisateurs** ne comprennent pas les droits sur les clés, les
secrets et les paramètres individuels. Vérifiez ces droits sur chaque ressource, dans l'onglet de
politique de la clé ou dans l'onglet **Accès** du secret.

Pour permettre à une personne de révéler la valeur d'un secret ou d'un paramètre, ajoutez
`secrets.getValue` ou `parameters.getValue` au rôle, et accordez **Consulter** sur la ressource. La
création d'une ressource ne donne aucun accès durable à ses valeurs.

## Voir aussi

- [Utilisateurs](/fr/public-cloud/iam/users) : inviter un membre avec un rôle.
- [Vue d'ensemble IAM](/fr/public-cloud/iam/overview) : comptes, rôles et politiques.
