---
title: Enregistrements CNAME
description:
  Faites d’un nom l’alias d’un autre nom d’hôte avec un jeu d’enregistrements CNAME dans une zone
  DNS de ZCP. Consultez aussi les règles d’un CNAME.
---

Un jeu d’enregistrements `CNAME` fait d’un nom l’alias d’un autre nom d’hôte. Les résolveurs suivent
l’alias et renvoient les adresses de la cible.

## Champs

| Champ          | Exemple         | Remarques                               |
| -------------- | --------------- | --------------------------------------- |
| Nom            | `www` ou `shop` | Jamais `@`, le nom de la zone lui-même. |
| Type           | `CNAME`         |                                         |
| TTL (secondes) | `3600`          | De 60 à 86400.                          |
| Valeurs        | `example.ca`    | Un seul nom d’hôte, écrit au complet.   |

## Ajouter un jeu CNAME

1. Ouvrez la zone depuis la page **Zones DNS**.
2. Sous **Jeux d’enregistrements**, sélectionnez **Ajouter un jeu d’enregistrements**.
3. Entrez le **Nom**, par exemple `www`.
4. Choisissez le **Type** `CNAME`.
5. Entrez le **TTL (secondes)**, ou gardez la valeur par défaut.
6. Entrez le nom d’hôte cible dans **Valeurs**, par exemple `example.ca`. ZCP ajoute le point final.
7. Sélectionnez **Enregistrer le jeu d’enregistrements**.

## Exemple

| Nom    | Type    | TTL (secondes) | Valeurs             |
| ------ | ------- | -------------- | ------------------- |
| `www`  | `CNAME` | `3600`         | `example.ca`        |
| `shop` | `CNAME` | `3600`         | `shops.example.com` |

## Vérifier

```bash
dig +short CNAME www.example.ca
dig +short www.example.ca
```

La première commande renvoie la cible. La deuxième renvoie les adresses de la cible.

## Règles

- Un jeu `CNAME` contient une seule valeur.
- Un nom qui a un `CNAME` ne contient aucun autre enregistrement. La console refuse un `CNAME` à
  côté d’autres enregistrements : **Cet enregistrement entre en conflit avec un autre, comme un
  CNAME à côté d’autres enregistrements.**
- Un `CNAME` ne peut pas être défini sur le nom de la zone lui-même. Faites plutôt pointer le nom de
  la zone vers une adresse avec un jeu `A` ou `AAAA`. Voyez
  [A et AAAA](/fr/public-cloud/dns/records/a-aaaa).
- La valeur est un nom d’hôte, pas une adresse IP.

Voir aussi : [A et AAAA](/fr/public-cloud/dns/records/a-aaaa),
[Enregistrements DNS](/fr/public-cloud/dns/records),
[Dépannage](/fr/public-cloud/dns/troubleshooting)
