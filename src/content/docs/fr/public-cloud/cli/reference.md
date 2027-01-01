---
title: Référence CLI
sidebar_position: 4
---

:::caution

**Compatibilité API CMP v1 héritée** : `zcp-cli` (`v1.3.1`, 46 commandes) et
`terraform-provider-zcp` (`v1.3.1`, 47 ressources / 14 sources de données) ciblent actuellement
l'**API CMP v1 héritée** avec des jetons au porteur générés sur `https://cloud.zcp.zsoftly.ca`
(**Compte** -> **Clés API**). Ils ne prennent **pas** encore en charge les routes Core v2 `/v1/*`,
les jetons personnels Core v2 (`zcp_pat_*`), les bases de données gérées, Conteneurs, le registraire
de domaines, Certificats, KMS, Secrets, le magasin de paramètres ni IAM/Étiquettes Core v2. Pour
l'automatisation Core v2, utilisez l'[API REST Core v2](https://api.zcp.zsoftly.ca/v1/docs?lang=fr)
ou le [SDK TypeScript expérimental](/fr/public-cloud/api/sdks-and-mcp/).

:::

Référence complète des commandes de la CLI ZCP (`v1.3.1`, 46 commandes).

Le code source et les versions se trouvent dans le
[dépôt de la CLI ZCP sur GitHub](https://github.com/zsoftly/zcp-cli).

:::note

Presque toutes les commandes exigent une **région** et un **projet** (les ressources et le catalogue
sont propres à une région/un projet). Définissez-les une fois avec `zcp profile add` (qui enregistre
une région et un projet par défaut, comme `aws configure`), ou passez `--region`/`--project` ou les
variables `ZCP_REGION`/`ZCP_PROJECT`. Les exemples ci-dessous supposent une valeur par défaut
configurée. Les commandes de niveau compte (`dns`, `auth`, `profile`, `region`, `project`,
`cloud-provider`, `currency`, `billing-cycle`, `server`, `billing`/`support`/`dashboard`, ainsi que
les commandes IAM `sub-user`/`role`/`permission`) sont exemptées. Voir
[Configuration](/fr/public-cloud/cli/configuration).

:::

---

### Commandes de base

| Commande                 | Description                                                 |
| ------------------------ | ----------------------------------------------------------- |
| `zcp version`            | Afficher la version de la CLI                               |
| `zcp completion <shell>` | Générer les complétions shell (bash\|zsh\|fish\|powershell) |
| `zcp auth validate`      | Valider le jeton d'authentification                         |

### Gestion des profils

| Commande                         | Description                              |
| -------------------------------- | ---------------------------------------- |
| `zcp profile add`                | Ajouter un nouveau profil d'identifiants |
| `zcp profile list`               | Lister tous les profils                  |
| `zcp profile show`               | Afficher le profil actif                 |
| `zcp profile use <name>`         | Passer à un profil                       |
| `zcp profile update`             | Mettre à jour les champs d'un profil     |
| `zcp profile delete <name>`      | Supprimer un profil                      |
| `zcp profile rename <old> <new>` | Renommer un profil                       |

### Calcul : instances

| Commande                      | Description                        |
| ----------------------------- | ---------------------------------- |
| `zcp instance list`           | Lister les instances               |
| `zcp instance get <name>`     | Obtenir les détails d'une instance |
| `zcp instance create`         | Créer une instance                 |
| `zcp instance delete <name>`  | Supprimer une instance             |
| `zcp instance start <name>`   | Démarrer une instance arrêtée      |
| `zcp instance stop <name>`    | Éteindre une instance              |
| `zcp instance reboot <name>`  | Redémarrer une instance            |
| `zcp instance console <name>` | Obtenir l'URL de console           |

#### Dimensionnement du disque racine

Les forfaits couvrent seulement le calcul; vous choisissez donc le disque racine séparément à la
création d'une instance. La CLI v1.0.0 et les versions ultérieures exigent `--blockstorage-plan`,
`--root-disk-size` et `--storage-category` pour une nouvelle instance. La CLI n'accepte plus de
sélections personnalisées de CPU, mémoire ou disque. Choisissez un forfait de calcul nommé.

```bash
zcp instance create --name my-vm \
  --template "<template-slug>" --plan "<compute-plan-slug>" \
  --blockstorage-plan "<root-storage-plan-slug>" --root-disk-size 100 \
  --network-plan "<network-plan-slug>" --storage-category "<storage-category-slug>" \
  --billing-cycle hourly
```

- `--blockstorage-plan` : le slug du niveau de stockage racine. Listez les niveaux avec
  `zcp plan storage`.
- `--root-disk-size` : la taille du disque racine en Go pour ce niveau.

La CLI attend des slugs, pas des noms affichés. Listez les slugs de calcul, de stockage et de réseau
avec `zcp plan vm`, `zcp plan storage` et `zcp plan network`, et les catégories de stockage avec
`zcp storage-category list`.

Renommer une instance modifie son nom d'hôte. La plateforme peut redémarrer une instance active ou
démarrer une instance arrêtée pour appliquer ce changement.

### Calcul : Kubernetes

| Commande                        | Description                           |
| ------------------------------- | ------------------------------------- |
| `zcp kubernetes list`           | Lister les clusters                   |
| `zcp kubernetes create`         | Créer un cluster                      |
| `zcp kubernetes start <name>`   | Démarrer un cluster arrêté            |
| `zcp kubernetes stop <name>`    | Arrêter un cluster                    |
| `zcp kubernetes upgrade <name>` | Mettre à niveau la version Kubernetes |

#### Forfaits de cluster Kubernetes

La CLI v1.0.0 et les versions ultérieures exigent des forfaits fixes distincts pour le plan de
contrôle, les nœuds de travail et le stockage racine. Le forfait de stockage racine et
`--root-disk-size` s'appliquent à chaque nœud. Utilisez `zcp plan kubernetes` et `zcp plan storage`
pour obtenir les valeurs dans la région choisie.

```bash
zcp kubernetes create --name my-cluster --version "<kubernetes-version>" \
  --control-plane-plan "<control-plane-plan-slug>" \
  --worker-plan "<worker-plan-slug>" --storage-plan "<root-storage-plan-slug>" \
  --root-disk-size 100 --storage-category "<storage-category-slug>" \
  --workers 3 --ssh-key "<ssh-key-name>" --billing-cycle hourly
```

La commande `zcp kubernetes scale --enable-autoscaling` soumet les bornes demandées mais ne confirme
pas l'ajout immédiat d'un nœud. Vérifiez l'état du cluster après la demande.

### Stockage : volumes

| Commande                   | Description                         |
| -------------------------- | ----------------------------------- |
| `zcp volume list`          | Lister les volumes de stockage bloc |
| `zcp volume create`        | Créer un volume                     |
| `zcp volume delete <name>` | Supprimer un volume                 |

Créez un volume dans un niveau de stockage nommé avec une capacité positive en Go :

```bash
zcp volume create --name data-volume --plan "<storage-plan-slug>" --size 100 \
  --storage-category "<storage-category-slug>" --billing-cycle hourly
```

### Stockage : instantanés

| Commande               | Description                      |
| ---------------------- | -------------------------------- |
| `zcp snapshot list`    | Lister les instantanés de volume |
| `zcp vm-snapshot list` | Lister les instantanés de VM     |

### Stockage : planifications de sauvegarde de VM

`zcp vm-backup schedule` crée et gère les politiques récurrentes de sauvegarde de VM. Les politiques
prennent en charge les intervalles horaires, quotidiens, hebdomadaires et mensuels, les fuseaux
horaires IANA, le nombre de versions conservées et l'état en pause.

```bash
zcp vm-backup schedule create my-vm --name nightly --interval dailyAt \
  --at 01:00 --timezone America/Toronto --retention 7
zcp vm-backup schedule pause "<schedule-id>"
zcp vm-backup schedule resume "<schedule-id>"
```

N'utilisez pas `everyOtherDay`. La plateforme peut enregistrer la politique puis renvoyer une
erreur. Si cela se produit, listez les planifications et supprimez toute politique non voulue avant
de réessayer.

### Stockage : stockage objet

| Commande                           | Description                              |
| ---------------------------------- | ---------------------------------------- |
| `zcp object-storage list`          | Lister les instances de stockage objet   |
| `zcp object-storage create`        | Créer une instance de stockage objet     |
| `zcp object-storage delete <name>` | Supprimer une instance de stockage objet |

### Réseau : VPC

| Commande                | Description      |
| ----------------------- | ---------------- |
| `zcp vpc list`          | Lister les VPC   |
| `zcp vpc create`        | Créer un VPC     |
| `zcp vpc delete <name>` | Supprimer un VPC |

### Réseau : réseaux

| Commande             | Description        |
| -------------------- | ------------------ |
| `zcp network list`   | Lister les réseaux |
| `zcp network create` | Créer un réseau    |

### Réseau : ACL réseau

| Commande                                                    | Description                        |
| ----------------------------------------------------------- | ---------------------------------- |
| `zcp acl list <vpc-slug>`                                   | Lister les ACL réseau d'un VPC     |
| `zcp acl create <vpc-slug>`                                 | Créer une ACL réseau               |
| `zcp acl delete <vpc-slug> <acl-name-or-id>`                | Supprimer une ACL réseau           |
| `zcp acl rules <vpc-slug> <acl-name-or-id>`                 | Lister les règles d'une ACL réseau |
| `zcp acl create-rule <vpc-slug> <acl-name-or-id>`           | Ajouter une règle à une ACL réseau |
| `zcp acl update-rule <vpc-slug> <acl-name-or-id> <rule-id>` | Modifier une règle d'ACL réseau    |
| `zcp acl delete-rule <vpc-slug> <acl-name-or-id> <rule-id>` | Supprimer une règle d'ACL réseau   |

#### Paginer les listes de règles ACL

`zcp acl rules` récupère toutes les pages de l'API par défaut. Les options de pagination suivantes
sont disponibles depuis la v0.0.31 :

| Option                     | Description                                                                                            |
| -------------------------- | ------------------------------------------------------------------------------------------------------ |
| `--max-items <count>`      | Retourner au plus `<count>` règles. S'il reste des règles, la réponse inclut un jeton de continuation. |
| `--starting-token <token>` | Reprendre une liste précédente à partir de son jeton de continuation.                                  |
| `--page-size <count>`      | Définir le nombre de règles demandées par appel API, sans plafonner le total.                          |
| `--no-paginate`            | Demander une seule page API. Incompatible avec les autres options de pagination.                       |

Utilisez un jeton de continuation uniquement avec le même VPC et la même ACL. Avec la sortie
tabulaire par défaut, le jeton est écrit sur la sortie d'erreur standard. Avec `-o json` ou
`-o yaml`, une liste utilisant `--max-items`, `--starting-token` ou `--no-paginate` renvoie un objet
contenant `rules` et, s'il reste des règles, `next_token`.

```bash
zcp acl rules my-vpc web-acl --max-items 25
zcp acl rules my-vpc web-acl --starting-token '<next-token>'
zcp acl rules my-vpc web-acl --page-size 50
zcp acl rules my-vpc web-acl --no-paginate
```

### Réseau : pare-feu

| Commande                   | Description                     |
| -------------------------- | ------------------------------- |
| `zcp firewall list`        | Lister les règles de pare-feu   |
| `zcp firewall create`      | Créer une règle de pare-feu     |
| `zcp firewall delete <id>` | Supprimer une règle de pare-feu |

### Réseau : équilibreur de charge

| Commande                  | Description                       |
| ------------------------- | --------------------------------- |
| `zcp loadbalancer list`   | Lister les équilibreurs de charge |
| `zcp loadbalancer create` | Créer un équilibreur de charge    |

### Réseau : DNS

De niveau compte. Aucun `--region`/`--project` requis, sauf pour `zcp dns create`, qui reçoit
`--project`. Voir [Gérer le DNS avec la CLI](/fr/public-cloud/dns/cli).

| Commande                  | Description                                        |
| ------------------------- | -------------------------------------------------- |
| `zcp dns list`            | Lister les domaines DNS                            |
| `zcp dns create`          | Ajouter un domaine                                 |
| `zcp dns show <domain>`   | Afficher un domaine et ses enregistrements         |
| `zcp dns record-create`   | Ajouter un enregistrement par nom, type et contenu |
| `zcp dns record-delete`   | Supprimer un ensemble par nom et type              |
| `zcp dns delete <domain>` | Retirer un domaine                                 |

### Réseau : adresses IP

| Commande              | Description                       |
| --------------------- | --------------------------------- |
| `zcp ip list`         | Lister les adresses IP publiques  |
| `zcp ip acquire`      | Acquérir une nouvelle IP publique |
| `zcp ip release <id>` | Libérer une IP publique           |

### Compte

| Commande             | Description                         |
| -------------------- | ----------------------------------- |
| `zcp project list`   | Lister les projets                  |
| `zcp project create` | Créer un projet                     |
| `zcp billing list`   | Afficher le sommaire de facturation |

### Identité et accès (IAM)

De niveau compte. Aucun `--region`/`--project` requis. Voir
[Rôles et permissions](/fr/public-cloud/iam/roles) et [Utilisateurs](/fr/public-cloud/iam/users)
pour le modèle et le catalogue complet des permissions.

| Commande                           | Description                                                                          |
| ---------------------------------- | ------------------------------------------------------------------------------------ |
| `zcp permission list`              | Lister le catalogue des permissions (filtrer avec `--category`)                      |
| `zcp role list`                    | Lister les rôles                                                                     |
| `zcp role get <slug>`              | Afficher un rôle avec ses permissions et ses utilisateurs                            |
| `zcp role create`                  | Créer un rôle (`--name`, `--permission <slug>` répétable)                            |
| `zcp role update <slug>`           | Modifier un rôle (`--permission` **remplace** l'ensemble)                            |
| `zcp role delete <slug>`           | Supprimer un rôle                                                                    |
| `zcp sub-user list`                | Lister les sous-utilisateurs (filtres `--role`, `--blocked`)                         |
| `zcp sub-user create`              | Créer un sous-utilisateur (`--name`, `--email`, `--password`, `--role`, `--project`) |
| `zcp sub-user update <id\|email>`  | Modifier le nom, le courriel, le rôle ou les projets                                 |
| `zcp sub-user block <id\|email>`   | Bloquer un sous-utilisateur (révoquer l'accès sans le supprimer)                     |
| `zcp sub-user unblock <id\|email>` | Débloquer un sous-utilisateur                                                        |
| `zcp sub-user delete <id\|email>`  | Supprimer un sous-utilisateur                                                        |

Pour la référence complète des commandes et options, consultez le
[dépôt GitHub](https://github.com/zsoftly/zcp-cli).
