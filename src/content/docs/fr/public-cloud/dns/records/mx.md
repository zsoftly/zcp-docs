---
title: Enregistrements MX
description:
  Acheminez le courriel d’un domaine vers ses serveurs de courriel avec un jeu d’enregistrements MX
  dans une zone DNS de ZCP, avec le format des valeurs, les priorités et les modèles de fournisseurs
  de courriel.
---

Un jeu d’enregistrements `MX` indique aux autres serveurs de courriel où livrer le courriel d’un
nom. Chaque valeur est une priorité et le nom d’hôte d’un serveur de courriel. Les expéditeurs
essaient d’abord la priorité la plus basse.

## Champs

| Champ          | Exemple              | Remarques                                          |
| -------------- | -------------------- | -------------------------------------------------- |
| Nom            | `@`                  | `@` sert à recevoir le courriel du nom de la zone. |
| Type           | `MX`                 |                                                    |
| TTL (secondes) | `3600`               | De 60 à 86400.                                     |
| Valeurs        | `10 mail.example.ca` | Priorité et hôte, un serveur par ligne.            |

## Ajouter un jeu MX

1. Ouvrez la zone depuis la page **Zones DNS**.
2. Sous **Jeux d’enregistrements**, sélectionnez **Ajouter un jeu d’enregistrements**.
3. Entrez le **Nom** : `@` pour recevoir le courriel du nom de la zone.
4. Choisissez le **Type** `MX`.
5. Entrez le **TTL (secondes)**, ou gardez la valeur par défaut.
6. Entrez les **Valeurs**, une par ligne : la priorité, une espace et le nom d’hôte du serveur de
   courriel, par exemple `10 mail.example.ca`.
7. Sélectionnez **Enregistrer le jeu d’enregistrements**.

Si vous utilisez un fournisseur de courriel, la section **Modèles d’enregistrements** offre des
modèles pour les fournisseurs courants. Ils ajoutent les valeurs `MX` du fournisseur et, pour la
plupart, sa valeur SPF. Voyez
[Modèles d’enregistrements](/fr/public-cloud/dns/records#modèles-denregistrements).

## Exemple

| Nom     | Type | TTL (secondes) | Valeurs                                       |
| ------- | ---- | -------------- | --------------------------------------------- |
| `@`     | `MX` | `3600`         | `10 mail.example.ca`<br>`20 mail2.example.ca` |
| `mail`  | `A`  | `3600`         | `203.0.113.25`                                |
| `mail2` | `A`  | `3600`         | `203.0.113.26`                                |

## Vérifier

```bash
dig +short MX example.ca
```

## Règles

- La priorité est un nombre entier de 0 à 65535. Le plus petit nombre est essayé en premier.
- Regroupez les serveurs de courriel d’un même nom dans un seul jeu. Pour ajouter un serveur,
  sélectionnez **Modifier** sur le jeu et ajoutez une ligne.
- L’hôte est un nom d’hôte, pas une adresse IP. Donnez à cet hôte un jeu `A` ou `AAAA`.
- La valeur `0 .` indique que le nom ne reçoit aucun courriel. Elle doit être la seule valeur du
  jeu : retirez d’abord les autres valeurs `MX`.
- Ajoutez SPF, DKIM et DMARC sous forme de jeux `TXT`. Voyez
  [TXT](/fr/public-cloud/dns/records/txt).

Voir aussi : [TXT](/fr/public-cloud/dns/records/txt),
[Exemples pratiques](/fr/public-cloud/dns/examples),
[Enregistrements DNS](/fr/public-cloud/dns/records)
