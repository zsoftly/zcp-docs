---
title: Configurer le DNS d’authentification des courriels
description:
  Publiez et vérifiez des jeux d’enregistrements DKIM et DMARC dédiés dans une zone DNS ZCP
  existante, depuis la console.
sidebar:
  label: Configurer le DNS d’authentification des courriels
---

Les enregistrements DNS d’authentification des courriels aident les systèmes de réception à
distinguer les messages envoyés par vos systèmes autorisés de ceux qui usurpent votre domaine. Ce
tutoriel configure des jeux d’enregistrements DKIM et DMARC dédiés dans une zone DNS ZCP existante,
depuis la console. Il explique aussi comment gérer SPF de façon sûre.

Dans ZCP, un jeu d’enregistrements regroupe toutes les valeurs d’un nom et d’un type, par exemple
toutes les valeurs `TXT` de `_dmarc.example.ca`. Vous ajoutez et modifiez des jeux complets dans la
console. Un jeton d’API personnel peut lire les zones et les jeux d’enregistrements, mais ne peut
pas les modifier.

À la fin, vous aurez :

- un inventaire de la zone DNS et des systèmes autorisés à envoyer des courriels;
- un jeu d’enregistrements DKIM ou un CNAME publié au sélecteur fourni par le prestataire;
- un jeu d’enregistrements DMARC en mode surveillance, qui envoie ses rapports à une boîte aux
  lettres que vous contrôlez;
- une routine de vérification du DNS et des courriels authentifiés de chaque expéditeur.

Ce guide suppose que ZCP sert déjà la zone. Pour créer une zone et la déléguer chez votre
registraire, consultez la [vue d’ensemble du DNS](/fr/public-cloud/dns/overview).

:::caution

Les enregistrements DNS ne sont qu’une partie de la sécurité des courriels. Publier un
enregistrement DKIM n’active pas la signature dans le système émetteur, et publier DMARC ne prouve
pas que chaque expéditeur le réussit. Testez les courriels reçus après chaque modification.

:::

## Avant de commencer

Il vous faut :

- une zone DNS ZCP active pour un domaine que vous contrôlez;
- le rôle de propriétaire ou de membre du compte. Un administrateur de la facturation ne peut pas
  modifier les jeux d’enregistrements;
- l’accès à chaque système qui envoie des courriels avec le domaine, notamment les applications, les
  notifications, le soutien, la facturation, le marketing et les alertes d’appareils ou de services;
- une boîte aux lettres réservée aux rapports agrégés DMARC, par exemple `dmarc-reports@example.ca`;
- les instructions DKIM et SPF exactes de chaque système émetteur.

Les noms `example.ca` de ce guide sont des exemples. Remplacez-les par un domaine que vous
contrôlez. Ne collez jamais de clé DKIM privée dans le DNS. Le DNS publie seulement une clé publique
ou une cible CNAME fournie par le prestataire.

## Inventorier la zone et les expéditeurs

Commencez par noter l’état actuel :

1. Dans le menu de la console, ouvrez **DNS et DNSSEC**, puis ouvrez la zone.
2. Sous **Fichier de zone**, sélectionnez **Télécharger le fichier de zone**. Conservez le fichier
   dans votre suivi de changement. Il liste les jeux d’enregistrements à préserver et sert de
   référence pour revenir en arrière.
3. Sous **Délégation**, notez les serveurs de noms de la zone.

Interrogez les deux serveurs de noms pour les enregistrements concernés. Remplacez `example.ca` par
votre domaine, et les noms d’exemple `ns1` et `ns2` par les serveurs de noms affichés sous
**Délégation**.

```bash
for ns in ns1.example.net ns2.example.net; do
  dig TXT example.ca "@$ns" +short
  dig TXT _dmarc.example.ca "@$ns" +short
  dig TXT selector._domainkey.example.ca "@$ns" +short
  dig CNAME selector._domainkey.example.ca "@$ns" +short
done
```

Répertoriez chaque expéditeur légitime, le domaine utilisé dans l’adresse From visible, le domaine
d’expéditeur d’enveloppe et son sélecteur DKIM ou ses instructions CNAME. Incluez les systèmes qui
n’envoient qu’occasionnellement. Désignez un responsable qui approuve les changements et examine les
rapports DMARC. Conservez cet inventaire avec les valeurs des enregistrements et la date du dernier
test de chaque expéditeur.

:::caution

