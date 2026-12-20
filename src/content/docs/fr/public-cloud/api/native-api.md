---
title: Signer une requête à l’API native
description:
  Créez une clé d’API native dans Core et listez vos machines virtuelles à l’aide d’une requête
  signée.
---

Dans votre client d’API CloudStack, utilisez l’adresse `https://compute.zsoftly.ca/client/api`.
Chaque requête contient votre clé d’API et une signature. Votre clé secrète reste sur votre
appareil. N’envoyez jamais de jeton personnel Core, de jeton Bearer de l’ancien portail ni de clé S3
à cette adresse.

## Obtenir une clé native dans Core

Si vous avez déjà une clé native qui fonctionne, vous pouvez continuer à l’utiliser après le
transfert. Pour la gérer, ouvrez **Clés de votre ancien portail** sous **Clés d’API natives**. Dès
que vous renouvelez une clé, l’ancienne paire cesse de fonctionner.

Pour créer une clé, ouvrez une session dans Core après le transfert de votre compte. Il vous faut un
compte payant approuvé avec accès natif et un utilisateur natif actif. Le propriétaire et les
membres peuvent uniquement gérer leurs propres clés.

1. Ouvrez **Mon profil** > **Jetons d’API** > **Clés d’API natives** et sélectionnez le compte.
2. Saisissez un motif et un nom unique pour la clé, par exemple `vm-inventory`.
3. Pour cet exemple, cochez uniquement `listVirtualMachines`. Choisissez la durée la plus courte qui
   répond à vos besoins.
4. Sélectionnez **Vérifier la clé**, vérifiez le compte et les autorisations, puis sélectionnez
   **Créer une clé**. Confirmez avec un second facteur si Core vous le demande.
5. Conservez les deux valeurs dans un coffre sécurisé. Core n’affiche la clé secrète qu’une fois.

## Lister vos machines virtuelles

Exécutez le bloc complet dans un terminal Bash avec Python 3.8 ou plus et curl 7.76 ou plus. À
l’invite `<API_KEY>`, saisissez votre clé d’API. À l’invite `<SECRET_KEY>`, saisissez votre clé
secrète. La saisie reste masquée. Python signe la requête et transmet le formulaire directement à
curl.

```bash
python3 - <<'PY' | curl --disable --silent --show-error --fail-with-body \
  --data-binary @- https://compute.zsoftly.ca/client/api
import base64
import hmac
import sys
from datetime import datetime, timedelta, timezone
from getpass import getpass
from urllib.parse import quote, urlencode

api_key = getpass("<API_KEY>: ")
secret = getpass("<SECRET_KEY>: ")
expiry = datetime.now(timezone.utc) + timedelta(minutes=5)
params = {
    "apikey": api_key,
    "command": "listVirtualMachines",
    "expires": expiry.strftime("%Y-%m-%dT%H:%M:%S.000Z"),
    "response": "json",
    "signatureversion": "3",
}


def encode_value(value):
    return quote(value, safe="*").replace("~", "%7E")


canonical = "&".join(
    f"{name}={encode_value(value)}" for name, value in sorted(params.items())
).lower()
digest = hmac.digest(secret.encode(), canonical.encode(), "sha1")
params["signature"] = base64.b64encode(digest).decode()
sys.stdout.write(urlencode(params))
PY
```

Cherchez `listvirtualmachinesresponse` dans la réponse JSON. La liste `virtualmachine` contient les
machines que vous pouvez voir. Si le compteur indique zéro, aucune machine ne correspond à la
requête. Cette lecture ne crée aucune ressource.

## Fonctionnement de la signature

1. Définissez `signatureversion=3` et une heure d’expiration en UTC. Dans cet exemple, la requête
   reste valide cinq minutes.
2. Triez les paramètres par nom en excluant `signature`. Encodez chaque valeur pour une URL en
   remplaçant les espaces par `%20`. Reliez les paires `nom=valeur` avec `&` et convertissez le
   résultat en minuscules.
3. Calculez le HMAC-SHA1 de cette chaîne avec la clé secrète. Encodez le résultat en Base64.
4. Ajoutez le résultat au champ `signature`. Envoyez les paramètres d’origine et la signature sous
   forme de données de formulaire dans une requête POST sur HTTPS. Conservez la casse des valeurs
   d’origine.

## Limites et dépannage

- **Commande indisponible.** Core affiche les commandes et les durées permises pour votre compte.
  Une nouvelle clé autorise uniquement les commandes choisies. La CLI et le fournisseur Terraform de
  l’ancien portail utilisent une API distincte.
- **Erreur HTTP 401.** Vérifiez que la clé est active et qu’elle autorise `listVirtualMachines`.
  Vérifiez l’horloge de votre appareil, puis signez une nouvelle requête. La requête et la clé ont
  chacune leur propre échéance.
- **Erreur HTTP 429.** L’API publique accepte jusqu’à 120 requêtes par période de 10 secondes pour
  une même adresse IP source. Les clients qui partagent cette adresse se partagent aussi la limite.
  Espacez les requêtes et signez de nouveau chaque tentative.
- **Fin du test.** Si vous avez créé une clé temporaire, saisissez un motif sous **Clés d’API
  natives**, sélectionnez **Révoquer la clé** et confirmez. Tous les clients qui utilisent cette clé
  perdent alors l’accès.
