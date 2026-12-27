---
title: 'Exécuter Ollama pour le chat et l’inférence sur ZCP'
description:
  Déployer l’image Ollama du Marché depuis la console ZCP et utiliser un modèle local avec la CLI
  Ollama et l’API REST.
sidebar:
  label: 'Ollama : chat et inférence'
---

Ce tutoriel déploie Ollama sur une instance ZCP et présente deux usages directs :

- dialoguer avec un modèle depuis la CLI Ollama et le point de terminaison `/api/chat`;
- exécuter une inférence ponctuelle avec `/api/generate`.

Ce guide s’adresse aux développeurs et aux opérateurs autonomes. Il contient les étapes dans la
console, les règles réseau, les mesures et le nettoyage nécessaires pour reproduire le déploiement.

La validation de référence a utilisé une instance Intel de 16 vCPU et 64 Gio de mémoire dans la
région de Montréal. Il s’agissait d’un test limité. Nous avons supprimé l’instance après le test.

Version anglaise : [Run Ollama Chat and Inference on ZCP](/tutorials/ollama-chat-and-inference).

:::caution

Ollama ne possède pas d’authentification intégrée. Gardez le port 11434 privé lorsque c’est
possible. Utilisez un tunnel SSH pour accéder à l’API depuis votre poste pendant les premiers tests.

:::

## Avant de commencer

Il vous faut :

- un accès à la console ZCP à `https://console.zcp.zsoftly.ca`, avec la permission de créer des
  instances;
- une paire de clés SSH Ed25519 sur votre poste;
- un poste avec `ssh`, `curl` et `date`;
- assez de mémoire et de disque pour les modèles à conserver;
- l’adresse IP publique de votre poste, pour limiter l’accès SSH à celle-ci.

Un modèle 70B en Q4 occupe environ 42 Go de disque et utilise presque toute la mémoire de 64 Gio
pendant son exécution. Prévoyez un type d’instance de 16 vCPU et 64 Gio de mémoire, et un disque
racine d’au moins 320 Gio. Pour le modèle 8B seulement, un type d’instance plus petit suffit.
Consultez la [référence Ollama du Marché](/fr/public-cloud/marketplace/ollama) pour le
dimensionnement.

La console affiche le prix du type d’instance et du disque racine dans le **Résumé** avant le
lancement. ZSoftly facture l’utilisation chaque mois, à terme échu. Supprimez l’instance et ses
règles à la fin du test.

## 1. Créer l’instance

1. Si le compte n’a pas encore de paire de clés, ouvrez **Clés SSH**. Sous **Importer une paire de
   clés**, entrez un **Nom de la paire de clés**, collez le contenu de `~/.ssh/id_ed25519.pub` dans
   **Clé publique**, puis sélectionnez **Importer la paire de clés**.
2. Ouvrez **Calcul** et sélectionnez **Créer une instance**. La page **Lancer une instance**
   s’ouvre.
3. Sous **Nom et étiquettes**, entrez un nom comme `ollama-test`.
4. Sous **Images d’applications et de systèmes**, cherchez `Ollama` et choisissez l’image Ollama
   sous **Applications du Marché**. Vous pouvez aussi ouvrir la fiche Ollama dans **Marché** et
   sélectionner **Déployer Ollama**.
5. Sous **Type d’instance**, choisissez un type de 16 vCPU et 64 Gio de mémoire.
6. Sous **Paire de clés (connexion)**, choisissez votre clé dans **Clé SSH**.
7. Sous **Paramètres réseau**, choisissez le **Réseau**. Le **Réseau par défaut** convient pour ce
   test.
8. Sous **Configurer le stockage**, choisissez un **Niveau du disque racine**. Si le niveau permet
   de choisir la taille, entrez au moins `320` dans **Taille du disque racine (Gio)**.
9. Vérifiez le **Résumé**, puis sélectionnez **Lancer l’instance**.

Gardez la page ouverte pendant la tâche. Une fois celle-ci terminée, la console ouvre la page de
l’instance. Si la tâche échoue, vérifiez **Calcul** avant de réessayer.

## 2. Ouvrir SSH

L’instance reçoit une adresse privée sur son réseau. Pour y accéder, utilisez l’IP publique par
défaut du réseau, avec une règle de pare-feu et une redirection de ports.

