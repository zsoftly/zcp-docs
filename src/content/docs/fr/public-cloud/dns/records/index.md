---
title: Enregistrements DNS
description:
  Les jeux d’enregistrements des zones DNS de ZCP, les types d’enregistrements offerts dans la
  console, les règles communes des noms, des valeurs et des TTL, et comment ajouter, modifier et
  supprimer un jeu d’enregistrements.
---

Un **jeu d’enregistrements** regroupe tous les enregistrements d’un nom et d’un type, comme tous les
enregistrements `A` de `www.example.ca`. Dans la console, vous ajoutez, modifiez et supprimez des
jeux d’enregistrements, pas des enregistrements isolés. Chaque jeu a un **Nom**, un **Type**, un
**TTL (secondes)** et une ou plusieurs **Valeurs**.

ZCP garde l’enregistrement `SOA` de la zone et ses propres enregistrements `NS` sur le nom de la
zone. La console les marque **Géré par ZSoftly**. Vous ne pouvez pas les modifier.

## Types d’enregistrements

| Type         | Usage                                                      | Page                                             |
| ------------ | ---------------------------------------------------------- | ------------------------------------------------ |
| `A` / `AAAA` | Faire pointer un nom vers une adresse IPv4 ou IPv6         | [A et AAAA](/fr/public-cloud/dns/records/a-aaaa) |
| `CNAME`      | Faire d’un nom l’alias d’un autre                          | [CNAME](/fr/public-cloud/dns/records/cname)      |
| `MX`         | Acheminer le courriel vers un serveur de courriel          | [MX](/fr/public-cloud/dns/records/mx)            |
| `TXT`        | Publier du texte, comme SPF, DKIM ou une vérification      | [TXT](/fr/public-cloud/dns/records/txt)          |
| `CAA`        | Choisir les autorités de certification qui peuvent émettre | [CAA](/fr/public-cloud/dns/records/caa)          |
| `NS`         | Déléguer un sous-domaine à d’autres serveurs de noms       | [NS](/fr/public-cloud/dns/records/ns)            |
| `SRV`        | Publier l’hôte et le port d’un service                     | Cette page, sous [SRV](#srv)                     |

La console n’ajoute pas de jeux d’enregistrements `DS` ni `PTR`. Pour nommer une adresse IPv4
publique, utilisez le [DNS inverse](/fr/public-cloud/dns/overview#dns-inverse).

## Ajouter un jeu d’enregistrements

1. Ouvrez la zone depuis la page **Zones DNS**.
2. Sous **Jeux d’enregistrements**, sélectionnez **Ajouter un jeu d’enregistrements**.
3. Entrez le **Nom**. Voyez [Noms](#noms).
4. Choisissez le **Type**.
5. Entrez le **TTL (secondes)**. La valeur par défaut est de 3600.
6. Entrez les **Valeurs**, une par ligne.
7. Sélectionnez **Enregistrer le jeu d’enregistrements**.

La console affiche **Le jeu d’enregistrements a été enregistré.** Le nouveau jeu s’affiche dans le
tableau **Jeux d’enregistrements**.

## Modifier un jeu d’enregistrements

1. Sous **Jeux d’enregistrements**, sélectionnez **Modifier** sur le jeu.
2. Changez le **TTL (secondes)** ou les **Valeurs**. Le nom et le type d’un jeu ne peuvent pas
   changer.
3. Sélectionnez **Enregistrer le jeu d’enregistrements**.

Pour changer le nom ou le type, ajoutez un nouveau jeu, puis supprimez l’ancien. Vérifiez d’abord le
nouveau nom : s’il a déjà un `CNAME`, la console refuse le nouveau jeu. Le `CNAME` fait exception
quand le nouveau jeu garde l’ancien nom, car un `CNAME` ne peut partager son nom avec aucun autre
jeu. Un `CNAME` n’est pas permis sur le nom de la zone, donc cette exception ne s’y applique jamais.
Pour remplacer un jeu `A` par un `CNAME` du même nom, ou l’inverse, supprimez d’abord tous les jeux
de ce nom, comme ses jeux `A` et `AAAA`. Sinon, la console affiche **Cet enregistrement entre en
conflit avec un autre, comme un CNAME à côté d’autres enregistrements.**

Si une autre personne a enregistré le jeu pendant que vous le modifiiez, la console affiche ses
valeurs actuelles. Refaites votre modification.

## Supprimer un jeu d’enregistrements

1. Sous **Jeux d’enregistrements**, sélectionnez **Supprimer** sur le jeu.
2. Confirmez avec **Supprimer**.

Tous les enregistrements de ce nom et de ce type sont retirés. Les résolveurs peuvent garder
l’ancienne réponse jusqu’à l’expiration de son TTL.

## Noms

- Entrez `@` pour le nom de la zone lui-même, par exemple `example.ca`.
- Entrez un nom relatif à la zone, comme `www` pour `www.example.ca`. Vous pouvez aussi entrer le
  nom complet, `www.example.ca`.
- Un `*` comme première étiquette crée un nom générique, comme `*.example.ca`.
- Un nom peut contenir des lettres, des chiffres, des traits d’union et des traits de soulignement,
  comme dans `_dmarc`.

## Valeurs

- Entrez les noms d’hôte au complet, comme `mail.example.ca`. ZCP ajoute le point final. Un nom
  d’hôte n’est jamais lu comme relatif à la zone.
- Une adresse IP n’est pas une valeur de nom d’hôte valide. Faites pointer un nom vers une adresse
  avec un enregistrement `A` ou `AAAA`.
- Chaque valeur figure une seule fois dans un jeu.

## TTL

Le **TTL (secondes)** indique combien de temps les résolveurs peuvent garder la réponse. C’est un
nombre entier de 60 à 86400. La valeur par défaut est de 3600 (une heure).

Baissez le TTL à 300 la veille d’un changement prévu, pour que le changement atteigne les résolveurs
plus vite. Remontez-le une fois le jeu stable.

## Plusieurs valeurs par nom et par type

Un jeu d’enregistrements contient de 1 à 100 valeurs. Pour ajouter une valeur à un nom et à un type
qui ont déjà un jeu, sélectionnez **Modifier** sur ce jeu et ajoutez la valeur sur une nouvelle
ligne. C’est le cas, par exemple, d’une deuxième adresse `A`, d’un deuxième serveur `MX` ou d’une
troisième valeur `TXT`.

La console refuse un nouveau jeu dont le nom et le type existent déjà : **Un jeu d’enregistrements
porte déjà ce nom et ce type. Ouvrez le jeu existant pour le modifier.**

Pour retirer une valeur, modifiez le jeu et supprimez cette ligne. Pour retirer toutes les valeurs,
supprimez le jeu.

## SRV

Un jeu d’enregistrements `SRV` publie l’hôte et le port d’un service. Son nom commence par le
service et le protocole, comme `_sip._tcp`. Entrez chaque valeur sous la forme priorité, poids, port
et cible, par exemple `10 5 5060 sip.example.ca`.

## Modèles d’enregistrements

Les **Modèles d’enregistrements** ajoutent en une étape les jeux d’enregistrements dont un service a
besoin.

1. Ouvrez la zone. Sous **Modèles d’enregistrements**, choisissez le **Modèle**.
2. Remplissez les champs du modèle.
3. Sélectionnez **Aperçu**. La console énumère les **Jeux d’enregistrements écrits**.
4. Si le modèle doit modifier des jeux existants, ils sont énumérés sous **Jeux d’enregistrements
   remplacés**. Sélectionnez **Remplacer les jeux d’enregistrements ci-dessus** pour continuer, ou
   modifiez d’abord ces jeux.
5. Sélectionnez **Appliquer le modèle**.

La console affiche **Le modèle a été appliqué.**

Les modèles comprennent **Website**, **Let's Encrypt certificates only**, **SPF**, **DMARC**, **DKIM
key**, et des modèles pour des fournisseurs de courriel courants. La console affiche les noms des
modèles et de leurs champs en anglais. Un modèle ajoute ses valeurs `TXT` et `CAA` à côté des
valeurs existantes. Deux valeurs qui ont le même usage sous un même nom entrent en conflit, comme
deux valeurs SPF.

## Limites connues

- Un `CNAME` ne peut partager son nom avec aucun autre enregistrement, et il contient une seule
  valeur.
- `CNAME` et `NS` ne peuvent pas être définis sur le nom de la zone elle-même.
- Un nom générique ne peut pas contenir de jeu `NS`.
- Le nom et le type d’un jeu d’enregistrements ne peuvent pas changer. Ajoutez un nouveau jeu, puis
  supprimez l’ancien. Si un `CNAME` prend le nom d’un autre jeu, ou lui cède le sien, supprimez
  d’abord les anciens jeux de ce nom. Cela ne s’applique jamais au nom de la zone, où un `CNAME`
  n’est pas permis.
- La console n’ajoute pas de jeux d’enregistrements `DS` ni `PTR`.
- Une zone contient jusqu’à 5 000 jeux d’enregistrements, sauf si ZSoftly a fixé une autre limite
  pour le compte.

## Qui peut modifier les enregistrements

Le propriétaire et les membres du compte peuvent ajouter, modifier et supprimer des jeux
d’enregistrements et appliquer des modèles. Un administrateur de la facturation peut les lire. Un
jeton d’API personnel peut les lire avec l’[API](/fr/public-cloud/dns/api/), mais il ne peut pas les
modifier.

Voir aussi : [Vue d’ensemble du DNS](/fr/public-cloud/dns/overview),
[Exemples pratiques](/fr/public-cloud/dns/examples),
[Dépannage](/fr/public-cloud/dns/troubleshooting)
