---
title: Vue d’ensemble du DNS
description:
  Hébergez le DNS de vos domaines chez ZCP. Créez une zone, prouvez que le domaine vous appartient,
  faites pointer le domaine vers la zone et gérez DNSSEC dans la console.
---

La création de zones DNS hébergées est actuellement fermée dans la console. L’hébergement DNS est un
service à l’échelle du compte. Consultez la
[disponibilité des services](/fr/public-cloud/getting-started/regional-service-availability/) avant
de créer une zone. Changer la région de calcul ne modifie pas la délégation du domaine.

ZCP héberge le DNS de vos domaines. Une **zone** contient les jeux d’enregistrements d’un domaine ou
d’un sous-domaine, comme `example.ca` ou `boutique.example.ca`. ZCP répond pour la zone dès que le
domaine pointe vers les serveurs de noms de ZCP. Vous n’avez besoin ni d’un environnement
infonuagique ni d’un serveur pour utiliser le DNS.

L’hébergement DNS est gratuit. Votre facture indique l’utilisation du DNS sans frais.
L’enregistrement, le transfert et le renouvellement d’un domaine sont des achats distincts. Voyez
[Domaines](/fr/public-cloud/dns/domains).

## Fonctionnement

1. Créez une zone pour votre domaine.
2. Prouvez que le domaine vous appartient avec un enregistrement TXT.
3. Ajoutez vos jeux d’enregistrements pendant que votre fournisseur DNS actuel sert encore le
   domaine.
4. Chez le registraire du domaine, remplacez les serveurs de noms du domaine par ceux que la zone
   énumère.
5. Vérifiez la délégation dans la console.

Chaque étape est décrite ci-dessous. Les types d’enregistrements sont sur la page
[Enregistrements DNS](/fr/public-cloud/dns/records).

## Ouvrir le DNS dans la console

1. Connectez-vous à la console à l’adresse `https://console.zcp.zsoftly.ca`.
2. Dans le menu, sous **Domaines, DNS et courriel**, ouvrez **DNS**, puis **Zones DNS**.

La page **Zones DNS** énumère les zones du compte, avec les colonnes **Type**, **État** et
**DNSSEC**. L’onglet **DNSSEC** donne l’état DNSSEC de chaque zone et le nombre d’enregistrements DS
qu’elle publie.

## Types de zone

- **Votre domaine** : un domaine ou un sous-domaine qui vous appartient. ZCP le sert une fois que
  vous avez prouvé qu’il vous appartient. Un domaine enregistré ou transféré chez ZCP est vérifié
  tout de suite.
- **Sous-domaine ZSoftly** : un nom sous un domaine de ZSoftly, prêt tout de suite, sans preuve. La
  console offre ce type seulement si ZSoftly a configuré un tel domaine.

Une zone affiche l’un de ces états :

- **En attente de vérification** : ZCP attend l’enregistrement TXT qui prouve que le domaine vous
  appartient.
- **Création en cours** : ZCP crée la zone. Elle est habituellement prête en une minute.
- **Active** : ZCP sert la zone.
- **Suppression en cours** : ZCP retire la zone.

## Qui peut faire quoi

- Chaque membre du compte peut lire les zones, les jeux d’enregistrements, les modèles
  d’enregistrements et DNSSEC.
- Le propriétaire et les membres peuvent ajouter, modifier et supprimer des jeux d’enregistrements,
  appliquer des modèles et vérifier la délégation. Un administrateur de la facturation n’a pas ces
  droits.
- Seul le propriétaire peut créer, vérifier ou supprimer une zone, modifier sa protection contre la
  suppression et activer ou désactiver DNSSEC.

Pour supprimer une zone, activer DNSSEC ou le désactiver, vous devez avoir utilisé votre deuxième
facteur depuis moins de 15 minutes. Sinon, reconnectez-vous. Sélectionnez **Se reconnecter** quand
la console le demande.

## Créer une zone

1. Sur la page **Zones DNS**, sélectionnez **Créer une zone**.
2. Choisissez le **Type de zone** : **Votre domaine** ou **Sous-domaine ZSoftly**.
3. Pour votre domaine, entrez le **Nom de domaine**, par exemple `example.ca`. Pour un sous-domaine
   ZSoftly, entrez le **Nom**. Le formulaire affiche le nom complet de la zone.
4. Facultatif : entrez une **Description (facultative)**.
5. Sélectionnez **Créer la zone**.