1. Ouvrez **Accès public**. Trouvez l’**IP publique par défaut** du réseau de l’instance et
   sélectionnez **Gérer les règles**.
2. Sous **Redirections de ports**, sélectionnez **Ajouter une redirection de ports**.
3. Choisissez l’**Instance**. Entrez `22` comme **Port public** et comme **Port privé**.
4. Sélectionnez **Ouvrir aussi le pare-feu pour ce port**. Choisissez `TCP` comme **Protocole** et
   entrez l’adresse IP publique de votre poste avec le suffixe `/32` comme **CIDR source**.
5. Confirmez la règle.

Si une autre instance du même réseau utilise déjà le port public 22, choisissez un autre port
public, comme `2222`, et ajoutez `-p 2222` aux commandes `ssh` ci-dessous.

Connectez-vous et vérifiez le service. Remplacez `<public-ip>` par l’IP publique par défaut :

```bash
ssh -i ~/.ssh/id_ed25519 ubuntu@<public-ip>
hostname
systemctl is-active ollama
systemctl is-active ollama-first-boot.service || true
free -h
df -h /
```

Avant de télécharger un modèle, liez Ollama à l’interface loopback et supprimez toute règle de
pare-feu invité trop large pour son API. L’API sans authentification reste ainsi privée. Open WebUI
sur la même instance peut toujours la joindre à `127.0.0.1:11434`.

```bash
sudo install -d -m 0750 /etc/systemd/system/ollama.service.d
printf '[Service]\nEnvironment="OLLAMA_HOST=127.0.0.1:11434"\n' | sudo tee /etc/systemd/system/ollama.service.d/override.conf >/dev/null
sudo systemctl daemon-reload
sudo systemctl restart ollama
sudo ufw delete allow 11434/tcp || true
sudo ss -ltnp | grep 11434
```

## 3. Télécharger un modèle

Commencez par le modèle 8B pour un test interactif sur CPU :

```bash
pull_start=$(date +%s)
date -Is
ollama pull llama3.1:8b
pull_end=$(date +%s)
printf 'pull_elapsed_seconds=%s\n' "$((pull_end - pull_start))"
date -Is
ollama list
```

Le modèle 8B occupe environ 4,9 Go. Le test de référence a aussi téléchargé `llama3.3:70b`. Ce
téléchargement a pris environ 31 minutes et occupait 42 Go. Téléchargez uniquement le modèle utile
au test si le disque ou le temps de téléchargement est limité.

## 4. Dialoguer avec Ollama

Pour un court dialogue interactif :

```bash
ollama run llama3.1:8b
```

Saisissez une question puis appuyez sur Ctrl-D pour quitter.

Pour une application, utilisez l’API de chat :

```bash
curl -sS http://127.0.0.1:11434/api/chat \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "llama3.1:8b",
    "stream": false,
    "messages": [
      {"role": "user", "content": "What is a safe way to expose an Ollama API?"}
    ],
    "options": {
      "num_ctx": 2048,
      "num_predict": 128,
      "temperature": 0
    }
  }'
```

Gardez l’API sur 127.0.0.1 pendant le test. Un tunnel SSH permet à votre poste d’utiliser l’API sans
règle entrante pour Ollama :

```bash
ssh -i ~/.ssh/id_ed25519 \
  -L 11434:127.0.0.1:11434 \
  ubuntu@<public-ip>
```

Dans un second terminal de votre poste, envoyez les requêtes vers `http://127.0.0.1:11434`.

## 5. Exécuter une inférence

Le point de terminaison `/api/generate` convient à une question et une réponse :

```bash
request_start=$(date +%s)
curl -sS --max-time 900 \
  http://127.0.0.1:11434/api/generate \
  -H 'Content-Type: application/json' \
  -d '{
    "model": "llama3.1:8b",
    "prompt": "Give one short sentence describing this cloud VM.",
    "stream": false,
    "options": {
      "num_ctx": 2048,
      "num_predict": 64,
      "temperature": 0
    }
  }'
request_end=$(date +%s)
printf 'request_elapsed_seconds=%s\n' "$((request_end - request_start))"
```

Vérifiez ensuite le modèle chargé :

```bash
ollama ps
```

## 6. Comprendre la performance sans GPU

