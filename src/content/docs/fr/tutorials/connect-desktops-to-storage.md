---
title: 'Connecter vos bureaux Ubuntu au stockage privé sur ZCP'
description:
  Montez le partage de fichiers privé issu de Déployer un stockage partagé privé sur votre bureau
  employé Ubuntu par SSH avant de remettre les identifiants RDP, afin que les fichiers de
  l'entreprise persistent indépendamment de chaque VM de bureau.
sidebar:
  label: 'Connecter les bureaux au stockage (CLI)'
---

Montez le partage de fichiers de
[Déployer un stockage partagé privé](/fr/tutorials/deploy-private-shared-storage/) sur le bureau de
[Déployer des bureaux Ubuntu pour les employés](/fr/tutorials/deploy-ubuntu-employee-desktops/) au
moment du provisionnement, avant que l'employé reçoive ses identifiants RDP. L'employé obtient un
espace partagé persistant qui survit aux reconstructions de VM, sans manipulation manuelle.

Prévoyez environ 10 minutes par bureau.

:::note

Par défaut, ce partage est commun à toute l'équipe : le compte employé de chaque bureau obtient le
même UID, ce qui partage la propriété des fichiers. Si votre organisation exige une propriété
distincte par employé, configurez-la dans
[Attribuer à ce bureau une identité unique pour le stockage partagé](/fr/tutorials/deploy-ubuntu-employee-desktops/#attribuer-à-ce-bureau-une-identité-unique-pour-le-stockage-partagé)
avant la première connexion de l'employé. Un UID unique empêche l'écrasement ou la suppression des
fichiers d'autrui, mais les permissions par défaut (`1777`, fichiers créés en `0644`) laissent les
fichiers lisibles par tout membre ayant accès au partage.

:::

## Avant de commencer

- [Déployer un stockage partagé privé sur ZCP](/fr/tutorials/deploy-private-shared-storage/) terminé
  avec un partage NFS joignable sur le niveau réseau et l'IP de niveau de la VM de stockage notée
  dans le résumé du script.
- [Déployer des bureaux Ubuntu pour les employés sur ZCP](/fr/tutorials/deploy-ubuntu-employee-desktops/)
  terminé avec le compte employé créé par cloud-init.
- Accès SSH actif vers le bureau en tant que `ubuntu` avec la clé utilisée lors du tutoriel de
  bureau.
- CLI `zcp` installée et authentifiée (`zcp auth validate`) et `jq` installé pour résoudre l'IP
  publique du bureau depuis `--desktop-name`.
- L'employé ne possède pas encore ses identifiants RDP. Exécutez ce script tant que l'accès est
  uniquement SSH.

:::note

Ce script exige un interpréteur Bash (natif sur macOS et Linux; utilisez WSL ou Git Bash sur
Windows).

:::

## Exécuter le script

Le script `zcp/connect-desktop-to-storage.sh` du dépôt
[zsoftly/tools](https://github.com/zsoftly/tools) vérifie le compte employé, installe le client NFS,
monte le partage et ajoute l'entrée persistante dans `/etc/fstab` :

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/zsoftly/tools/main/zcp/connect-desktop-to-storage.sh) \
  --desktop-name jane-doe-desktop --storage-tier-ip <storage-vm-tier-ip> --username janedoe \
  --region yul-1 --project default-9
```

Le script lit `ZCP_REGION` et `ZCP_PROJECT` dans votre environnement si ces variables sont
exportées; sinon, passez `--region` et `--project`.

| Option              | Rôle                                                                   | Défaut / exigence               |
| ------------------- | ---------------------------------------------------------------------- | ------------------------------- |
| `--desktop-name`    | Nom de la VM de bureau issue du tutoriel des bureaux                   | Requis                          |
| `--storage-tier-ip` | IP de niveau de la VM de stockage issue du résumé du tutoriel stockage | Requis                          |
| `--username`        | Identifiant Linux de l'employé sur le bureau                           | Requis                          |
| `--share-name`      | Nom du répertoire de partage NFS                                       | `company-share`                 |
| `--region`          | Slug de région `zcp`                                                   | Requis (option ou variable env) |
| `--project`         | Slug de projet `zcp`                                                   | Requis (option ou variable env) |

`--storage-tier-ip` n'est pas découvert automatiquement. `--share-name` doit correspondre au
`--share-name` de la VM de stockage (`company-share` par défaut).

:::note

Aucune option de mot de passe n'est requise. Le script s'exécute via votre accès administrateur SSH
`ubuntu` et vérifie l'écriture en tant qu'employé avec `sudo -u <username>`.

:::

## Ce que fait le script

### Confirme l'existence du compte employé

Le script se connecte en SSH en tant que `ubuntu` et vérifie que `--username` existe sur la VM.

### Installe le client NFS

`nfs-common` n'est pas installé par défaut sur le modèle `ubuntukde`, comme lors de la vérification
de
[Vérifier depuis un client du maillage](/fr/tutorials/deploy-private-shared-storage/#vérifier-depuis-un-client-du-maillage) :

```bash
sudo apt-get update && sudo apt-get install -y nfs-common
```

### Monte le partage

```bash
sudo mkdir -p /mnt/company-share
sudo mount -t nfs <storage-vm-tier-ip>:/srv/nfs/company-share /mnt/company-share
```

NFS applique les permissions par numéro UID brut et non par nom d'utilisateur. La propriété d'un
fichier dépend de l'utilisateur qui l'écrit. Vous pouvez vérifier le comportement UID brut sur le
serveur de stockage :

```bash
ssh ubuntu@<storage-vm-public-ip>

ls -la /srv/nfs/company-share/
```

### Vérifie le montage en tant qu'employé

Le script bascule sous l'identité de l'employé avec `sudo -u <username>`, écrit un fichier de test
unique, le relit puis le supprime. Pour reproduire cette vérification manuellement par SSH :

```bash
df -h /mnt/company-share
sudo -u janedoe sh -c 'echo "hello from desktop" > /mnt/company-share/from-desktop.txt'
cat /mnt/company-share/from-desktop.txt
ls -la /mnt/company-share/
```

### Ajoute l'entrée fstab persistante

Pour que le montage survive aux redémarrages, le script ajoute cette ligne dans `/etc/fstab` :

```text
<storage-vm-tier-ip>:/srv/nfs/company-share /mnt/company-share nfs defaults,noatime,nofail,_netdev 0 0
```

`nofail` évite de bloquer le démarrage si la VM de stockage est brièvement injoignable et `_netdev`
demande à systemd d'attendre le réseau avant de monter le partage. Réexécuter le script sur le même
bureau est sans danger; pour changer de serveur de stockage, démontez d'abord avec
`sudo umount /mnt/company-share`.

## Confirmer dans Dolphin avant la remise

Connectez-vous une fois en RDP avec le mot de passe du bureau et vérifiez que le partage apparaît
dans Dolphin sous **Emplacements -> Distant** avant de transmettre les identifiants à l'employé.

## Répéter pour chaque bureau

Relancez le script pour chaque nouveau bureau avec son propre `--desktop-name` et `--username`.

## Nettoyage

Exécutez par SSH (non depuis une session RDP) :

```bash
sudo umount /mnt/company-share
```

Retirez l'entrée `fstab` uniquement lors de la suppression d'un bureau de test :

```bash
sudo sed -i '\#/mnt/company-share#d' /etc/fstab
```

## Dépannage : ajouter le stockage à un bureau déjà utilisé

Si une connexion RDP a eu lieu avant l'attribution d'un UID unique dans
[Attribuer à ce bureau une identité unique pour le stockage partagé](/fr/tutorials/deploy-ubuntu-employee-desktops/#attribuer-à-ce-bureau-une-identité-unique-pour-le-stockage-partagé),
`usermod` échoue tant que la session de l'employé reste active sur le serveur (fermer la fenêtre RDP
ne termine pas la session). Terminez la session par SSH en tant que `ubuntu` :

```bash
ssh ubuntu@<desktop-vm-public-ip>

sudo loginctl terminate-user janedoe
pgrep -u janedoe || echo "no processes left"
```

Une fois tous les processus terminés, réexécutez `usermod`/`groupmod`/`chown`. Pour les fichiers
déjà écrits sur le partage NFS sous l'ancien UID, `root_squash` bloque `chown` depuis le client;
exécutez `chown` directement sur la **VM de stockage** :

```bash
ssh ubuntu@<storage-vm-public-ip>

sudo chown 2001:2001 /srv/nfs/company-share/notes.txt
```

## Prochaines étapes

- [Déployer un stockage partagé privé](/fr/tutorials/deploy-private-shared-storage/)
- [Déployer des bureaux Ubuntu pour les employés](/fr/tutorials/deploy-ubuntu-employee-desktops/)
- [Référence CLI](/fr/public-cloud/cli/reference/)
- [Vue d'ensemble des tutoriels](/fr/tutorials/)