La console refuse un nom dans ces cas :

- **Ce nom ne peut pas être utilisé pour une zone.** Le nom est réservé.
- **Un autre compte détient déjà ce nom.**
- **Ce compte a déjà une zone de ce nom.**
- **Ce compte a atteint son nombre de zones DNS.**
- **Ce nom a été libéré récemment et est réservé pendant 30 jours.** Pendant 30 jours, les autres
  comptes ne peuvent pas utiliser un sous-domaine ZSoftly supprimé.

## Prouver que le domaine vous appartient

Une nouvelle zone de type **Votre domaine** attend un enregistrement TXT. Un domaine enregistré ou
transféré chez ZCP saute cette étape.

1. Ouvrez la zone. La section **Vérifiez que ce domaine vous appartient** affiche le **Nom de
   l’enregistrement** et la **Valeur de l’enregistrement**. Le nom est `_zcp-challenge.` suivi du
   nom de la zone, par exemple `_zcp-challenge.example.ca`.
2. Ajoutez un enregistrement TXT avec ce nom et cette valeur là où le DNS du domaine est servi
   aujourd’hui.
3. Dans la console, sélectionnez **Vérifier**. Le nouvel enregistrement peut prendre quelques
   minutes à s’afficher dans le DNS public.

Quand la vérification réussit, la console affiche **Le domaine est vérifié. ZSoftly sert maintenant
la zone.**

Vérifiez dans les 7 jours. La console affiche la date limite. Passé ce délai, supprimez la zone et
créez-la de nouveau pour obtenir un nouvel enregistrement. Tant qu’une zone n’est pas vérifiée, son
nom n’est pas réservé : si un autre compte vérifie ce nom avant vous, il l’obtient.

## Faire pointer le domaine vers la zone

ZSoftly gère les serveurs de noms d’un **sous-domaine ZSoftly**. Sautez cette section pour ce type.

Pour votre propre domaine :

:::caution

Si le domaine utilise DNSSEC chez son fournisseur actuel, retirez d’abord ses enregistrements DS
chez le registraire, ou dans la zone parente chez son fournisseur DNS pour un sous-domaine. Attendez
que le TTL des anciens enregistrements DS soit écoulé avant de changer les serveurs de noms, sinon
les résolveurs qui valident rejettent les réponses de la zone. Activez DNSSEC dans ZCP après le
changement, puis attendez que le TTL des anciens serveurs de noms soit écoulé avant de publier les
nouveaux enregistrements DS chez le registraire, ou dans la zone parente pour un sous-domaine.

:::

1. Ouvrez la zone. La section **Délégation** énumère les serveurs de noms à utiliser. La même liste
   figure sous **Serveurs de noms**, en haut de la zone.
2. Chez le registraire du domaine, remplacez les serveurs de noms du domaine par ceux-là. Pour un
   sous-domaine comme `shop.example.ca`, ajoutez-les plutôt sous forme de jeu `NS` nommé `shop` dans
   la zone parente, celle de `example.ca`.
3. Dans la console, sélectionnez **Vérifier la délégation**.

**Délégation** indique **Déléguée à ZSoftly** dès que le DNS public renvoie les serveurs de noms de
ZCP pour le domaine. D’ici là, elle indique **Non déléguée à ZSoftly** et énumère les serveurs de
noms que le DNS public renvoie.

:::tip

Ajoutez vos jeux d’enregistrements avant de changer les serveurs de noms. Le site Web et le courriel
du domaine continuent ainsi de fonctionner quand le changement atteint les résolveurs.

:::

