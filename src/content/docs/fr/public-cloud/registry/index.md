---
title: Registre de conteneurs
description: Stockez, analysez et exécutez vos propres images de conteneurs dans ZCP.
---

Consultez la
[disponibilité par région](/fr/public-cloud/getting-started/regional-service-availability/) et
vérifiez le point de terminaison du registre pour votre compte dans la région sélectionnée avant d’y
pousser une image.

Le registre de conteneurs stocke les images de conteneurs de votre compte dans la région choisie.
Les tâches et les applications n’exécutent que des images de votre propre registre, dans la même
région. Poussez donc une image ici avant de l’utiliser. Les tâches et les applications ne démarrent
pas une image qui s’exécute en tant que root.

Ouvrez **Registre de conteneurs** dans la console. Le **Point d’accès du registre** affiché est
l’adresse à utiliser avec Docker. Copiez-le à partir de la page plutôt que de le taper.

## Nommer les images

Le point d’accès du registre compte deux parties : l’hôte du registre, puis le projet de votre
compte après la première barre oblique `/`, comme `registry.example.ca/zcp-0123456789abcdef`. Un nom
d’image ajoute un dépôt et une étiquette au point d’accès :

```text
<point d’accès du registre>/<dépôt>:<étiquette>
```

- **Projet** : la dernière partie du point d’accès, l’espace de votre compte dans le registre. ZCP
  le crée pour vous.
- **Dépôt** : une image, comme `web` ou `worker`. Tous les dépôts sont privés à votre compte.
- **Étiquette** : une étiquette de version, comme `1.4.0`. Si vous nommez une image sans étiquette,
  `latest` est utilisée.

Chaque image poussée a aussi un **condensé**, comme `sha256:3f2a…`. Une étiquette peut passer à une
nouvelle image, mais un condensé désigne toujours la même, et une image sans étiquette n’est nommée
que par son condensé. Pour exécuter exactement une version, utilisez le condensé :
`<point d’accès du registre>/<dépôt>@sha256:…`.

## Ce qu’une image doit respecter

- **Un utilisateur autre que root, indiqué par un numéro.** Définissez-le dans le Dockerfile, par
  exemple `USER 65532`. Une image qui s’exécute en tant que root ne démarre pas, et un nom
  d’utilisateur comme `USER app` est refusé, car ZCP ne peut pas vérifier à quoi il correspond.
- **Le port 8080 pour une application.** Une application répond en HTTP sur le port 8080. Une tâche
  n’a besoin d’aucun port.
- **x86.** Construisez ou extrayez les images pour `linux/amd64`.

## Créer un jeton d’accès

Docker se connecte avec un jeton d’accès au registre, et non avec votre jeton d’API personnel.

1. Dans **Registre de conteneurs**, ouvrez **Jetons d’accès** et sélectionnez **Créer un jeton
   d’accès**.
2. Choisissez l’autorisation : extraction seulement, ou extraction et poussée.
3. Choisissez son expiration, de 1 à 365 jours.
4. Copiez le nom d’utilisateur et le secret. Conservez le secret en lieu sûr.

Un jeton couvre tous les dépôts de votre compte dans cette région. Un compte peut avoir jusqu’à 20
jetons actifs. Révoquez un jeton inutilisé à partir de la même page.

## Se connecter et pousser une image

1. Créez un dépôt : ouvrez **Dépôts** et sélectionnez **Créer un dépôt**.
2. Connectez-vous à l’hôte du registre, la partie du point d’accès avant la première barre oblique
   `/`. Utilisez le nom d’utilisateur exactement tel que la console l’affiche. Collez le secret à
   l’invite masquée. Docker le lit sur l’entrée standard, pour qu’il n’apparaisse ni à l’écran ni
   dans l’historique de votre terminal :

   ```sh
   printf 'Secret du jeton : '; stty -echo; read -r REGISTRY_TOKEN_SECRET; stty echo; echo
   printf '%s' "$REGISTRY_TOKEN_SECRET" | docker login <hôte du registre> \
     --username '<nom d’utilisateur du jeton>' --password-stdin
   unset REGISTRY_TOKEN_SECRET
   ```

