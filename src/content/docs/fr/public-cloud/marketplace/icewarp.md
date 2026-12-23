---
title: IceWarp
---

IceWarp est une plateforme de collaboration professionnelle pour l'e-mail, WebClient, TeamChat, la
visioconférence, le partage de fichiers et la collaboration documentaire. L'image ZCP exécute
IceWarp Server avec ses services de base de données et de cache sur Ubuntu 24.04.

## Logiciels inclus

| Composant             | Version         |
| --------------------- | --------------- |
| IceWarp Server        | 14.3.0.9        |
| Laforge               | 2.2.3           |
| Conteneur IceWarp     | 14.3.0.9        |
| MariaDB               | 10.6            |
| Redis                 | 7 Alpine        |
| Docker                | Dernière stable |
| Docker Compose plugin | Dernière stable |
| Ubuntu                | 24.04 LTS       |

L'image utilise le conteneur épinglé `icewarptechnology/icewarp-server:14.3.0.9`.

## Prérequis

| Ressource | Minimum | Recommandé |
| --------- | ------- | ---------- |
| vCPU      | 2       | 4          |
| RAM       | 4 Go    | 8 Go       |
| Stockage  | 80 Go   | 200 Go+    |

IceWarp conserve des données avec état. Les boîtes aux lettres, calendriers, fichiers téléversés,
données MariaDB, données Redis, journaux, caches, configuration et état de collaboration peuvent
grandir avec le temps.

## Variables d'environnement

Si le parcours de création affiche une section **Configuration de l’application**, entrez-y ces
valeurs. Sinon, ajoutez un script sous **Détails avancés**, dans **Données utilisateur au premier
démarrage (facultatif)**. Ce script doit écrire les valeurs dans `/etc/zmi/deploy.env`. Vous pouvez
aussi les configurer après le premier démarrage.

| Variable                       | Description                                                            |
| ------------------------------ | ---------------------------------------------------------------------- |
| `ICEWARP_PUBLIC_HOSTNAME`      | Nom d'hôte public pour WebClient/Admin, par exemple `mail.example.com` |
| `ICEWARP_DOMAIN`               | Domaine mail principal, par exemple `example.com`                      |
| `ICEWARP_ADMIN_USER`           | Nom d'utilisateur admin initial. Par défaut : `admin`                  |
| `ICEWARP_LICENSE`              | Clé de licence IceWarp, ou vide pour utiliser le flux d'essai          |
| `ICEWARP_GENERATE_LETSENCRYPT` | `0` ou `1`; activez seulement après pointage DNS vers la VM            |
| `ICEWARP_USE_HTTPS`            | `0` ou `1`; active HTTPS après configuration du DNS et de TLS          |

N'indiquez aucun mot de passe dans les valeurs de déploiement. L'image génère les mots de passe de
l'administrateur et de MariaDB au premier démarrage. Lisez les identifiants de l'administrateur avec
`sudo cat /etc/icewarp/credentials.txt`.

:::caution

Les valeurs de déploiement, y compris `ICEWARP_LICENSE`, sont conservées sur la plateforme et
peuvent être lues depuis la VM. Laissez `ICEWARP_LICENSE` vide pour utiliser le flux d'essai lorsque
c'est possible. N'entrez une clé de licence que si l'activation d'essai n'est pas offerte.

:::

## Démarrage

### 1. Se connecter à la VM

```bash
ssh ubuntu@<your-vm-ip>
```

### 2. Attendre la configuration au premier démarrage

Au premier démarrage, IceWarp lit `/etc/zmi/deploy.env`, démarre la pile Docker Compose, configure
le domaine et le compte administrateur, puis écrit les identifiants dans un fichier lisible
uniquement par root. Suivez la progression :

```bash
sudo journalctl -u icewarp-first-boot.service -f
```

### 3. Récupérer les identifiants

```bash
sudo cat /etc/icewarp/credentials.txt
```

### 4. Ouvrir IceWarp de manière sécurisée

Pour la première connexion, utilisez un tunnel SSH depuis votre poste :

```bash
ssh -L 8080:127.0.0.1:80 ubuntu@<your-vm-ip>
```

