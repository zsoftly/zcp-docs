---
title: 'Exécuter Open WebUI avec Ollama sur ZCP'
description:
  Ajouter Open WebUI à une instance Ollama, relier le client navigateur au service local et garder
  l’accès privé par un tunnel SSH chiffré ou en HTTPS authentifié.
sidebar:
  label: 'Open WebUI avec Ollama'
---

Ce tutoriel ajoute Open WebUI à une instance où Ollama est déjà installé. Open WebUI et Ollama
s’exécutent sur la même instance. Le conteneur fournit l’interface navigateur, tandis qu’Ollama
charge et exécute le modèle.

Ce guide s’adresse aux développeurs et aux opérateurs autonomes. Il explique l’ajout de l’interface
navigateur, son exposition contrôlée et le nettoyage du déploiement.

```mermaid
flowchart LR
    W["Workstation / Poste de travail"] -->|Encrypted SSH tunnel / Tunnel SSH chiffré| U["Open WebUI"]
    U -->|Local connection / Connexion locale| O["Ollama at 127.0.0.1:11434"]
    O --> M["Selected model / Modèle sélectionné"]
    P["Optional shared access / Accès partagé optionnel"] -->|HTTPS + authentication / HTTPS + authentification| U
```

Commencez par
[Exécuter Ollama pour le chat et l’inférence sur ZCP](/fr/tutorials/ollama-chat-and-inference).

Version anglaise : [Run Open WebUI With Ollama on ZCP](/tutorials/open-webui-with-ollama).

:::caution

Ollama ne possède pas d’authentification intégrée. Si l’interface navigateur suffit, n’exposez pas
le port 11434 à Internet. Exposez uniquement le port Open WebUI et limitez son CIDR source.

:::

## 1. Installer Docker

Exécutez ces commandes sur l’instance Ollama :

```bash
sudo apt-get update
sudo apt-get install -y docker.io openssl
sudo systemctl enable --now docker
sudo systemctl is-active docker
```

## 2. Démarrer Open WebUI

Le mode réseau de l’hôte rend Ollama accessible à l’adresse 127.0.0.1:11434 dans le conteneur. Open
WebUI écoute sur le port 8080 de l’hôte.

L’exemple fixe Open WebUI à la version `v0.11.0`. Le tag `main` est une cible de développement
glissante et ne convient pas à un déploiement reproductible. Consultez les notes de version avant
une mise à niveau.

```bash
sudo install -d -m 0750 /etc/open-webui
if [ ! -s /etc/open-webui/secret ]; then
  openssl rand -hex 32 | sudo tee /etc/open-webui/secret >/dev/null
  sudo chmod 600 /etc/open-webui/secret
fi
WEBUI_SECRET_KEY="$(sudo cat /etc/open-webui/secret)"
sudo docker run -d \
  --network=host \
  -v open-webui:/app/backend/data \
  -e OLLAMA_BASE_URL=http://127.0.0.1:11434 \
  -e WEBUI_SECRET_KEY="$WEBUI_SECRET_KEY" \
  --name open-webui \
  --restart always \
  ghcr.io/open-webui/open-webui:v0.11.0
```

Vérifiez le conteneur et l’interface locale :

```bash
sudo docker ps --filter name=open-webui
sudo docker inspect --format '{{.State.Health.Status}}' open-webui || true
curl -sS -I http://127.0.0.1:8080/
```

La première visite dans le navigateur crée le compte administrateur Open WebUI. Le volume Docker
nommé conserve le compte et les données de l’application lors des redémarrages du conteneur.

Open WebUI s’exécute sur la même instance qu’Ollama. Il n’ajoute donc aucuns frais d’instance.

## 3. Préparer un accès sécurisé

Le tunnel SSH de l’étape suivante n’a pas besoin d’une règle de pare-feu invité pour le port 8080 ni
d’une deuxième redirection de ports. Gardez Open WebUI privé sur l’instance et réutilisez l’accès
SSH restreint du tutoriel Ollama.

Ne partagez pas une URL de connexion publique en HTTP non chiffré. Pour un accès public partagé,
terminez TLS avec un reverse proxy HTTPS sur le port 443, exigez une authentification et proxyfiez
vers `127.0.0.1:8080`. Publiez uniquement la règle et la redirection HTTPS. Ne publiez pas le port
8080, ni un port navigateur remappé comme le 3000, en HTTP non chiffré.

## 4. Ouvrir Open WebUI avec un tunnel SSH chiffré

Exécutez cette commande sur votre poste. Remplacez `<public-ip>` par l’IP publique par défaut du
réseau de l’instance :

```bash
ssh -i ~/.ssh/id_ed25519 \
  -N \
  -L 3000:127.0.0.1:8080 \
  ubuntu@<public-ip>
```

Laissez la session SSH active et ouvrez cette adresse locale dans le navigateur :

```text
http://127.0.0.1:3000/
```

La connexion du navigateur est locale et SSH chiffre le trafic entre votre poste et l’instance.
Après la connexion, choisissez `llama3.1:8b` pour un chat interactif. Choisissez `llama3.3:70b`
uniquement pour des tests de qualité plus lents sur CPU. Open WebUI ne change pas le chemin de
calcul du modèle.

## 5. Garder Ollama privé

Open WebUI n’a pas besoin d’un accès public aux ports 11434 ou 8080. Le tunnel SSH garde les deux
services privés.

Si une autre application a besoin de l’API, exécutez-la sur la même instance à
`http://127.0.0.1:11434` ou placez un reverse proxy authentifié sur un réseau privé. N’ajoutez pas
de redirection publique non authentifiée.

## 6. Nettoyer le déploiement

Supprimez Open WebUI avant de détruire l’instance :

```bash
sudo docker rm -f open-webui
sudo docker volume rm open-webui
```

Supprimez chaque règle que ce test a ajoutée sur l’IP publique par défaut :

1. Ouvrez **Accès public**. Sur l’IP publique par défaut, sélectionnez **Gérer les règles**.
2. Sous **Règles de pare-feu** et **Redirections de ports**, sélectionnez **Supprimer la règle** sur
   chaque règle ajoutée, puis confirmez. Cela comprend les règles SSH du tutoriel Ollama et, si vous
   avez installé un reverse proxy TLS, les règles HTTPS.

Détruisez l’instance :

1. Ouvrez l’instance depuis **Calcul** et sélectionnez **Détruire l’instance**.
2. Sélectionnez une raison et **Immédiatement**, puis saisissez le nom de l’instance pour confirmer.
3. Si vous avez créé un réseau seulement pour ce test et que l’instance est la seule sur ce réseau,
   cochez **Supprimer aussi le réseau**. La suppression du réseau libère son IP publique et supprime
   ses règles. Laissez cette case vide pour le **Réseau par défaut**, et ne supprimez jamais un
   réseau utilisé par d’autres instances.
4. Sélectionnez **Détruire cette instance**.

Si vous avez importé une clé SSH seulement pour ce test, ouvrez **Clés SSH** et sélectionnez
**Supprimer la paire de clés** sur la ligne de cette clé.

## Références

- [Référence Ollama du Marché](/fr/public-cloud/marketplace/ollama)
- [Documentation Open WebUI](https://docs.openwebui.com/)
- [Passer à la nouvelle console](/fr/public-cloud/getting-started/new-console)
