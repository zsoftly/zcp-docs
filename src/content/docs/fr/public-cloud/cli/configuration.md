---
title: Configuration
sidebar_position: 3
---

:::caution

L’outil en ligne de commande `zcp`, le fournisseur Terraform et l’API de l’ancienne CMP fonctionnent
seulement avec l’ancienne CMP. La nouvelle console ne les prend pas en charge. Pour lire cette page
pour l’ancienne CMP, choisissez **V1 Legacy CMP** dans le menu des versions. Consultez
[API, CLI et Terraform](/fr/public-cloud/getting-started/new-console#api-cli-et-terraform).

:::

## Configuration de la CLI

La CLI ZCP utilise un fichier de configuration YAML pour stocker les profils d'identifiants.

### Emplacement du fichier de configuration

| Plateforme   | Chemin                                                   |
| ------------ | -------------------------------------------------------- |
| Linux/macOS  | `~/.config/zcp/config.yaml`                              |
| Windows      | `%APPDATA%\zcp\config.yaml`                              |
| Personnalisé | Définissez la variable d'environnement `XDG_CONFIG_HOME` |

### Structure du fichier de configuration

```yaml
active_profile: default
profiles:
  - name: default
    bearer_token: 'your-token-here'
    api_url: 'https://api.zcp.zsoftly.ca/api'
    region: 'yow-1'
    project: 'default-9'
  - name: staging
    bearer_token: 'staging-token-here'
    api_url: 'https://api.staging.zcp.zsoftly.ca/api'
    region: 'yul-1'
    project: 'default-9'
```

:::note

**Une région et un projet sont requis pour presque toutes les commandes.** Les ressources et le
catalogue sont propres à une région/un projet. Fournissez-les avec `--region`/`--project`, les
variables `ZCP_REGION`/`ZCP_PROJECT`, ou — recommandé — des valeurs par défaut par profil
enregistrées par `zcp profile add` (qui demande une région et un projet par défaut, comme
`aws configure`). Seules les commandes de niveau compte sont exemptées : `dns`, `auth`, `profile`,
`region`, `project`, `cloud-provider`, `currency`, `billing-cycle`, `server`, `support`,
`dashboard`, `billing`, `product` et `store`.

:::

### Gestion des profils

```bash
# Add a new profile interactively
zcp profile add

# List all profiles
zcp profile list

# Switch to a different profile
zcp profile use staging

# Show the active profile
zcp profile show

# Update a profile field
zcp profile update --name default --token new-token

# Delete a profile
zcp profile delete staging
```

### Variables d'environnement

Les variables d'environnement remplacent les valeurs correspondantes du profil. Pour les jetons
Bearer, le CLI utilise d'abord `ZCP_BEARER_TOKEN`, puis un profil sélectionné avec `--profile` ou
`ZCP_PROFILE`, puis le profil actif lorsqu'aucun sélecteur n'est défini. Elles sont utiles pour les
pipelines CI/CD :

| Variable             | Description                                |
| -------------------- | ------------------------------------------ |
| `ZCP_BEARER_TOKEN`   | Jeton d'authentification                   |
| `ZCP_API_URL`        | URL de base de l'API                       |
| `ZCP_PROFILE`        | Profil à utiliser                          |
| `ZCP_PROJECT`        | Projet par défaut                          |
| `ZCP_REGION`         | Région par défaut                          |
| `ZCP_CLOUD_PROVIDER` | Fournisseur cloud par défaut               |
| `ZCP_OUTPUT`         | Format de sortie (table, json, yaml)       |
| `ZCP_DEBUG`          | Activer la sortie de débogage (true/false) |

Lorsqu'un profil est nommé par `--profile` ou `ZCP_PROFILE`, il doit exister même si
`ZCP_BEARER_TOKEN` est défini. Le CLI charge toujours le fichier de configuration pour valider un
profil explicitement sélectionné. Une configuration malformée peut donc bloquer l'authentification.

### Options globales

Ces options fonctionnent avec toutes les commandes :

| Option           | Court | Défaut  | Description                                  |
| ---------------- | ----- | ------- | -------------------------------------------- |
| `--profile`      |       |         | Profil de configuration à utiliser           |
| `--output`       | `-o`  | `table` | Format de sortie : table, json, yaml         |
| `--api-url`      |       |         | Remplacer l'URL de base de l'API             |
| `--timeout`      |       | `30`    | Délai d'expiration des requêtes, en secondes |
| `--debug`        |       | `false` | Activer la sortie de débogage vers stderr    |
| `--no-color`     |       | `false` | Désactiver les couleurs                      |
| `--pager`        |       | `false` | Acheminer la sortie tabulaire vers less      |
| `--auto-approve` | `-y`  | `false` | Ignorer les demandes de confirmation         |

Voir aussi : [Installation](/fr/public-cloud/cli/installation),
[Démarrage rapide](/fr/public-cloud/cli/quickstart)