Ne supprimez pas et ne remplacez pas le jeu `TXT` racine (`@`) pour ajouter SPF. Il peut contenir
des valeurs de vérification de domaine sans rapport. N’ajoutez pas de deuxième politique SPF à un
domaine d’expéditeur d’enveloppe. SPF n’autorise qu’une seule politique par domaine, avec au plus 10
recherches DNS. Il est donc risqué d’ajouter des inclusions `include` sans les vérifier. Utilisez la
valeur complète fournie par les systèmes autorisés, puis validez-la avant de modifier la
configuration des courriels en production.

:::

## Comprendre les noms d’enregistrement

SPF, DKIM et DMARC utilisent des noms DNS différents et répondent à des questions distinctes.

- **SPF** est une politique `TXT` au domaine d’expéditeur d’enveloppe. Quand ce domaine est la
  racine de la zone, le nom est `@`. Il peut aussi être un sous-domaine, comme `bounce.example.ca`.
  Conservez une politique unique et complète, et comptez les recherches DNS de toutes les inclusions
  autorisées.
- **DKIM** est un enregistrement `TXT` ou un `CNAME` à `<selector>._domainkey.example.ca`. Il permet
  aux destinataires d’obtenir la clé publique qui valide la signature d’un message.
- **DMARC** est un enregistrement `TXT` à `_dmarc.example.ca`. Il indique aux destinataires quelle
  politique appliquer quand aucune authentification ne concorde avec le domaine From visible, et il
  demande des rapports.

Pour réussir DMARC, SPF ou DKIM doit authentifier le message avec un domaine qui concorde avec le
domaine From visible. La configuration DNS seule ne suffit pas. Configurez chaque système émetteur
pour qu’il utilise le bon domaine, activez sa signature DKIM et envoyez un message de test après la
publication.

