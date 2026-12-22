---
title: Créer un réseau isolé
sidebar_position: 1
---

Un réseau isolé est un sous-réseau privé derrière une passerelle réseau. Il fournit l'accès Internet
sortant, le DHCP, le DNS et un pare-feu. Ses instances peuvent avoir des adresses IP publiques.

Dans la console, les réseaux isolés figurent dans l'onglet **Réseaux isolés**. Le formulaire de
création appelle ce type **Réseau public**. L'onglet **Réseaux publics** est différent : il présente
les réseaux partagés que ZSoftly Cloud fournit. Vous pouvez y déployer des instances, mais vous ne
pouvez pas en créer ni en modifier.

## Créer le réseau

1. Choisissez la région dans le sélecteur de région de l'en-tête.
2. Ouvrez **Réseau**, puis **Réseaux**, puis **Réseaux isolés**.
3. Dans le panneau **Créer un réseau**, cliquez sur **Créer un réseau**.
4. Sous **Accès**, conservez **Réseau public**.
5. Saisissez un **Nom** d'au plus 255 caractères.
6. Vérifiez le champ **Région**. Il est en lecture seule et suit le sélecteur de région.
7. Choisissez un **Type de réseau**. Il définit les services que le réseau fournit. Le formulaire
   affiche ensuite le **Protocole Internet**. Un type double pile attribue aussi un préfixe IPv6 au
   réseau.
8. Vérifiez l'option de trafic sortant. Si le type de réseau bloque le trafic sortant, **Autoriser
   tout le trafic sortant** est cochée. Décochez-la pour créer le réseau sans règle de sortie. Si le
   type autorise déjà le trafic sortant, la case ne peut pas être modifiée.
9. Cliquez sur **Vérifier le réseau**.
10. Vérifiez les valeurs, puis cliquez sur **Créer ce réseau**.

![Le formulaire de création de réseau affiche les champs Nom, Région, Type de réseau et Protocole Internet, ainsi que le bouton Vérifier le réseau.](../../../../../../assets/networking/new-console/fr/00-isolated-network-create.webp)

Quand le réseau est prêt, la console affiche un lien pour l'ouvrir. La plage d'adresses, la
passerelle et le masque de réseau sont attribués automatiquement.

## Si aucun type de réseau n'est proposé

Le formulaire en indique la raison. La région peut n'avoir aucun type de réseau pour votre compte,
ou aucune région ne peut être sélectionnée. Communiquez avec le
[soutien](/fr/troubleshooting#joindre-le-soutien) en précisant la région et le message affiché.

Voir aussi : [Vue d'ensemble du réseau](/fr/public-cloud/networking/public-network/overview),
[IP publiques](/fr/public-cloud/networking/public-network/public-ips),
[Règles de sortie](/fr/public-cloud/networking/public-network/egress-rules)
