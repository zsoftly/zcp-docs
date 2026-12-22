---
title: Scripts de démarrage
sidebar_position: 6
---

## Données utilisateur

Les scripts de démarrage sont transmis à l'instance sous forme de **données utilisateur**,
habituellement un script cloud-init. Utilisez-les pour installer des paquets ou configurer une
application.

Pour exécuter un script au premier démarrage, collez-le dans **Données utilisateur au premier
démarrage (facultatif)**, sous **Détails avancés**, au
[lancement de l'instance](/fr/public-cloud/compute/create-instance). La limite est de 24 Kio.

Pour modifier les données utilisateur d'une instance existante :

1. Ouvrez l'instance et sélectionnez l'onglet **Paramètres**.
2. Sous **Données utilisateur**, entrez le nouveau contenu.
3. Cliquez sur **Enregistrer les données utilisateur**.

L'enregistrement remplace les données utilisateur existantes. La console n'affiche pas l'ancien
contenu. La plupart des étapes cloud-init ne s'exécutent qu'au premier démarrage. Une modification
enregistrée pourrait donc ne pas s'exécuter de nouveau.

:::caution

L'instance peut lire ses données utilisateur. N'y mettez aucun mot de passe ni aucune clé.

:::
