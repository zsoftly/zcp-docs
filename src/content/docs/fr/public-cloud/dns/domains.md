---
title: Domaines
description:
  Enregistrez, transférez, renouvelez et gérez des noms de domaine dans la console ZCP, connectez un
  domaine enregistré ailleurs et servez-les depuis une zone DNS de ZCP.
---

Les nouvelles commandes de domaines sont actuellement fermées dans la console. L’enregistrement et
le transfert de domaines s’effectuent à l’échelle du compte. Consultez la
[disponibilité des services](/fr/public-cloud/getting-started/regional-service-availability/) avant
de planifier un achat. Changer la région de calcul n’active pas la commande de domaines.

La page **Domaines** énumère les noms de domaine de votre compte, avec leur état, leur date
d’expiration et leur réglage de renouvellement automatique. Vous pouvez y enregistrer un nouveau
domaine, en transférer un ou le renouveler. Vous pouvez aussi y connecter à une
[zone DNS](/fr/public-cloud/dns/overview) un domaine enregistré ailleurs.

## Ouvrir les domaines dans la console

1. Connectez-vous à la console à l’adresse `https://console.zcp.zsoftly.ca`.
2. Dans le menu, sous **Domaines, DNS et courriel**, ouvrez **Domaines**.

La page **Domaines** a les onglets **Vos domaines**, **Enregistrer**, **Transfert entrant**,
**Renouvellements** et **Connexion externe**. Le menu mène aussi à **Mes domaines**, **Enregistrer
un domaine**, **Transferts** et **Renouvellements**.

## Avant de commencer

- Pour enregistrer, transférer ou renouveler un domaine, ou activer le renouvellement automatique,
  votre compte doit avoir une approbation commerciale. Sans elle, la console indique que les
  nouveaux services payants ne sont pas disponibles.
- Ajoutez d’abord une carte de paiement sur la page de facturation. Les commandes de domaines se
  paient par carte. Voyez [Facturation](/fr/public-cloud/billing).
- Certaines actions exigent votre deuxième facteur depuis moins de 15 minutes : modifier les
  contacts, les serveurs de noms, le verrouillage de transfert, la confidentialité WHOIS ou DNSSEC,
  et demander un code d’autorisation. Au besoin, reconnectez-vous.

## Tarifs

L’hébergement DNS est gratuit. L’enregistrement, le transfert ou le renouvellement d’un domaine est
un achat auprès d’un tiers :

- Vous le payez par carte, au plein prix affiché dans la console.
- Il a sa propre facture.
- Il n’utilise jamais le crédit de votre compte.

La confidentialité WHOIS peut être payante. La console indique quand elle est gratuite.

## Enregistrer un domaine

1. Ouvrez l’onglet **Enregistrer**, ou sélectionnez **Acheter un domaine**.
2. Entrez le **Nom de domaine**, par exemple `example.ca`, et sélectionnez **Rechercher**.
3. Si la console affiche **Disponible**, sélectionnez **Sélectionner**. Un domaine haut de gamme
   porte la mention **Domaine haut de gamme**.
4. Choisissez la durée d’enregistrement. Chaque durée affiche son total, et la page affiche le prix
   moyen par an.
5. Choisissez le **Renouvellement automatique** et le **Verrouillage du transfert**. Choisissez la
   **Confidentialité WHOIS** si l’extension du domaine le permet.
6. Entrez le contact du titulaire : **Nom légal**, **Organisation**, **Adresse courriel**, **Numéro
   de téléphone** et **Adresse**.
7. Sous **Serveurs de noms**, choisissez **Utiliser le DNS ZSoftly** pour servir le domaine depuis
   une zone de ZCP, ou **Utiliser des serveurs de noms personnalisés** et entrez-les.
8. Sélectionnez **Confirmer l’achat** avant l’expiration du devis. La page indique quand il expire.

Un domaine `.ca` demande aussi sa **Catégorie d’admissibilité CIRA** et votre acceptation de
l’accord CIRA. Sélectionnez **Voir l’accord CIRA** pour le lire.

