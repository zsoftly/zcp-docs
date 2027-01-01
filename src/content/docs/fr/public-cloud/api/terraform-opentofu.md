---
title: Fournisseur Terraform et OpenTofu
description:
  Utilisez la version 1.3.0 du fournisseur ZCP pour Terraform et l’authentification par profil CLI.
---

Le fournisseur ZCP permet à Terraform et à OpenTofu de gérer les instances, les réseaux, Kubernetes,
le DNS, le stockage et les ressources connexes de la plateforme. La version
[v1.3.0](https://github.com/zsoftly/terraform-provider-zcp/releases/tag/v1.3.0) ajoute
l’authentification par profil CLI et s’appuie sur la CLI v1.3.0.

## Installer le fournisseur

La version v1.3.0 du fournisseur est publiée dans le registre Terraform. Le registre OpenTofu
propose actuellement la version v1.2.0, de sorte que l’authentification par profil exige la version
Terraform tant qu’OpenTofu ne publie pas v1.3.0.

```hcl
# OpenTofu
terraform {
  required_providers {
    zcp = {
      source  = "registry.opentofu.org/zsoftly/zcp"
      version = "~> 1.2.0"
    }
  }
}
```

```hcl
# Terraform
terraform {
  required_providers {
    zcp = {
      source  = "registry.terraform.io/zsoftly/zcp"
      version = "~> 1.3.0"
    }
  }
}
```

## Authentification

Définissez un jeton au porteur hors du contrôle de version. Le fournisseur lit `ZCP_BEARER_TOKEN`,
`ZCP_API_URL` et `ZCP_PROJECT` dans l’environnement. `ZCP_API_URL` est facultatif et pointe par
défaut vers `https://api.zcp.zsoftly.ca` (avec les chemins `/v1`). Définissez-le seulement pour
cibler un autre point de terminaison API.

```bash
export ZCP_BEARER_TOKEN="your-token"
export ZCP_PROJECT="your-project-slug"
```

Le fournisseur v1.3.0 prend aussi en charge un profil CLI. Définissez `profile` dans le bloc du
fournisseur ou `ZCP_PROFILE` dans l’environnement. Sans sélecteur explicite, le fournisseur utilise
le profil CLI actif.

```hcl
provider "zcp" {
  profile = "dev"
}
```

Le fournisseur utilise `bearer_token` dans la configuration, puis `ZCP_BEARER_TOKEN`, puis le jeton
du profil CLI sélectionné. Un profil nommé explicitement doit exister même si un jeton de priorité
supérieure est défini. Un jeton rejeté renvoie une erreur sans essayer un autre jeton. Les valeurs
de configuration inconnues renvoient des diagnostics au lieu de se rabattre sur l’environnement ou
un profil.

Pour les paramètres de connexion, `api_url` utilise la configuration du fournisseur, `ZCP_API_URL`,
le profil sélectionné, puis la valeur publique par défaut. `default_project` utilise la
configuration du fournisseur, `ZCP_PROJECT`, puis le profil sélectionné. Un profil remplit seulement
les valeurs absentes de la configuration et des variables d’environnement.

## Mettre à niveau une configuration existante

Mettez à jour la contrainte de version du fournisseur, puis exécutez les commandes correspondantes
dans le répertoire de votre configuration :

```bash
terraform init -upgrade
terraform plan
```

```bash
tofu init -upgrade
tofu plan
```

Examinez le plan avant de l’appliquer. Les notes de migration ci-dessous indiquent les remplacements
que la version 1.0.0 propose.

## Calcul nommé et stockage racine

Les nouvelles instances exigent un forfait de calcul nommé, un forfait de stockage racine nommé et
une capacité de disque racine. Le fournisseur rejette les valeurs personnalisées de CPU, de mémoire
et de disque pour les nouvelles instances. Interrogez les valeurs de forfait disponibles pour votre
compte avec la CLI avant d’écrire votre configuration.

Fournissez les valeurs `var.*` au moyen de vos variables ou des entrées de module.

```hcl
resource "zcp_instance" "web" {
  name              = "web"
  cloud_provider    = var.cloud_provider_slug
  region            = var.region_slug
  template          = var.template_slug
  plan              = var.compute_plan_slug
  blockstorage_plan = var.root_storage_plan_slug
  root_disk_size    = 100
  billing_cycle     = "hourly"
  network           = var.network_slug
  storage_category  = var.storage_category_slug
}
```

La modification de `blockstorage_plan` ou `root_disk_size` force un remplacement. L’état existant
d’un forfait personnalisé reste lisible et supprimable, mais toute nouvelle instance ou instance de
remplacement doit utiliser des forfaits nommés.

## Migration de grappe Kubernetes

Les nouvelles grappes utilisent des forfaits fixes distincts pour les nœuds du plan de contrôle, les
nœuds de travail et le stockage racine. La taille du disque racine s’applique à chaque nœud de la
grappe.

Fournissez les valeurs `var.*` pour la configuration de votre grappe.

```hcl
resource "zcp_kubernetes_cluster" "main" {
  name               = "main"
  cloud_provider     = var.cloud_provider_slug
  region             = var.region_slug
  version            = var.kubernetes_version
  control_plane_plan = var.control_plane_plan_slug
  worker_plan        = var.worker_plan_slug
  storage_plan       = var.root_storage_plan_slug
  root_disk_size     = 100
  billing_cycle      = "hourly"
  workers            = 3
  storage_category   = var.storage_category_slug
  ssh_key            = var.ssh_key_name
}
```

L’ancien champ `plan` reste pris en charge uniquement pour l’état existant. Passer une grappe
existante aux forfaits distincts remplace la grappe, car l’API n’offre pas d’opération de mise à
jour par rôle. Examinez `terraform plan` ou `tofu plan` avant d’appliquer. La suppression d’une
grappe laisse parfois un réseau à supprimer séparément.

Le fournisseur enregistre les bornes demandées pour la mise à l’échelle automatique Kubernetes. Il
ne confirme pas une augmentation immédiate des nœuds de travail, et l’extension automatique demeure
non vérifiée.

## Planifications de sauvegarde de VM

`zcp_vm_backup_schedule` gère une politique récurrente de sauvegarde de VM, incluant l’intervalle,
le fuseau horaire, la rétention et l’état de pause.

```hcl
resource "zcp_vm_backup_schedule" "web" {
  virtual_machine = zcp_instance.web.id
  interval        = "dailyAt"
  at              = "02:00"
  timezone        = "America/Toronto"
  retention       = 7
  paused          = false
  region          = var.region_slug
}
```

Utilisez `hourly`, `dailyAt`, `weeklyOn` ou `monthlyOn`. Le fournisseur rejette `everyOtherDay`
avant d’enregistrer une politique, car la plateforme enregistre cet intervalle puis signale une
erreur.

## Autres changements de la version 1.0.0

- `zcp_volume` accepte un forfait de stockage nommé (`plan`) avec `size` pour la capacité en Go.
- Les recherches de domaines DNS parcourent les pages jusqu’à trouver le slug demandé.
- La mise à jour du champ `name` d’une instance change son nom d’hôte et redémarre une instance en
  cours d’exécution ou démarre une instance arrêtée.
- Le fournisseur ne stocke ni fichier kubeconfig ni identifiants de grappe.

Consultez le
[code source et la référence générée du fournisseur](https://github.com/zsoftly/terraform-provider-zcp)
pour le schéma complet et les formats d’importation. Voir aussi :
[Référence CLI](/fr/public-cloud/cli/reference/),
[Authentification de l’API](/fr/public-cloud/api/authentication/).