3. Construisez l’image pour `linux/amd64`, car les serveurs de ZCP utilisent des processeurs x86.
   C’est important sur un Mac doté d’une puce Apple, où Docker construit par défaut des images ARM :

   ```bash
   docker build --platform linux/amd64 -t <point d’accès du registre>/web:1.4.0 .
   ```

4. Poussez-la :

   ```bash
   docker push <point d’accès du registre>/web:1.4.0
   ```

La page du dépôt affiche ces commandes avec vos propres noms.

## Utiliser une image publique

Pour exécuter une image publique, comme une image de Docker Hub, copiez-la d’abord dans votre
registre. Extrayez la version `linux/amd64`, pour obtenir l’image x86 même sur un Mac doté d’une
puce Apple :

```bash
docker pull --platform linux/amd64 <image>:<étiquette>
docker tag <image>:<étiquette> <point d’accès du registre>/<dépôt>:<étiquette>
docker push <point d’accès du registre>/<dépôt>:<étiquette>
```

Choisissez ensuite `<point d’accès du registre>/<dépôt>:<étiquette>` dans le formulaire de la tâche
ou de l’application. Vérifiez que l’image ne s’exécute pas en tant que root.

## Analyse

Le registre analyse chaque image lorsque vous la poussez et liste les vulnérabilités connues avec
leur gravité, le paquet et la version corrigée. Pour analyser de nouveau, ouvrez l’image et
sélectionnez **Analyser l’image**. Vous pouvez désactiver l’analyse à la poussée dans **Sécurité et
rétention**.

Une analyse signale des problèmes. Elle n’empêche pas une image de s’exécuter : examinez donc les
résultats avant de déployer.

## Rétention

Dans **Sécurité et rétention**, une règle de rétention supprime les anciennes images pour vous. Par
défaut, le registre ne supprime une image que si elle n’a pas d’étiquette, date de plus de 30 jours
et ne fait pas partie des 10 dernières de son dépôt.

## Quota de stockage

Par défaut, chaque compte dispose de 10 Gio de stockage de registre par région. **Stockage et
quotas** affiche votre utilisation. Pour modifier le quota, soumettez une demande dans
[Activité du compte et limites](/fr/public-cloud/account/activity-and-limits/) ou ouvrez un
[billet de soutien](/fr/public-cloud/support/).

## Flux API

Gérez l'espace du registre, les dépôts, les jetons robot, les analyses et la rétention via
[l'API Conteneurs Core v2](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/containers) avec une
session console JWT (les jetons `zcp_pat_*`, `zcp-cli` et `terraform-provider-zcp` ne couvrent pas
le registre).

```bash
export ZCP_API="https://api.zcp.zsoftly.ca"
export ZCP_ACCOUNT="6f1c2a4e-3b5d-4e8f-9a1b-2c3d4e5f6a7b"

# Inspect Container Registry workspace and policy
curl -sS -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/registry"

# Trigger an on-demand vulnerability scan on an image artifact
curl -sS -X POST -H "Authorization: Bearer $ZCP_SESSION_JWT" \
  "$ZCP_API/v1/accounts/$ZCP_ACCOUNT/registry/artifacts/$ARTIFACT_ID/scan"
```

## Dépannage

- **Conteneur refusé en tant que root** : définissez un identifiant numérique non root dans le
  Dockerfile, par exemple `USER 65532` (`USER app` est refusé).
- **Erreur de format exécutable au déploiement** : reconstruisez ou extrayez l'image avec
  `--platform linux/amd64`.
- **`unauthorized` lors de `docker login` ou `docker push`** : utilisez un jeton d'accès au registre
  créé sous **Registre de conteneurs** -> **Jetons d'accès** (et non un jeton `zcp_pat_*`) avec
  l'autorisation **extraction et poussée**.
- **`403 token_not_permitted` sur les routes `/registry/*`** : utilisez une session console JWT.

Voir aussi : [Conteneurs](/fr/public-cloud/containers/),
[Explorateur d'API interactif : Containers](https://api.zcp.zsoftly.ca/v1/docs?lang=fr#tag/containers).
