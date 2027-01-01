---
title: Démarrage rapide de la CLI
sidebar_position: 2
---

## Démarrage rapide de la CLI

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

Authentifiez-vous sur l'API CMP v1 héritée et gérez vos ressources IaaS v1 depuis le terminal.

Ce démarrage rapide utilise la CLI v1.3.1. Installez ou mettez à niveau avec le
[guide d'installation](/fr/public-cloud/cli/installation).

### Étape 1 : S'authentifier

```bash
zcp profile add
```

Vous serez invité à fournir :

- **Nom du profil** (par exemple, `default`)
- **Jeton Bearer** : obtenez-le dans le portail CMP v1 hérité sur `https://cloud.zcp.zsoftly.ca`
  sous **Account** -> **API Keys** (les jetons Core v2 `zcp_pat_*` ne sont pas acceptés par
  `zcp-cli`)
- **URL de l'API** : conservez l'URL par défaut de l'API CMP v1 héritée
- **Région par défaut** (par exemple, `yow-1`) et **projet par défaut** (par exemple, `default-9`)

La région et le projet par défaut sont enregistrés dans le profil et utilisés par toutes les
commandes liées à une région ou à un projet, donc vous n'avez pas à passer `--region`/`--project` à
chaque fois (comme `aws configure`).

Vérifiez l'authentification :

```bash
zcp auth validate
```

:::note

Presque toutes les commandes exigent une région et un projet. Les valeurs par défaut du profil
ci-dessus suffisent. Vous pouvez aussi les remplacer par commande avec `--region`/`--project` ou
`ZCP_REGION`/`ZCP_PROJECT`. Seules les commandes de niveau compte (`dns`, `auth`, `profile`,
`region`, `project`, `cloud-provider`, `currency`, `billing-cycle`, `server`,
`billing`/`support`/`dashboard`) sont exemptées.

:::

### Étape 2 : Explorer

```bash
# List available regions
zcp region list

# List available plans
zcp plan vm
zcp plan storage
zcp plan network
zcp storage-category list

# List your projects
zcp project list
```

### Étape 3 : Créer une VM

```bash
# List available templates (OS images)
zcp template list --region yow-1

# Create an instance
zcp instance create \
  --name my-server \
  --template "<template-slug>" \
  --plan "<compute-plan-slug>" \
  --blockstorage-plan "<root-storage-plan-slug>" \
  --root-disk-size 100 \
  --network-plan "<network-plan-slug>" \
  --storage-category "<storage-category-slug>" \
  --billing-cycle hourly
```

:::note

Les plans couvrent seulement le CPU et la mémoire. La CLI v1.0.0 et les versions ultérieures exigent
`--blockstorage-plan` (le plan de stockage racine) et `--root-disk-size` (en Go). Affichez les
valeurs de la région choisie avec `zcp plan vm`, `zcp plan storage`, `zcp plan network` et
`zcp storage-category list`.

Remplacez chaque espace réservé entre guillemets par un slug de votre compte. Donnez à
`--root-disk-size` une valeur au moins égale à la taille minimale du modèle. `--network-plan` crée
un réseau isolé. Prenez son slug dans `zcp plan network`.

:::

### Étape 4 : La gérer

```bash
# List your instances
zcp instance list

# Get instance details
zcp instance get my-server

# Power off
zcp instance stop my-server

# Reboot
zcp instance reboot my-server

# Delete
zcp instance delete my-server
```

### Formats de sortie

```bash
# JSON output (great for scripting)
zcp instance list --output json

# YAML output
zcp instance list --output yaml

# Pipe to jq
zcp instance list -o json | jq '.[].name'
```

### Utilisation CI/CD

```bash
# Use environment variables with no config file (legacy CMP v1 bearer token)
export ZCP_BEARER_TOKEN="your-legacy-v1-token"
export ZCP_PROJECT="default"

zcp instance list -o json
```

Voir aussi : [Configuration](/fr/public-cloud/cli/configuration),
[Référence CLI](/fr/public-cloud/cli/reference)