Pour un domaine enregistré chez ZCP, réglez les serveurs de noms sur la page du domaine. Voyez
[Domaines](/fr/public-cloud/dns/domains#régler-les-serveurs-de-noms).

## Activer DNSSEC

DNSSEC permet aux résolveurs de vérifier que les réponses d’une zone sont authentiques. Seul le
propriétaire peut l’activer ou le désactiver.

1. Ouvrez la zone. Sous **DNSSEC**, sélectionnez **Activer DNSSEC**, puis confirmez. ZCP commence à
   signer la zone et affiche chaque **Enregistrement DS** à publier.
2. Pour votre propre domaine, copiez les enregistrements DS et publiez-les chez votre registraire.
   Pour un de vos sous-domaines, comme `shop.example.ca`, publiez-les plutôt chez le fournisseur DNS
   qui héberge la zone parente. La chaîne de confiance n’existe que si la zone parente est aussi
   signée. La console n’ajoute pas de jeux d’enregistrements `DS`. Pour un sous-domaine ZSoftly,
   ZSoftly gère la zone parente et vous sautez cette étape.
3. Ouvrez la zone de nouveau plus tard. La section **DNSSEC** indique si votre registraire publie
   les enregistrements DS : **Votre registraire publie ces enregistrements DS.** signifie que les
   résolveurs peuvent valider la zone.

Rien ne change pour les résolveurs tant que les enregistrements DS ne sont pas publiés.

## Désactiver DNSSEC

1. Pour votre propre domaine, retirez d’abord les enregistrements DS de la zone chez votre
   registraire, ou dans la zone parente pour un de vos sous-domaines.
2. Ouvrez la zone. Sous **DNSSEC**, sélectionnez **Désactiver DNSSEC**, puis confirmez.

ZCP cesse de signer seulement quand le registraire ne publie plus les enregistrements DS et qu’un
délai de sécurité est écoulé. Ce délai correspond à la dernière durée de vie DS observée par ZCP,
plus une heure. Si ZCP n’a jamais observé d’enregistrement DS, le délai est de 25 heures. Si vous
essayez trop tôt, la console affiche l’heure à laquelle réessayer.

## Télécharger le fichier de zone

Sous **Fichier de zone**, sélectionnez **Télécharger le fichier de zone**. Le fichier contient les
jeux d’enregistrements de la zone au format de fichier de zone, pour les conserver ou les déplacer.
La console n’importe pas de fichier de zone.

## Protéger ou supprimer une zone

Sous **Paramètres de la zone** :

- **Protection contre la suppression** : tant qu’elle est activée, la zone ne peut pas être
  supprimée. Sélectionnez-la pour l’activer ou la désactiver.
- **Supprimer la zone** : sélectionnez cette option, lisez le message et confirmez avec **Supprimer
  la zone**. ZCP cesse de servir la zone et retire ses jeux d’enregistrements. Les domaines qui
  pointent vers la zone ne se résolvent plus. Cette action est irréversible.

Désactivez la protection contre la suppression et DNSSEC avant de supprimer une zone.

## DNS inverse

Le DNS inverse donne un nom à une adresse IPv4 publique de votre compte, comme `mail.example.ca`.

1. Dans le menu, sous **DNS**, ouvrez **DNS inverse**.
2. Sélectionnez **Modifier** sur l’adresse, entrez le nom et sélectionnez **Enregistrer**.
3. Pour revenir au nom générique, sélectionnez **Rétablir le nom générique**, puis **Confirmer le
   rétablissement**.

Le nom doit déjà pointer vers l’adresse : ajoutez d’abord un enregistrement `A` pour ce nom. Le DNS
inverse n’est pas offert pour les adresses IPv6, ni pour certaines plages d’adresses. Pour
celles-ci, ouvrez un billet de soutien.

## Limites

- 50 zones par compte et 5 000 jeux d’enregistrements par zone, sauf si ZSoftly a fixé d’autres
  limites pour le compte.
- 120 changements DNS par minute par compte.
- 7 jours pour vérifier une nouvelle zone de votre propre domaine.

## Tarifs

L’hébergement DNS est gratuit. L’enregistrement, le transfert ou le renouvellement d’un domaine est
un achat distinct. Voyez [Domaines](/fr/public-cloud/dns/domains#tarifs).

## Façons de gérer le DNS

- **Console** : toutes les étapes décrites sur ces pages.
- **API** : un jeton d’API personnel peut lire les zones, les jeux d’enregistrements, DNSSEC et le
  DNS inverse. Pour faire une modification, une personne doit être connectée à la console. Voyez
  [Lire le DNS avec l’API](/fr/public-cloud/dns/api/).

## Prochaines étapes

- [Domaines](/fr/public-cloud/dns/domains) : enregistrer, transférer, renouveler ou connecter un
  domaine.
- [Enregistrements DNS](/fr/public-cloud/dns/records) : les jeux d’enregistrements et leurs types.
- [Exemples pratiques](/fr/public-cloud/dns/examples) : des configurations courantes, étape par
  étape.
- [Dépannage](/fr/public-cloud/dns/troubleshooting) : les messages de la console et leurs solutions.
