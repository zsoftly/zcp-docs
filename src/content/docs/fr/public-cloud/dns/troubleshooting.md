---
title: Dépannage DNS
description:
  Corrigez les problèmes courants des zones DNS et des jeux d’enregistrements de ZCP. Messages de la
  console, délégation, DNSSEC et changements qui n’ont pas encore atteint les résolveurs.
---

Commencez par le message que la console affiche. Chaque message ci-dessous est accompagné de sa
solution.

## Vérifier ce que voient les résolveurs

Interrogez un résolveur public pour le nom et le type :

```bash
dig @1.1.1.1 +short A www.example.ca
dig @1.1.1.1 NS example.ca
```

Lisez d’abord le `status` dans l’en-tête de la réponse `NS`. `SERVFAIL` signifie que le résolveur
n’a pas pu répondre, souvent à cause d’un problème DNSSEC : voyez [DNSSEC](#dnssec). Si le statut
est `NOERROR` et que la réponse n’énumère pas les serveurs de noms que la zone énumère sous
**Serveurs de noms**, le domaine n’est pas délégué à ZCP. Les résolveurs interrogent encore les
anciens serveurs de noms, et vos jeux d’enregistrements chez ZCP ne sont pas utilisés.

## Le changement n’apparaît pas

Les résolveurs peuvent garder une ancienne réponse jusqu’à l’expiration de son TTL. Avec le TTL par
défaut de 3600, l’attente peut aller jusqu’à une heure. Baissez le TTL avant un changement prévu.
Voyez [TTL](/fr/public-cloud/dns/records#ttl).

## Création d’une zone

- **Ce nom ne peut pas être utilisé pour une zone.** Le nom est réservé. Choisissez un autre nom.
- **Un autre compte détient déjà ce nom.** Un autre compte a vérifié ce nom, son domaine parent ou
  l’un de ses sous-domaines. Communiquez avec le soutien si le domaine vous appartient.
- **Ce compte a déjà une zone de ce nom.** Ouvrez la zone existante.
- **Ce compte a atteint son nombre de zones DNS.** Supprimez une zone dont vous n’avez plus besoin,
  ou communiquez avec le soutien.
- **Ce nom a été libéré récemment et est réservé pendant 30 jours.** Choisissez un autre nom, ou
  attendez.
- **Ce nom est déjà hébergé ailleurs chez ZSoftly. Communiquez avec le soutien pour le déplacer.**

## Vérification

- **L’enregistrement TXT est introuvable pour l’instant.** Vérifiez que le nom de l’enregistrement
  commence par `_zcp-challenge.` et que la valeur correspond à celle de la console. Ajoutez
  l’enregistrement là où le DNS du domaine est servi aujourd’hui, pas dans la nouvelle zone.
  Attendez quelques minutes, puis sélectionnez de nouveau **Vérifier**.
- **Le délai de vérification est passé.** Supprimez la zone et créez-la de nouveau pour obtenir un
  nouvel enregistrement.
- **Le DNS public n’a pas pu être lu pour l’instant.** Réessayez dans quelques minutes.

## Délégation

**Non déléguée à ZSoftly** signifie que le DNS public ne renvoie pas encore les serveurs de noms de
ZCP pour le domaine.

1. Chez le registraire, vérifiez que les serveurs de noms du domaine sont exactement ceux que la
   zone énumère.
2. Attendez que le changement atteigne le DNS public. Cela peut prendre quelques heures.
3. Sélectionnez de nouveau **Vérifier la délégation**.

## Jeux d’enregistrements

- **Un jeu d’enregistrements porte déjà ce nom et ce type.** Sélectionnez **Modifier** sur le jeu
  existant et ajoutez votre valeur sur une nouvelle ligne.
- **Cet enregistrement entre en conflit avec un autre, comme un CNAME à côté d’autres
  enregistrements.** Un nom qui a un `CNAME` ne contient aucun autre enregistrement. Supprimez les
  autres jeux de ce nom, ou utilisez un autre nom.
- **Ce type d’enregistrement ne peut pas être défini sur le nom de la zone elle-même.** `CNAME` et
  `NS` ne sont pas permis au nom `@`. Utilisez un jeu `A` ou `AAAA` à ce nom.
- **Ce jeu d’enregistrements a changé depuis que vous l’avez ouvert.** Une autre personne a
  enregistré le jeu. La console affiche ses valeurs actuelles. Refaites votre modification.
- **Cette zone a atteint son nombre de jeux d’enregistrements.** Supprimez les jeux dont vous n’avez
  plus besoin, ou communiquez avec le soutien.
- **Le modèle changerait des enregistrements existants.** Sélectionnez **Remplacer les jeux
  d’enregistrements ci-dessus**, ou modifiez d’abord ces jeux.
- **Trop de changements en peu de temps.** Attendez une minute, puis réessayez.

## Autorisations

- **Votre rôle dans ce compte ne permet pas ce changement.** Seul le propriétaire gère les zones et
  DNSSEC. Le propriétaire et les membres modifient les jeux d’enregistrements.
- **Pour ce changement, reconnectez-vous avec votre deuxième facteur.** Sélectionnez **Se
  reconnecter**, puis refaites le changement.

## DNSSEC

- **DNSSEC doit rester actif tant que la zone parente publie un enregistrement DS.** Retirez d’abord
  les enregistrements DS de la zone chez votre registraire, puis sélectionnez de nouveau
  **Désactiver DNSSEC**.
- **DNSSEC doit rester actif jusqu’à la fin du délai de sécurité.** Réessayez après l’heure que la
  console affiche.
- **Votre registraire publie un autre enregistrement DS.** Remplacez les enregistrements DS chez
  votre registraire par ceux que la zone affiche.

Vérifiez que la zone parente publie les enregistrements DS :

```bash
dig +dnssec +short DS example.ca
```

## Supprimer une zone

- **Désactivez la protection contre la suppression avant de supprimer la zone.** Sous **Paramètres
  de la zone**, désactivez la **Protection contre la suppression**.
- **Désactivez DNSSEC avant de supprimer la zone.** Voyez
  [Désactiver DNSSEC](/fr/public-cloud/dns/overview#désactiver-dnssec).

## Toujours bloqué

- **Cette zone doit être vérifiée par le soutien ZSoftly avant de pouvoir être modifiée.** Ouvrez un
  billet de soutien avec le nom de la zone.
- **Le DNS n’est pas disponible pour l’instant.** Réessayez dans quelques minutes. Si le problème
  persiste, communiquez avec le soutien.

Voir aussi : [Vue d’ensemble du DNS](/fr/public-cloud/dns/overview),
[Enregistrements DNS](/fr/public-cloud/dns/records)
