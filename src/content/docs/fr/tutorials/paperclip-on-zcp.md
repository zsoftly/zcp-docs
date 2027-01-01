---
title: Déployer Paperclip sur ZCP
description:
  Déployez un espace de travail Paperclip privé sur ZCP, accédez-y par tunnel SSH, connectez un
  fournisseur d'IA et testez la sauvegarde et la restauration de ses données.
sidebar:
  label: Déployer Paperclip
---

Paperclip est un espace de travail auto-hébergé pour organiser des agents d'IA et leurs tâches. Ce
tutoriel explique comment déployer l'image Marketplace Paperclip depuis la console ZCP, garder son
tableau de bord privé, connecter un fournisseur et vérifier la restauration des données.

:::note

Si l'image Paperclip n'apparaît pas dans la console, ouvrez un
[billet de soutien](/fr/public-cloud/support/).

:::

## Avant de commencer

Vous avez besoin de :

- Un accès à la console ZCP sur `https://console.zcp.zsoftly.ca`, avec la permission de créer des
  instances et des règles réseau
- Un type d'instance et un disque racine dimensionnés selon vos besoins
- Une paire de clés SSH sur votre poste de travail
- Un abonnement ou une clé API de fournisseur d'IA approuvé pour exécuter un agent

Les essais d'acceptation ont utilisé 4 vCPU, 8 Go de mémoire vive et un système de fichiers racine
de 116 Go (mesure historique et non recommandation minimale). L'image préparée inclut `jq` pour la
vérification de restauration.

Paperclip utilise SSH pour l'administration et l'accès navigateur. Restreignez SSH à votre adresse
IP publique actuelle. N'exposez pas le port 3100 sur Internet.

## Déployer l'instance

1. Si le compte n'a pas encore de paire de clés, ouvrez **Clés SSH**, saisissez un nom, collez votre
   clé publique et cliquez sur **Importer une paire de clés**.
2. Ouvrez la fiche Paperclip dans la **Marketplace** et sélectionnez **Déployer Paperclip**, ou
   ouvrez **Calcul** -> **Créer une instance** et choisissez Paperclip sous **Applications
   Marketplace**.
3. Sur la page **Lancer une instance**, entrez un nom sous **Nom et étiquettes**.
4. Choisissez votre **Type d'instance**, votre **Paire de clés** et votre **Réseau**.
5. Sous **Configurer le stockage**, choisissez le **Niveau de disque racine** et la taille en Gio.
6. Vérifiez le **Résumé** et sélectionnez **Lancer l'instance**. Attendez l'état **En cours
   d'exécution**.

Ouvrez SSH vers l'instance selon son réseau :

- **Réseau isolé** : ouvrez **Accès public** -> **Gérer les règles** sur l'**IP publique par
  défaut**, ajoutez une **Redirection de ports** vers le port privé `22`, cochez **Ouvrir aussi le
  pare-feu pour ce port**, choisissez `TCP` et saisissez votre IP publique en `/32`.
- **Niveau VPC** : ouvrez **Accès public** -> **Gérer les règles** sur une IP publique du VPC,
  ajoutez une **Redirection de ports** vers le niveau VPC et l'instance sur le port privé `22`, puis
  ajoutez une règle entrante dans l'ACL réseau du VPC autorisant TCP `22` depuis votre `/32`.

## Vérifier le premier démarrage

Connectez-vous à l'instance :

```bash
ssh -i '<private-key-path>' -p '<public-ssh-port>' ubuntu@'<vm-public-ip>'
```

Vérifiez le service et son point de terminaison de santé local :

```bash
cd /opt/paperclip
sudo docker compose ps
curl -fsS --max-time 10 http://127.0.0.1:3100/api/health
sudo test -f /opt/paperclip/.first-boot-done && echo "First boot completed"
df -h /
```

Le conteneur `paperclip` doit être actif, écouter uniquement sur `127.0.0.1:3100` et renvoyer
`"status":"ok"`. En cas de retard, consultez les journaux avant de modifier quoi que ce soit :

```bash
sudo journalctl -u paperclip-first-boot.service -n 160 --no-pager
cd /opt/paperclip && sudo docker compose logs --tail=120
```

## Ouvrir le tableau de bord en privé

Exécutez cette commande sur votre poste et gardez-la ouverte :