Si l’achat ne peut pas être soumis, sélectionnez **Réessayer**. La nouvelle tentative reprend les
détails que vous avez confirmés la première fois.

## Transférer un domaine chez ZCP

1. Ouvrez l’onglet **Transfert entrant**, ou sélectionnez **Transférer un domaine**.
2. Entrez le nom de domaine et sélectionnez **Obtenir un devis de transfert**.
3. Entrez le **Code d’autorisation** que votre registraire actuel vous a donné.
4. Entrez le contact du titulaire.
5. Sous **Serveurs de noms**, choisissez **Conserver les serveurs de noms actuels** ou **Utiliser
   des serveurs de noms personnalisés**. Si la console offre **Passer au DNS ZSoftly après le
   transfert**, créez d’abord la zone correspondante sur la page **Zones DNS** et copiez-y les
   enregistrements de service du domaine, comme ceux de son site Web, de son courriel et de ses
   vérifications. Sautez les enregistrements `SOA` et `NS` du nom de la zone, que ZCP gère. Copiez
   toutefois tout jeu `NS` qui délègue un sous-domaine, comme `dev`. Une zone ZCP ne peut pas
   contenir de jeux `DS` : un sous-domaine signé délégué de cette façon perd sa chaîne DNSSEC.
   Retirez d’abord les enregistrements `DS` de ce sous-domaine de la zone parente actuelle, attendez
   que leur TTL soit écoulé, puis désactivez DNSSEC pour le sous-domaine chez son fournisseur DNS
   avant le changement. Choisissez ensuite la zone. ZCP vérifie la zone avant de modifier les
   serveurs de noms. Si le domaine utilise DNSSEC, retirez d’abord ses enregistrements DS et
   attendez, comme dans
   [Faire pointer le domaine vers la zone](/fr/public-cloud/dns/overview#faire-pointer-le-domaine-vers-la-zone).
6. Sélectionnez **Confirmer le transfert**.

L’état passe de **Transfert en attente du titulaire** à **Transfert en attente du registre**, puis à
**Actif**. Gérez la confidentialité WHOIS sur la page du domaine une fois le transfert terminé.

## Connecter un domaine enregistré ailleurs

Connectez un domaine qui reste chez un autre registraire quand vous voulez que ZCP serve son DNS.

1. Créez d’abord la zone du domaine. Voyez
   [Créer une zone](/fr/public-cloud/dns/overview#créer-une-zone).
2. Prouvez que le domaine vous appartient pendant que son fournisseur DNS actuel le sert encore.
   Voyez
   [Prouver que le domaine vous appartient](/fr/public-cloud/dns/overview#prouver-que-le-domaine-vous-appartient).
3. Copiez dans la zone les enregistrements de service du domaine, comme ceux de son site Web, de son
   courriel et de ses vérifications. Sautez les enregistrements `SOA` et `NS` du nom de la zone, que
   ZCP gère. Copiez toutefois tout jeu `NS` qui délègue un sous-domaine, comme `dev`. Une zone ZCP
   ne peut pas contenir de jeux `DS` : un sous-domaine signé délégué de cette façon perd sa chaîne
   DNSSEC. Retirez d’abord les enregistrements `DS` de ce sous-domaine de la zone parente actuelle,
   attendez que leur TTL soit écoulé, puis désactivez DNSSEC pour le sous-domaine chez son
   fournisseur DNS avant le changement.
4. Ouvrez l’onglet **Connexion externe**, puis sélectionnez **Connecter un domaine externe**.
5. Entrez le nom de domaine et choisissez sa **Zone DNS**.
6. Sélectionnez **Connecter le domaine**.
7. Chez le registraire du domaine, remplacez ses serveurs de noms par ceux que la zone énumère.
8. Sélectionnez **Vérifier la délégation**.

La console affiche **La délégation des serveurs de noms est vérifiée.** quand le DNS public renvoie
les serveurs de noms de ZCP.

**Déconnecter le domaine externe** retire la connexion. La zone DNS reste.

## Renouveler un domaine

1. Ouvrez le domaine depuis **Vos domaines**.
2. Choisissez la **Durée du renouvellement** et sélectionnez **Obtenir un devis de renouvellement**.
3. Vérifiez le total, puis sélectionnez **Confirmer le renouvellement**.

La console affiche **La demande de renouvellement a été acceptée.** Un domaine haut de gamme se
renouvelle à la main à partir d’un devis à jour.

L’onglet **Renouvellements** énumère chaque domaine avec le nombre de jours restants avant son
expiration.

## Activer ou désactiver le renouvellement automatique

Ouvrez le domaine et sélectionnez **Activer le renouvellement automatique** ou **Désactiver le
renouvellement automatique**.

## Régler les serveurs de noms

1. Ouvrez le domaine. Sous **Serveurs de noms**, choisissez une option :
   - **Utiliser le DNS ZSoftly** : choisissez la **Zone DNS** du domaine.
   - **Utiliser des serveurs de noms personnalisés** : entrez les serveurs de noms, un par ligne.
2. Sélectionnez **Enregistrer les modifications**.

Les serveurs de noms changent dès que vous enregistrez. Le site Web et le courriel du domaine
continuent de fonctionner seulement si la zone contient déjà leurs jeux d’enregistrements. Si le
domaine n’a pas encore de zone, ZSoftly en crée une vide.

Le registraire traite le changement. Une fois le changement fait, la page affiche **Les serveurs de
noms ont été mis à jour.** Si le soutien doit examiner la mise à jour, la page l’indique.

## Verrouillage et transfert sortant

Gardez le verrouillage de transfert, sauf si vous déplacez le domaine chez un autre registraire.

1. Ouvrez le domaine et sélectionnez **Désactiver le verrouillage de transfert**.
2. Sélectionnez **Demander le code d’autorisation**. Le code est envoyé à l’adresse courriel du
   titulaire.
3. Donnez le code au nouveau registraire.

Sélectionnez **Activer le verrouillage de transfert** pour remettre le verrouillage.

## Autres réglages du domaine

Ouvrez le domaine pour :

- Modifier les **Contacts du domaine** : titulaire, administratif, technique et facturation.
  Sélectionnez **Enregistrer les modifications**.
- Sélectionner **Activer la confidentialité WHOIS** ou **Désactiver la confidentialité WHOIS**, si
  l’extension du domaine le permet. Pour `.ca`, le registre applique la confidentialité selon
  l’admissibilité du titulaire.
- Activer ou désactiver **DNSSEC**. DNSSEC exige le DNS ZSoftly : choisissez d’abord **Utiliser le
  DNS ZSoftly** sous **Serveurs de noms**.
- Lire l’**Activité** du domaine.

Les modifications sont transmises au registraire. La page indique si une modification a été acceptée
ou si le soutien doit l’examiner.

## États d’un domaine

La liste **Vos domaines** affiche l’un de ces états : **Paiement en attente**, **Enregistrement en
cours**, **Prélèvement du paiement en attente**, **Actif**, **Échec**, **Transfert en attente du
titulaire**, **Transfert en attente du registre**, **Vérification requise**, **Renouvellement à
effectuer**, **Expiré**, **Période de rédemption**, **Suspendu**, **Transféré ailleurs**,
**Supprimé** ou **En attente de délégation**.

## Lire les domaines avec l’API

Un jeton d’API personnel peut lire les domaines, leurs contacts, leurs serveurs de noms, l’état de
leur renouvellement et leurs prix. L’enregistrement, le transfert et toute autre modification
exigent qu’une personne soit connectée à la console. Pour connaître les routes de l’API, consultez
la page **Documentation** des domaines dans la console.

## Prochaines étapes

- [Vue d’ensemble du DNS](/fr/public-cloud/dns/overview) : créez la zone qui sert votre domaine.
- [Enregistrements DNS](/fr/public-cloud/dns/records) : ajoutez les jeux d’enregistrements de votre
  site Web et de votre courriel.
- [Facturation](/fr/public-cloud/billing) : cartes de paiement et factures.
