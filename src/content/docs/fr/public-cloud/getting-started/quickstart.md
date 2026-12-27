---
title: Démarrage rapide
sidebar_position: 4
description:
  Créez votre première instance dans la console ZCP, connectez-vous-y avec SSH et attachez un volume
  de stockage en mode bloc.
---

Créez une instance, autorisez-y l'accès SSH, connectez-vous depuis votre ordinateur, puis attachez
un volume. Chaque étape se fait dans la nouvelle console, à l'adresse
[cloud.zsoftly.ca](https://cloud.zsoftly.ca).

## Prérequis

- Un compte ZCP. Consultez [Création de compte](/fr/public-cloud/getting-started/account-signup).
- Un compte qui peut créer des ressources. Un nouveau compte commence avec le forfait gratuit, qui
  affiche uniquement les tailles qu'il inclut. Les autres tailles restent indisponibles tant que
  vous n'activez pas le forfait payant. Consultez [Facturation](/fr/public-cloud/billing).
- Un client SSH : Terminal sur macOS et Linux, ou PowerShell ou Windows Terminal sur Windows.

Tant qu'un compte n'a pas accès à l'infonuagique, les pages qui en ont besoin restent indisponibles.
Survolez le nom de la page dans la navigation pour lire la raison.

## Étape 1 : Choisir une région

Sélectionnez **Région** dans l'en-tête et choisissez la région de votre instance. Tout ce que vous
créez dans ce guide se trouve dans cette région. Consultez
[Régions](/fr/public-cloud/getting-started/regions).

## Étape 2 : Ajouter une clé SSH

La plateforme ne conserve que la clé publique. Ajoutez-la avant de créer l'instance pour pouvoir la
choisir dans l'assistant.

Si vous avez déjà une paire de clés, importez sa clé publique :

1. Affichez votre clé publique. Pour une clé Ed25519, exécutez :

   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```

   Si vous n'avez pas encore de clé, créez-en une avec `ssh-keygen -t ed25519`.

2. Ouvrez **Clés SSH**. Sous **Importer une paire de clés**, saisissez un nom.
3. Collez la clé sur une seule ligne dans **Clé publique**. Elle commence par `ssh-ed25519`.
4. Sélectionnez **Importer la paire de clés**.

Vous pouvez aussi laisser la console créer la paire de clés. Sous **Créer une paire de clés**,
saisissez un **Nom de la paire de clés** et sélectionnez **Créer la paire de clés**. La page affiche
la **Nouvelle clé privée** une seule fois. Sélectionnez **Télécharger la clé privée**, conservez-la
en lieu sûr, puis sélectionnez **J’ai enregistré la clé**. La console ne peut pas afficher la clé
privée de nouveau.

## Étape 3 : Créer un réseau

1. Ouvrez **Réseau** et sélectionnez **Créer un réseau**. La console crée un **Réseau isolé** : un
   sous-réseau privé derrière un routeur virtuel, avec NAT source, DHCP, DNS et pare-feu.
2. Choisissez une **Zone** et une **Offre de réseau**.
3. Laissez l'option **Autoriser tout le trafic sortant** cochée pour que l'instance puisse joindre
   Internet. Le courriel sortant sur le port 25 reste bloqué, sauf si le soutien l'active pour vous.
4. Sélectionnez **Vérifier le réseau**, contrôlez le résumé, puis sélectionnez **Créer ce réseau**.

## Étape 4 : Créer une instance

1. Ouvrez **Créer une instance**. L'assistant comporte quatre étapes, et vous pouvez revenir en
   arrière pour modifier un choix.
2. **Image** : choisissez l'image du système d'exploitation, comme Ubuntu.
3. **Calcul** : choisissez l'offre de calcul. Elle fixe le nombre de vCPU et la mémoire. Le disque
   racine utilise la taille et les valeurs par défaut de l'image.
4. **Configurer** : saisissez un nom, puis choisissez le réseau de l'étape 3 et la clé SSH de
   l'étape 2. Un nom compte de 1 à 63 lettres, chiffres ou traits d'union. Il commence par une
   lettre et se termine par une lettre ou un chiffre.
5. **Réviser** : vérifiez vos choix sous **Réviser le déploiement**, puis sélectionnez **Créer
   l’instance**.

La console suit la tâche et ouvre la nouvelle instance quand la tâche est terminée.

Si la tâche échoue, ou si la console ne peut pas confirmer son état, vérifiez la page **Calcul**
avant de réessayer. Ne soumettez pas deux fois la même demande. **Vérifier cette tâche de nouveau**
redemande l'état de la même tâche. Utilisez **Nouvelle tentative** seulement après avoir vérifié
qu'aucune instance n'a été créée.

## Étape 5 : Autoriser le trafic SSH vers l'instance

Le trafic Internet a besoin de deux règles pour atteindre une instance. Une règle de pare-feu sur
une adresse IP publique autorise le trafic. Une redirection de port envoie le port vers l'instance.

1. Ouvrez **Accès public**. Sous **Adresses IP publiques**, trouvez l'adresse de votre réseau et
   sélectionnez **Gérer les règles**. Pour utiliser une adresse distincte, sélectionnez d'abord
   **Obtenir une IP publique**.
2. Sous **Règles de pare-feu**, sélectionnez **Ajouter une règle de pare-feu**. Choisissez le
   **Protocole** TCP. Entrez `22` comme **Port de début** et **Port de fin**. Dans **CIDR source**,
   entrez les adresses autorisées à se connecter, comme votre propre adresse publique.
3. Sous **Redirections de ports**, sélectionnez **Ajouter une redirection de ports**. Choisissez
   votre **Instance** et entrez `22` comme **Port public** et **Port privé**.

Pour ajouter les deux règles en une seule action, sélectionnez **Ouvrir aussi le pare-feu pour ce
port** quand vous ajoutez la redirection de ports.

## Étape 6 : Se connecter avec SSH

Connectez-vous depuis votre terminal avec la clé choisie pour l'instance. Pour une image Ubuntu,
exécutez :

```bash
ssh -i ~/.ssh/id_ed25519 ubuntu@203.0.113.10
```

Remplacez `~/.ssh/id_ed25519` par le chemin de la clé privée de la clé choisie, par exemple le
fichier téléchargé depuis la console. Mettez le chemin entre guillemets s’il contient des espaces.
Sous macOS et Linux, exécutez d’abord `chmod 600` sur une clé téléchargée, sinon SSH refuse de
l’utiliser. Remplacez `203.0.113.10` par l'adresse IP publique affichée dans **Accès public**. Les
images Ubuntu utilisent `ubuntu` comme utilisateur par défaut. Pour les autres images, consultez
[Se connecter avec SSH](/fr/public-cloud/compute/connect-ssh).

Si la connexion SSH échoue, vérifiez que l'instance est en marche dans **Calcul** et que les règles
de pare-feu et de redirection de ports utilisent le port TCP 22. Pour voir l'écran de l'instance
sans SSH, sélectionnez **Ouvrir la console** sur sa ligne dans **Calcul**.

## Étape 7 : Attacher un volume (facultatif)

Un volume ajoute du stockage distinct du disque racine.

1. Ouvrez **Stockage** et sélectionnez **Créer un volume**.
2. Saisissez un **Nom du volume** de 1 à 255 caractères.
3. Choisissez un **Type de stockage**. Si vous pouvez choisir la taille, entrez un nombre entier de
   Gio dans la plage indiquée sous le champ.
4. Sélectionnez **Vérifier la création du volume**, contrôlez le résumé, puis sélectionnez
   **Confirmer l’opération de stockage**.
5. Ouvrez les actions du nouveau volume et sélectionnez **Attacher le volume**. Choisissez votre
   instance, vérifiez le changement et confirmez.

L'instance doit être en marche ou arrêtée, et dans la même région que le volume. Après avoir attaché
le volume, partitionnez-le, formatez-le et montez-le dans le système d'exploitation de l'instance.
Ne formatez pas un disque d'après un nom de périphérique temporaire seulement. Si vous ne pouvez pas
associer le volume à un périphérique, consultez
[Créer et attacher un volume](/fr/public-cloud/storage/block-storage/create-volume).

## Nettoyer

Vous payez les ressources que vous conservez tant que vous ne les supprimez pas. ZSoftly facture
l'utilisation chaque mois, à terme échu.

1. Sur la page de l'instance, sélectionnez **Détruire l’instance**.
2. Saisissez le nom de l'instance, puis sélectionnez **Détruire cette instance**.

La console conserve par défaut les volumes de données attachés. Cochez un volume dans la
confirmation seulement si vous voulez le supprimer. Les volumes conservés restent sous **Stockage**,
et vous continuez à payer leur stockage. Si l'instance est la seule sur son réseau, vous pouvez
aussi cocher **Supprimer aussi le réseau**.

## Prochaines étapes

- [Instances](/fr/public-cloud/compute) : gérez, redimensionnez et détruisez des instances.
- [Réseau](/fr/public-cloud/networking) : réseaux, adresses IP publiques et règles.
- [Stockage en mode bloc](/fr/public-cloud/storage/block-storage/create-volume) : volumes et
  instantanés.
- [Configuration du profil](/fr/public-cloud/getting-started/profile-setup) : méthodes de connexion
  et limites du compte.