```bash
ssh -i '<private-key-path>' -p '<public-ssh-port>' -o IdentitiesOnly=yes \
  -o ExitOnForwardFailure=yes -N \
  -L 127.0.0.1:3100:127.0.0.1:3100 ubuntu@'<vm-public-ip>'
```

Ouvrez `http://localhost:3100` dans une fenêtre de navigation privée. Le tableau de bord demeure
privé sur la boucle locale de la VM. Recréez le tunnel après tout redémarrage de l'instance.

## Créer le premier administrateur

1. Sélectionnez **Sign in / Create account**.
2. Créez le premier compte Paperclip et revendiquez l'instance.
3. Créez votre organisation. Configurez votre fournisseur et vos agents après les vérifications de
   sauvegarde et de restauration.
4. Fermez le navigateur, ouvrez une nouvelle fenêtre privée sur `http://localhost:3100/auth` et
   connectez-vous avec le compte créé.

Utilisez un mot de passe Paperclip distinct de vos identifiants VM et fournisseur. Depuis la VM,
confirmez que l'accès anonyme renvoie `HTTP 403` :

```bash
curl -sS -o /dev/null -w 'Anonymous access: HTTP %{http_code}\n' \
  http://127.0.0.1:3100/api/companies
```

## Vérifier la reprise après redémarrage

Redémarrez le conteneur Paperclip :

```bash
cd /opt/paperclip
sudo docker compose restart
sleep 20
sudo docker compose ps
curl -fsS --max-time 10 http://127.0.0.1:3100/api/health
```

Redémarrez l'instance depuis **Calcul**, reconnectez le tunnel SSH et confirmez que votre
organisation reste accessible.

## Créer une sauvegarde à froid

Cette procédure arrête brièvement Paperclip pour obtenir une archive cohérente dans un répertoire
réservé à `root`. Exécutez cette validation avant de connecter un fournisseur ou des tâches
d'agent :

```bash
sudo bash -c '
set -euo pipefail
umask 077

compose_file=/opt/paperclip/docker-compose.yml
project_dir=/opt/paperclip
backup_dir="/var/backups/paperclip/$(date -u +%Y-%m-%d-%H%M%S)"
original_stopped=false
mkdir -p "$backup_dir"
chmod 700 "$backup_dir"

restart_original() {
  docker compose -f "$compose_file" --project-directory "$project_dir" start
}

cleanup() {
  status=$?
  if [ "$original_stopped" = true ]; then
    restart_original || status=1
  fi
  exit "$status"
}

signal_exit() {
  exit 1
}

trap cleanup EXIT
trap signal_exit HUP INT TERM

cp "$compose_file" "$backup_dir/docker-compose.yml"
cp /etc/paperclip/runtime.env "$backup_dir/runtime.env"
image="$(docker compose -f "$compose_file" --project-directory "$project_dir" config --images)"

original_stopped=true
docker compose -f "$compose_file" --project-directory "$project_dir" stop
docker run --rm --pull=never --network none \
  --entrypoint tar \
  --mount type=volume,source=paperclip-data,target=/paperclip,readonly \
  --mount "type=bind,source=$backup_dir,target=/backup" \
  "$image" -czf /backup/paperclip-data.tar.gz -C /paperclip .

cd "$backup_dir"
gzip -t paperclip-data.tar.gz
tar -tzf paperclip-data.tar.gz >/dev/null
sha256sum docker-compose.yml runtime.env paperclip-data.tar.gz > SHA256SUMS
sha256sum -c SHA256SUMS
restart_original
original_stopped=false
echo "Backup saved to: $backup_dir"
'
```

Vérifiez le service d'origine après la sauvegarde :

```bash
sleep 20
curl -fsS --max-time 10 http://127.0.0.1:3100/api/health
```

## Protéger et conserver votre sauvegarde

`/var/backups` réside sur le disque racine de la VM et ne protège pas contre la perte de la VM.
Copiez le répertoire de sauvegarde vers une destination approuvée à accès restreint hors de la VM,
chiffrez le transfert et le stockage selon la politique de votre organisation, et vérifiez
`SHA256SUMS` après la copie. Ne placez jamais ces fichiers dans Git, dans un billet ou dans un
stockage public.

## Restaurer dans un volume isolé

Ce test utilise un volume Docker distinct et le port local `3101` sans écraser les données actives.

:::caution

Il s'agit d'un test local de restauration isolé, non d'une bascule ni d'une migration. Ne publiez
aucune règle de pare-feu ou de redirection pour le port `3101` et n'exécutez aucun agent ni tâche
sur la copie restaurée.

