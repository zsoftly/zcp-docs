---
title: 'Déployer OpenClaw depuis la Marketplace avec la CLI'
description:
  Démarrez un assistant IA personnel auto-hébergé OpenClaw depuis la Marketplace ZSoftly en une
  commande avec la CLI zcp, puis connectez-vous par SSH.
sidebar:
  label: 'Déployer OpenClaw (Marketplace, CLI)'
---

:::caution

**Compatibilité API CMP v1 héritée** : ce tutoriel utilise `zcp-cli` (`v1.3.1`), qui cible l'**API
CMP v1 héritée** avec un jeton au porteur généré sur `https://cloud.zcp.zsoftly.ca` (**Account** ->
**API Keys**). Voir [Installation de la CLI](/fr/public-cloud/cli/installation/).

:::

Ce tutoriel vous accompagne de la création d'un compte ZSoftly Public Cloud jusqu'à une instance
[OpenClaw](https://openclaw.ai) prête à l'emploi, un assistant IA personnel auto-hébergé compatible
avec WhatsApp, Telegram, Slack et Discord. OpenClaw est distribué comme image **Marketplace**
préinstallée, et chaque étape s'exécute depuis le terminal avec la CLI `zcp`.

Prévoyez environ 10 minutes (surtout le démarrage de la VM).

:::note

Les slugs ci-dessous (région `yow-1`, projet `default-9`, modèle OpenClaw, forfaits) sont des
**exemples d'un compte**. Utilisez les commandes `list` affichées pour obtenir les valeurs exactes
de votre compte. OpenClaw est publié dans **YOW et YUL**.

:::

## Avant de commencer

- Un compte ZSoftly Public Cloud ([s'inscrire](/fr/public-cloud/getting-started/account-signup/)).
- Un terminal muni d'un client SSH.
- Une paire de clés SSH (créée à l'étape 4 si vous n'en avez pas).
- Une clé API de fournisseur de modèle (par exemple OpenAI ou Anthropic) pour l'étape de
  configuration finale.

## Étape 1 : installer la CLI

```bash
# macOS and Linux
curl -fsSL https://raw.githubusercontent.com/zsoftly/zcp-cli/main/scripts/install.sh | bash
```

```powershell
# Windows (PowerShell)
irm https://raw.githubusercontent.com/zsoftly/zcp-cli/main/scripts/install.ps1 | iex
```

Confirmez avec `zcp version`. Voir le
[guide d'installation de la CLI](/fr/public-cloud/cli/installation/).

## Étape 2 : s'authentifier

1. Dans `https://cloud.zcp.zsoftly.ca`, ouvrez **Account** -> **API Keys** et créez un jeton au
   porteur hérité.
2. Créez un profil CLI et collez le jeton à l'invite :

```bash
zcp profile add default
zcp auth validate
```

![zcp auth validate confirmant la validité des identifiants](../../../../assets/deploy-openclaw-marketplace-cli/01-auth-validate.webp)

:::note

Exportez votre région et votre projet pour éviter de répéter `--region` et `--project` :

```bash
export ZCP_REGION=yow-1        # see: zcp region list
export ZCP_PROJECT=default-9   # see: zcp project list
```

:::

## Étape 3 : trouver le modèle OpenClaw

```bash
zcp template list --region yow-1 | grep -i openclaw
```

![zcp template list affichant le modèle OpenClaw](../../../../assets/deploy-openclaw-marketplace-cli/02-template-openclaw.webp)

Relevez le **SLUG** (par exemple `zmi-openclaw-202668-ubuntu2404-100`), ainsi que vos slugs de
projet, forfait de calcul, forfait réseau, forfait de stockage racine et catégorie de stockage :

```bash
zcp project list
zcp plan vm --region yow-1
zcp plan network --region yow-1
zcp plan storage --region yow-1
```

## Étape 4 : ajouter votre clé SSH

```bash
ssh-keygen -t ed25519 -C "you@example.ca"

zcp ssh-key import \
  --name my-key \
  --key-file ~/.ssh/id_ed25519.pub \
  --project default-9 \
  --region yow-1

zcp ssh-key list
```

![zcp ssh-key list affichant la clé importée](../../../../assets/deploy-openclaw-marketplace-cli/03-sshkey-list.webp)

## Étape 5 : déployer OpenClaw

```bash
zcp instance create \
  --name openclaw \
  --project default-9 \
  --region yow-1 \
  --template zmi-openclaw-202668-ubuntu2404-100 \
  --plan ci1cl \
  --blockstorage-plan b1g1 \
  --root-disk-size 40 \
  --billing-cycle hourly \
  --network-type Isolated \
  --network-plan pnet-yow \
  --storage-category nvme \
  --ssh-key my-key \
  --wait
```

![zcp instance create déployant le modèle OpenClaw](../../../../assets/deploy-openclaw-marketplace-cli/04-instance-create.webp)

## Étape 6 : trouver l'IP publique et ouvrir SSH

```bash
zcp instance get openclaw
zcp ip list
```

![zcp instance get affichant la VM OpenClaw active](../../../../assets/deploy-openclaw-marketplace-cli/05-instance-get.webp)

![zcp ip list affichant l'IP publique source-NAT](../../../../assets/deploy-openclaw-marketplace-cli/06-ip-list.webp)

Ouvrez le port TCP `22` en remplaçant `<ip-slug>` par le slug affiché par `zcp ip list` :

```bash
zcp firewall create --ip <ip-slug> --protocol tcp --cidr 0.0.0.0/0 --start-port 22 --end-port 22
zcp portforward create --instance openclaw --ip <ip-slug> --protocol tcp \
  --public-port 22 --public-end-port 22 --private-port 22 --private-end-port 22
```

## Étape 7 : se connecter et vérifier OpenClaw

```bash
ssh -i ~/.ssh/id_ed25519 ubuntu@<public-ip>
openclaw --version
```

![Session SSH affichant openclaw --version](../../../../assets/deploy-openclaw-marketplace-cli/07-ssh-openclaw-version.webp)

## Étape 8 : configurer l'assistant

Lancez la configuration guidée sur la VM, puis démarrez une session de discussion ou la passerelle
authentifiée :

```bash
openclaw configure
openclaw chat
openclaw gateway --port 8080 --bind lan --auth token
```

:::caution

OpenClaw se connecte à votre fournisseur de modèles et à vos comptes de messagerie. Protégez
toujours la passerelle avec un mode d'authentification (jamais `none` sur une IP publique) et
n'ouvrez que les ports nécessaires.

:::

## Nettoyage

Supprimez la VM lorsque vous avez terminé afin d'arrêter la facturation horaire :

```bash
zcp instance delete openclaw
```

## Prochaines étapes

- [Déployer un VPS avec Dokploy (CLI)](/fr/tutorials/deploy-vps-dokploy-cli/)
- [Référence CLI](/fr/public-cloud/cli/reference/)
- [Connexion par SSH](/fr/public-cloud/compute/connect-ssh/)
- [Redirection de ports](/fr/public-cloud/compute/settings/port-forwarding/)
- [Documentation OpenClaw](https://docs.openclaw.ai/start/getting-started)