L’instance de référence n’avait pas de GPU NVIDIA. Les deux modèles ont utilisé le CPU. Un modèle
plus petit répond plus vite parce qu’il demande moins de calcul. Un GPU pris en charge peut réduire
la latence, en particulier pour les modèles plus grands.

| Test                                        | Résultat                                        |
| ------------------------------------------- | ----------------------------------------------- |
| Première requête courte avec `llama3.3:70b` | 117 secondes                                    |
| Deux requêtes 70B simultanées               | 137 et 154 secondes                             |
| Processus 70B actif                         | Environ 43 Go RSS et jusqu’à 99,5 % du CPU      |
| Première requête courte avec `llama3.1:8b`  | 10,96 secondes, dont 9,2 secondes de chargement |

Utilisez `llama3.1:8b` pour le chat interactif sur CPU. Utilisez `llama3.3:70b` pour tester la
qualité lorsque le temps de réponse long est accepté.

## 7. Exécuter des tests limités

Installez les outils uniquement pendant la fenêtre de test :

```bash
sudo apt-get update
sudo apt-get install -y stress-ng fio
```

Exécutez un test CPU fixe de 120 secondes. Le journal utilise un chemin généré sous `/tmp`, et la
commande échoue si `stress-ng` retourne un statut différent de zéro :

```bash
stress_log=$(mktemp /tmp/zcp-stress-ng.XXXXXX)
stress_status=0
sudo stress-ng --cpu 0 --timeout 120s --metrics-brief --verify >"$stress_log" 2>&1 || stress_status=$?
cat "$stress_log"
if [ "$stress_status" -ne 0 ]; then
  echo "stress-ng failed with status $stress_status" >&2
  rm -f "$stress_log"
  exit 1
fi
rm -f "$stress_log"
```

Exécutez un test du système de fichiers fixe de 120 secondes avec un fichier de 1 Gio nouvellement
créé sous `/tmp`. La vérification CRC et le contrôle du statut de sortie rendent les erreurs d’I/O
visibles. Les commandes suppriment le répertoire temporaire après le test :

```bash
fio_dir=$(mktemp -d /tmp/zcp-fio.XXXXXX)
fio_log="$fio_dir/fio.log"
fio_file="$fio_dir/testfile"
fio_status=0
fio --name=zcp-nvme \
  --filename="$fio_file" \
  --size=1G \
  --rw=randrw \
  --rwmixread=70 \
  --bs=4k \
  --iodepth=16 \
  --numjobs=1 \
  --runtime=120 \
  --time_based \
  --direct=1 \
  --group_reporting \
  --verify=crc32c \
  --do_verify=1 >"$fio_log" 2>&1 || fio_status=$?
cat "$fio_log"
if [ "$fio_status" -ne 0 ]; then
  echo "fio failed with status $fio_status" >&2
  rm -rf "$fio_dir"
  exit 1
fi
rm -rf "$fio_dir"
```

## Nettoyage

Supprimez les règles, puis détruisez l’instance :

1. Ouvrez **Accès public**. Sur l’IP publique par défaut, sélectionnez **Gérer les règles**.
2. Sélectionnez **Supprimer la règle** pour la redirection de ports SSH et pour sa règle de
   pare-feu, puis confirmez chaque suppression.
3. Ouvrez l’instance depuis **Calcul** et sélectionnez **Détruire l’instance**.
4. Sélectionnez une raison et **Immédiatement**, puis saisissez le nom de l’instance pour confirmer.
5. Si vous avez créé un réseau seulement pour ce test et que l’instance est la seule sur ce réseau,
   cochez **Supprimer aussi le réseau**. Laissez cette case vide pour le **Réseau par défaut**.
6. Sélectionnez **Détruire cette instance**.

Le disque racine est supprimé avec l’instance. Si vous avez ajouté Open WebUI, suivez d’abord le
nettoyage de [Exécuter Open WebUI avec Ollama sur ZCP](/fr/tutorials/open-webui-with-ollama).

## Étapes suivantes

- [Exécuter Open WebUI avec Ollama sur ZCP](/fr/tutorials/open-webui-with-ollama)
- [Référence Ollama du Marché](/fr/public-cloud/marketplace/ollama)
- [Référence de l’API Ollama](https://docs.ollama.com/api)