:::

```bash
(
set -euo pipefail

backup_dir="/var/backups/paperclip/<timestamp>"
sudo bash -c 'cd "$1" && sha256sum -c SHA256SUMS && gzip -t paperclip-data.tar.gz && tar -tzf paperclip-data.tar.gz >/dev/null' _ "$backup_dir"

image="$(sudo docker compose -f "$backup_dir/docker-compose.yml" config --images)"
restore_volume="paperclip-restore-check-$(date -u +%Y%m%d%H%M%S)"
sudo docker volume create "$restore_volume"

sudo docker run --rm --pull=never --network none --entrypoint tar \
  --mount "type=volume,source=$restore_volume,target=/restore" \
  --mount "type=bind,source=$backup_dir/paperclip-data.tar.gz,target=/backup.tar.gz,readonly" \
  "$image" -xzf /backup.tar.gz -C /restore

sudo docker run -d --pull=never --name paperclip-restore-check \
  --env-file "$backup_dir/runtime.env" \
  -e HOST=0.0.0.0 -e PORT=3100 -e PAPERCLIP_HOME=/paperclip \
  -e PAPERCLIP_DEPLOYMENT_MODE=authenticated \
  -e PAPERCLIP_DEPLOYMENT_EXPOSURE=private \
  -e PAPERCLIP_PUBLIC_URL=http://localhost:3100 \
  -p 127.0.0.1:3101:3100 \
  --mount "type=volume,source=$restore_volume,target=/paperclip" \
  "$image"

sleep 20
curl -fsS --max-time 10 http://127.0.0.1:3101/api/health \
  | jq -e '.status == "ok"' >/dev/null
echo "Isolated restore volume: $restore_volume"
)
```

Pour vérifier dans le navigateur, fermez le tunnel SSH d'origine (`Ctrl+C`) et ouvrez un tunnel
temporaire vers le port `3101` :

```bash
ssh -i '<private-key-path>' -p '<public-ssh-port>' -o IdentitiesOnly=yes \
  -o ExitOnForwardFailure=yes -N \
  -L 127.0.0.1:3100:127.0.0.1:3101 ubuntu@'<vm-public-ip>'
```

Une fois la vérification terminée, arrêtez et retirez le conteneur de test (sans `-v` afin de
conserver le volume isolé), puis rétablissez le tunnel vers le port `3100` :

```bash
sudo docker stop paperclip-restore-check
sudo docker rm paperclip-restore-check
```

```bash
ssh -i '<private-key-path>' -p '<public-ssh-port>' -o IdentitiesOnly=yes \
  -o ExitOnForwardFailure=yes -N \
  -L 127.0.0.1:3100:127.0.0.1:3100 ubuntu@'<vm-public-ip>'
```

## Connecter un fournisseur et lancer une tâche de test

Dans Paperclip, créez une connexion pour votre fournisseur approuvé. Pour une connexion par
abonnement (par exemple Claude Code), exécutez la commande fournie dans le conteneur :

```bash
cd /opt/paperclip
sudo docker compose exec --user node \
  -e CLAUDE_CONFIG_DIR='<paperclip-config-dir>' \
  paperclip sh -lc 'mkdir -p "$CLAUDE_CONFIG_DIR" && claude auth login'
```

Remplacez `<paperclip-config-dir>` par le répertoire exact indiqué par Paperclip, terminez la
connexion dans le navigateur, puis assignez une tâche de test simple à l'agent :

```text
Reply exactly: Paperclip QA successful.
```

## Dépannage

- **Échec SSH** : vérifiez le port public dans la redirection de ports, le CIDR `/32` dans le
  pare-feu ou l'ACL réseau, la clé SSH choisie et les permissions de la clé privée.
- **Échec du tunnel** : conservez `ExitOnForwardFailure=yes` et vérifiez que le port local `3100`
  est libre.
- **Avertissements cloud-init** : vérifiez `paperclip-first-boot.service`,
  `cloud-init status --long` et `http://127.0.0.1:3100/api/health` avant de conclure à un échec
  applicatif.
- **`jq` introuvable lors du test de restauration** : vérifiez que vous utilisez bien l'image
  Paperclip approuvée.

## Prochaines étapes

- [Vue d'ensemble des tutoriels](/fr/tutorials/)
- [Vue d'ensemble Marketplace](/fr/public-cloud/marketplace/)
- [Documentation Paperclip](https://docs.paperclip.ing/)