Ouvrez ensuite WebClient ou l'interface d'administration à l'une de ces adresses :

```text
http://127.0.0.1:8080/
http://127.0.0.1:8080/admin/
```

Ne soumettez pas d'identifiants administrateur à une URL HTTP publique. Pour un accès public direct,
faites d'abord pointer le DNS de `ICEWARP_PUBLIC_HOSTNAME` vers la VM, configurez un certificat TLS
valide, définissez `ICEWARP_USE_HTTPS=1`, puis utilisez `https://<your-public-hostname>/` ou
`https://<your-public-hostname>/admin/`.

## Gérer IceWarp

IceWarp s'exécute comme pile Docker Compose dans `/opt/icewarp`.

```bash
# Check status
cd /opt/icewarp && sudo docker compose ps

# Restart
cd /opt/icewarp && sudo docker compose restart

# View logs
cd /opt/icewarp && sudo docker compose logs -f
```

Chemins importants :

| Chemin                            | Rôle                            |
| --------------------------------- | ------------------------------- |
| `/opt/icewarp/docker-compose.yml` | Pile Compose                    |
| `/opt/icewarp/.env`               | Secrets d'exécution root-only   |
| `/etc/icewarp/credentials.txt`    | Identifiants générés root-only  |
| `/etc/icewarp/info.txt`           | Notes de configuration          |
| `/data/icewarp`                   | Données persistantes préférées  |
| `/var/lib/icewarp`                | Données persistantes de secours |

## Ports

Le pare-feu de la VM autorise les ports IceWarp courants. N'exposez que les ports nécessaires au
niveau réseau ZCP ou port-forward.

| Port        | Protocole | Rôle                     |
| ----------- | --------- | ------------------------ |
| 22          | TCP       | SSH                      |
| 80          | TCP       | HTTP WebClient/Admin     |
| 443         | TCP       | HTTPS WebClient/Admin    |
| 25          | TCP       | SMTP                     |
| 465         | TCP       | SMTPS                    |
| 587         | TCP       | Soumission SMTP          |
| 110         | TCP       | POP3                     |
| 995         | TCP       | POP3S                    |
| 143         | TCP       | IMAP                     |
| 993         | TCP       | IMAPS                    |
| 1080        | TCP       | Service SOCKS/contrôle   |
| 5222, 5223  | TCP       | Accès client XMPP        |
| 5229        | TCP       | Service de collaboration |
| 5269        | TCP       | Fédération serveur XMPP  |
| 5060        | TCP/UDP   | SIP                      |
| 5061        | UDP       | SIP TLS                  |
| 10000-10010 | UDP       | Plage média/RTP          |

## DNS et licence

L'utilisation d'IceWarp pour le courrier et la collaboration en production exige une planification
DNS :

- Enregistrement `A` ou `AAAA` pour le nom d'hôte public
- Enregistrement `MX` pour le domaine mail
- Enregistrements SPF, DKIM et DMARC
- PTR/rDNS pour l'adresse IP d'envoi
- Certificat TLS après pointage DNS vers la VM

Le port 25 peut être restreint par le fournisseur cloud ou la politique réseau amont. Si l'envoi de
mail est bloqué, utilisez un relais approuvé ou demandez l'exception nécessaire au fournisseur.

IceWarp nécessite une licence valide ou une activation d'essai réussie. Si l'activation d'essai
n'est pas disponible, fournissez une valeur `ICEWARP_LICENSE` valide pendant le déploiement et
réessayez sur une nouvelle VM.

## Sécurité

Changez les identifiants générés après la première connexion et ne les réutilisez pas entre VMs.
Pour la production, servez IceWarp via un nom DNS avec TLS et n'exposez que les ports web et mail
nécessaires.

## Prochaines étapes

- [Site IceWarp](https://www.icewarp.com/)
- [Installation du serveur IceWarp sur Linux](https://academy.icewarp.com/academy/en/admin/icewarp-server-installation-on-linux)
- [Administration des licences IceWarp](https://docs.icewarp.com/Content/IceWarp-Server/Administration-Console/Licenses.htm)
