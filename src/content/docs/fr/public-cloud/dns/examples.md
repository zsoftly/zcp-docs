---
title: Exemples DNS
description:
  Des configurations DNS courantes dans une zone DNS de ZCP, étape par étape dans la console.
  Héberger un site Web, acheminer le courriel, vérifier un domaine, restreindre les certificats,
  déléguer un sous-domaine, et modifier ou retirer un jeu d’enregistrements.
---

Chaque exemple utilise la zone `example.ca`. Ouvrez d’abord la zone : dans le menu de la console,
sous **Domaines, DNS et courriel**, ouvrez **DNS**, puis **Zones DNS**, et sélectionnez la zone. La
plupart des exemples se terminent par une commande `dig` pour vérifier la réponse.

## Héberger un site Web

Faites pointer le nom de la zone et `www` vers un serveur à l’adresse `203.0.113.10`.

1. Sous **Modèles d’enregistrements**, choisissez le **Modèle** **Website**.
2. Entrez l’**IPv4 address** `203.0.113.10`. Facultatif : entrez l’**IPv6 address**.
3. Sélectionnez **Aperçu**. La console énumère un jeu `A` au nom `@` et un `CNAME` au nom `www`.
4. Sélectionnez **Appliquer le modèle**.

Pour ajouter les jeux à la main, ajoutez un jeu `A` au nom `@` avec la valeur `203.0.113.10`, puis
un jeu `CNAME` au nom `www` avec la valeur `example.ca`. Voyez
[Ajouter un jeu d’enregistrements](/fr/public-cloud/dns/records#ajouter-un-jeu-denregistrements).

```bash
dig +short example.ca
dig +short www.example.ca
```

## Acheminer le courriel

Envoyez le courriel de `example.ca` à deux serveurs de courriel.

1. Sous **Jeux d’enregistrements**, sélectionnez **Ajouter un jeu d’enregistrements**.
2. Entrez le **Nom** `@` et choisissez le **Type** `MX`.
3. Entrez les **Valeurs** sur deux lignes : `10 mail.example.ca` et `20 mail2.example.ca`.
4. Sélectionnez **Enregistrer le jeu d’enregistrements**.
5. Donnez à chaque serveur de courriel un jeu `A`, comme `mail` avec la valeur `203.0.113.25`.
6. Sous **Modèles d’enregistrements**, appliquez **SPF** avec les **Mechanisms** `mx`, puis
   **DMARC** avec une **Policy** et une **Report address**.

Si vous utilisez un fournisseur de courriel, appliquez son modèle au lieu des étapes 1 à 5. Si le
modèle ajoute une valeur SPF, appliquez seulement **DMARC** à l’étape 6, pour que le nom garde une
seule valeur SPF.

```bash
dig +short MX example.ca
dig +short TXT example.ca
dig +short TXT _dmarc.example.ca
```

## Vérifier un domaine pour un service

Un service vous demande de publier `example-verification=abc123` sous le nom de la zone (`@`).

1. Si la zone n’a pas de jeu `TXT` au nom `@`, sélectionnez **Ajouter un jeu d’enregistrements**,
   entrez le **Nom** `@`, choisissez le **Type** `TXT` et entrez la valeur sans guillemets.
2. Si un jeu `TXT` existe au nom `@`, sélectionnez **Modifier** sur celui-ci et ajoutez la valeur
   sur une nouvelle ligne.
3. Sélectionnez **Enregistrer le jeu d’enregistrements**.

```bash
dig +short TXT example.ca
```

## Restreindre l’émission de certificats

Autorisez une seule autorité de certification, `ca.example.com`, à émettre des certificats.

1. Sous **Jeux d’enregistrements**, sélectionnez **Ajouter un jeu d’enregistrements**.
2. Entrez le **Nom** `@` et choisissez le **Type** `CAA`.
3. Entrez les **Valeurs** sur deux lignes : `0 issue "ca.example.com"` et
   `0 issuewild "ca.example.com"`.
4. Sélectionnez **Enregistrer le jeu d’enregistrements**.

```bash
dig +short CAA example.ca
```

## Déléguer un sous-domaine

Confiez les réponses pour `dev.example.ca` à un autre fournisseur DNS.

1. Sous **Jeux d’enregistrements**, sélectionnez **Ajouter un jeu d’enregistrements**.
2. Entrez le **Nom** `dev` et choisissez le **Type** `NS`.
3. Entrez les serveurs de noms du fournisseur dans **Valeurs**, un par ligne, par exemple
   `ns1.example.com` et `ns2.example.com`.
4. Sélectionnez **Enregistrer le jeu d’enregistrements**.

```bash
dig +short NS dev.example.ca
```

## Déplacer un site Web vers une nouvelle adresse

Déplacez le site Web configuré dans [Héberger un site Web](#héberger-un-site-web) de `203.0.113.10`
à `203.0.113.20`. Réduisez l’attente auprès des résolveurs. `www` est un alias du nom de la zone :
vous modifiez seulement le jeu `A` de `@`.

Si un jeu `AAAA` de `@` contient l’adresse IPv6 de l’ancien serveur, faites aussi les étapes 1 à 3
sur ce jeu, avec la nouvelle adresse IPv6. Si le nouveau serveur n’a pas d’adresse IPv6, réduisez le
TTL du jeu la veille du déplacement, comme à l’étape 1. Supprimez le jeu le jour du déplacement, une
fois au moins l’ancien TTL écoulé. Les résolveurs peuvent encore donner l’ancienne adresse pendant
le TTL réduit après la suppression.

1. La veille du déplacement, sélectionnez **Modifier** sur le jeu `A` de `@`. Si le **TTL
   (secondes)** dépasse `300`, réglez-le à `300` et sélectionnez **Enregistrer le jeu
   d’enregistrements**.
2. Le jour du déplacement, une fois au moins l’ancien TTL écoulé depuis l’étape 1, sélectionnez de
   nouveau **Modifier** sur le jeu. Remplacez la valeur par `203.0.113.20` et sélectionnez
   **Enregistrer le jeu d’enregistrements**.
3. Une fois la nouvelle adresse fonctionnelle, remettez le TTL à `3600`.

```bash
dig +short example.ca
dig +short www.example.ca
```

## Retirer un jeu d’enregistrements

1. Sous **Jeux d’enregistrements**, sélectionnez **Supprimer** sur le jeu.
2. Confirmez avec **Supprimer**.

Pour retirer une valeur et garder les autres, sélectionnez **Modifier** sur le jeu, supprimez cette
ligne et sélectionnez **Enregistrer le jeu d’enregistrements**.

Voir aussi : [Enregistrements DNS](/fr/public-cloud/dns/records),
[Dépannage](/fr/public-cloud/dns/troubleshooting)