Pour une référence normative sur le choix des enregistrements SPF et la limite de recherches,
consultez la [RFC 7208](https://www.rfc-editor.org/info/rfc7208).

## Publier DKIM et DMARC

Vérifiez que le nom du sélecteur et `_dmarc` n’ont pas encore de jeu d’enregistrements. Consultez la
liste **Jeux d’enregistrements** de la zone et les réponses `dig` des deux serveurs de noms. Un
délai d’attente dépassé, un `SERVFAIL` ou un `REFUSED` ne vous autorise pas à créer un
enregistrement. Si un jeu existe déjà, arrêtez-vous et trouvez son responsable.

Ajoutez le jeu DKIM. Utilisez `TXT` seulement si l’expéditeur a fourni une valeur TXT :

1. Ouvrez la zone. Sous **Jeux d’enregistrements**, sélectionnez **Ajouter un jeu
   d’enregistrements**.
2. Entrez le nom relatif à la zone, comme `mailer1._domainkey`. N’entrez pas le nom de domaine
   complet.
3. Choisissez le type `TXT` et entrez `3600` dans **TTL (secondes)**.
4. Collez la clé publique fournie par l’expéditeur, sur une ligne et sans guillemets. ZCP découpe
   une longue valeur en chaînes, comme l’exige le DNS.
5. Sélectionnez **Enregistrer le jeu d’enregistrements**.

Si le système émetteur a fourni un CNAME, choisissez le type `CNAME` et entrez sa cible exacte. Ne
créez pas aussi un jeu `TXT` pour le même nom. Un `CNAME` ne peut pas coexister avec d’autres
enregistrements du même nom.

Ajoutez le jeu DMARC en mode surveillance. La boîte de rapports doit exister et son responsable doit
examiner les rapports.

1. Sélectionnez **Ajouter un jeu d’enregistrements**.
2. Entrez `_dmarc` comme nom, choisissez `TXT` et entrez `3600` dans **TTL (secondes)**.
3. Entrez la valeur `v=DMARC1; p=none; rua=mailto:dmarc-reports@example.ca`.
4. Sélectionnez **Enregistrer le jeu d’enregistrements**.

Les **Modèles d’enregistrements** peuvent aussi ajouter des enregistrements SPF, DKIM et DMARC en
une étape. Choisissez le **Modèle**, remplissez ses champs et sélectionnez **Aperçu**. Si l’aperçu
affiche des **Jeux d’enregistrements remplacés**, arrêtez-vous et examinez-les. Si le modèle
remplace le jeu `TXT` racine, ce jeu perd ses autres valeurs. Sélectionnez **Appliquer le modèle**
seulement si l’aperçu montre exactement le changement prévu.

### SPF

Un jeu d’enregistrements regroupe toutes les valeurs de son nom et de son type. Pour ajouter SPF à
la racine de la zone, sélectionnez **Modifier** sur le jeu `TXT` `@`, ou ajoutez le jeu s’il
n’existe pas. Ajoutez sur une nouvelle ligne la politique SPF complète fournie par tous les
expéditeurs autorisés. Conservez toutes les autres valeurs. Faites-le seulement si aucune valeur du
jeu ne commence par `v=spf1`. Utilisez `v=spf1 -all` seulement si aucun système n’est autorisé à
envoyer des courriels avec ce domaine.

Si quelqu’un d’autre a changé le jeu pendant votre modification, la console affiche ses valeurs
actuelles. Examinez-les et refaites votre changement.

## Vérifier le DNS et les courriels reçus

Interrogez d’abord les deux serveurs de noms affichés sous **Délégation**. Interrogez ensuite un
résolveur récursif public, une fois la délégation et les caches à jour.

```bash
for ns in ns1.example.net ns2.example.net; do
  dig TXT mailer1._domainkey.example.ca "@$ns" +short
  dig TXT _dmarc.example.ca "@$ns" +short
done

dig TXT mailer1._domainkey.example.ca @1.1.1.1 +short
dig TXT _dmarc.example.ca @1.1.1.1 +short
```

Pour un sélecteur fondé sur un CNAME, remplacez la première requête `TXT` par `CNAME`. Comparez la
réponse avec les instructions exactes du système émetteur. Une recherche DNS réussie ne prouve pas
que l’expéditeur signe les messages. Ce n’est que la première vérification.

Envoyez un message de chaque source légitime vers une boîte de test que vous contrôlez. Examinez les
en-têtes du message reçu chez un destinataire de confiance. Son en-tête `Authentication-Results`
doit indiquer les résultats d’authentification du message. Confirmez que le domaine From visible
concorde avec le domaine authentifié par une vérification SPF ou DKIM réussie. Testez les réponses,
les avis d’application, les courriels transférés et chaque chemin d’envoi qui utilise un autre
expéditeur d’enveloppe ou un autre sélecteur.

## Faire passer DMARC de la surveillance à l’application

Commencez avec `p=none` et recueillez les rapports. Rapprochez chaque source des rapports de votre
inventaire d’expéditeurs. Avant de changer la politique, ajoutez les signatures DKIM et les
autorisations SPF manquantes, et corrigez les défauts d’alignement.

Quand les rapports et les tests de livraison montrent que le trafic légitime s’authentifie
correctement, passez à `p=quarantine`. Continuez l’examen pendant le changement. Passez à `p=reject`
seulement quand vous comprenez et acceptez les échecs restants. Des systèmes intermédiaires peuvent
transférer ou modifier des messages signés. Incluez ces chemins dans votre examen avant de durcir la
politique.

Pour changer la politique, sélectionnez **Modifier** sur le jeu `TXT` `_dmarc`, changez la valeur et
sélectionnez **Enregistrer le jeu d’enregistrements**. Avant chaque changement, téléchargez le
fichier de zone ou copiez la valeur actuelle. Si les tests de livraison échouent, rétablissez cette
valeur exacte. Les résolveurs peuvent garder l’ancienne réponse jusqu’à la fin de son TTL.

## Intégrer le DNS à votre programme de sécurité des courriels

Examinez régulièrement les rapports DMARC, l’inventaire des expéditeurs, les changements DNS et les
preuves de test. Faites examiner chaque nouveau système avant qu’il utilise votre domaine. Supprimez
de SPF les expéditeurs mis hors service. Une fois les files de courriel vidées et les vérifications
terminées, supprimez aussi les sélecteurs DKIM et la configuration de signature inutilisés.

Le DNS ne remplace pas les autres contrôles de sécurité :

- Exigez l’authentification multifacteur pour l’accès administrateur et DNS.
- Appliquez le moindre privilège et examinez les accès de récupération, le transfert, la délégation
  et le retrait des accès lors du départ d’un employé.
- Ajustez le filtrage entrant et les contrôles contre l’usurpation, puis examinez les résultats de
  quarantaine et réduisez les exceptions.
- Examinez l’appartenance aux groupes externes et les paramètres de partage de données.
- Traitez les certificats de chiffrement des messages et les fonctions de courriel liées à l’IA
  comme des décisions distinctes sur les destinataires, la récupération des clés, l’accès aux
  données et les coûts.

Pour les décisions de politique et de responsabilité derrière ce travail technique, lisez
[Email Security Needs an Owner](https://zsoftly.ca/blog/email-security-needs-an-owner) (en anglais).

## Prochaines étapes

- [Vue d’ensemble du DNS](/fr/public-cloud/dns/overview) pour les zones et la délégation.
- [Enregistrements TXT](/fr/public-cloud/dns/records/txt) pour des exemples de recherche directe.
- [Dépannage DNS](/fr/public-cloud/dns/troubleshooting) pour les vérifications DNS faisant autorité
  et récursives.
