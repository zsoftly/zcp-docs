---
title: Registre de conteneurs
description: Stockez, analysez et exécutez vos propres images de conteneurs dans ZCP.
---

Le registre de conteneurs stocke les images de conteneurs de votre compte dans la région choisie.
Les tâches et les applications n’exécutent que des images de votre propre registre, dans la même
région. Poussez donc une image ici avant de l’utiliser.

Ouvrez **Registre de conteneurs** dans la console. Le **Point d’accès du registre** affiché est
l’adresse à utiliser avec Docker. Copiez-le à partir de la page plutôt que de le taper.

## Nommer les images

Un nom d’image compte trois parties après le point d’accès du registre :

```text
<point d’accès du registre>/<projet>/<dépôt>:<étiquette>
```

- **Projet** : l’espace de votre compte dans le registre, créé pour vous. La page du dépôt affiche
  le nom complet à copier.
- **Dépôt** : une image, comme `web` ou `worker`. Tous les dépôts sont privés à votre compte.
- **Étiquette** : une étiquette de version, comme `1.4.0`. Une image sans étiquette correspond à
  `latest`.

Chaque image poussée a aussi un **condensé**, comme `sha256:3f2a…`. Une étiquette peut passer à une
nouvelle image, mais un condensé désigne toujours la même. Pour exécuter exactement une version,
utilisez le condensé : `<point d’accès du registre>/<projet>/<dépôt>@sha256:…`.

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
2. Connectez-vous avec le nom d’utilisateur exactement tel que la console l’affiche. Docker lit le
   secret sur l’entrée standard, pour qu’il n’apparaisse pas dans l’historique de votre terminal :

   ```bash
   printf '%s' "$REGISTRY_TOKEN_SECRET" | docker login <point d’accès du registre> \
     --username '<nom d’utilisateur du jeton>' --password-stdin
   ```

3. Étiquetez votre image locale avec son nom complet, puis poussez-la :

   ```bash
   docker tag web:1.4.0 <point d’accès du registre>/<projet>/web:1.4.0
   docker push <point d’accès du registre>/<projet>/web:1.4.0
   ```

La page du dépôt affiche ces commandes avec vos propres noms.

## Utiliser une image publique

Pour exécuter une image publique, comme une image de Docker Hub, copiez-la d’abord dans votre
registre :

```bash
docker pull nginx:1.27
docker tag nginx:1.27 <point d’accès du registre>/<projet>/nginx:1.27
docker push <point d’accès du registre>/<projet>/nginx:1.27
```

Choisissez ensuite `<point d’accès du registre>/<projet>/nginx:1.27` dans le formulaire de la tâche
ou de l’application.

## Analyse

Le registre analyse chaque image lorsque vous la poussez et liste les vulnérabilités connues avec
leur gravité, le paquet et la version corrigée. Pour analyser de nouveau, ouvrez l’image et
sélectionnez **Analyser l’image**. Vous pouvez désactiver l’analyse à la poussée dans **Sécurité et
rétention**.

Une analyse signale des problèmes. Elle n’empêche pas une image de s’exécuter : examinez donc les
résultats avant de déployer.

## Rétention

Dans **Sécurité et rétention**, une règle de rétention supprime les anciennes images pour vous. Par
défaut, la règle garde les 10 dernières images d’un dépôt, supprime les images de plus de 30 jours
et protège les images étiquetées.

## Quota de stockage

Chaque compte dispose de 10 Gio de stockage de registre par région. **Stockage et quotas** affiche
votre utilisation. Pour modifier le quota, communiquez avec le soutien.
