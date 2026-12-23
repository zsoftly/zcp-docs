---
title: Équilibreurs de charge et volumes
description:
  Exposez des services Kubernetes sur une adresse publique et stockez des données sur des volumes
  ZCP.
---

Une grappe Kubernetes gérée crée pour vous des équilibreurs de charge et des volumes de stockage en
mode bloc ZCP. Vous les demandez avec des objets Kubernetes standard. Ils apparaissent dans votre
compte avec vos autres ressources.

## Exposer un service

Créez un `Service` de type `LoadBalancer` :

```yaml
apiVersion: v1
kind: Service
metadata:
  name: web
spec:
  type: LoadBalancer
  selector:
    app: web
  ports:
    - port: 80
      targetPort: 8080
```

La grappe prend une adresse IP publique et crée une règle d'équilibrage de charge pour chaque port.
Affichez l'adresse avec `kubectl get service web`. Lorsque vous supprimez le `Service`, la grappe
supprime les règles et libère l'adresse.

## Stocker des données sur un volume

Créez un `PersistentVolumeClaim` :

```yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata:
  name: data
spec:
  accessModes: [ReadWriteOnce]
  resources:
    requests:
      storage: 20Gi
```

Le volume est créé lorsque le premier pod utilise la demande. Un seul nœud à la fois peut
l'utiliser. Vous pouvez agrandir une demande plus tard, mais pas la réduire.

| Classe de stockage       | Lorsque vous supprimez la demande |
| ------------------------ | --------------------------------- |
| `zcp-block` (par défaut) | Le volume est supprimé            |
| `zcp-block-retain`       | Le volume est conservé            |

:::caution[Les volumes restent lorsque vous supprimez la grappe]

La suppression d'une grappe ne supprime pas ses volumes. Ils restent dans votre compte et sont
facturés jusqu'à ce que vous les supprimiez. Pour les supprimer avec la grappe, supprimez d'abord
les demandes.

:::

## Coût

- Chaque règle d'équilibrage de charge coûte 15 $ CA par mois. Un `Service` avec deux ports a deux
  règles.
- Les adresses IP publiques et les volumes sont facturés à leur prix habituel.
- La règle de l’adresse d’API de la grappe elle-même n'est pas facturée.
- La mise à l’échelle automatique n’entraîne aucuns frais distincts. Vous payez les nœuds, les
  disques et les autres ressources qu’utilise votre grappe, à leur prix habituel.

## Les clés infonuagiques dans votre grappe

La grappe a besoin de deux clés d’API de votre compte ZCP pour ce travail. Elles se trouvent dans
des Secrets de l'espace de noms `kube-system`. **Toute personne qui administre la grappe peut donc
les lire.** Les clés agissent sur tout votre compte, même à l'extérieur de la grappe :

- **La clé des équilibreurs de charge** peut libérer toute adresse IP publique et supprimer toute
  règle d'équilibrage de charge ou de pare-feu de votre compte.
- **La clé des volumes** peut détacher et supprimer tout volume de votre compte.

Les clés ne donnent accès à aucun autre compte. Elles ne permettent pas de créer, d'arrêter ou de
supprimer des instances, ni de gérer des utilisateurs.

Pour limiter le risque :

- Donnez l'accès administrateur de la grappe seulement aux personnes à qui vous confiez les réseaux
  et les volumes du compte. Utilisez des rôles Kubernetes pour les autres.
- Ne laissez pas les utilisateurs ou les charges de travail lire les Secrets de `kube-system`.
- Placez dans un compte ZCP distinct les charges de travail qui ne doivent pas partager ce risque.

### Remplacer les clés

Remplacez les clés si une personne non autorisée a pu les lire. Le propriétaire du compte envoie
cette requête d’API, avec un nouvel UUID comme `requestId` :

```http
POST /v1/accounts/{accountId}/kubernetes/clusters/{clusterId}/rotate-keys

{ "requestId": "{uuid}" }
```

La grappe redémarre ses composants d'équilibrage de charge et de volumes avec les nouvelles clés.
Vos applications continuent de fonctionner. Les anciennes clés cessent de fonctionner environ 30
minutes plus tard.

Si quelqu'un utilise peut-être les clés de façon abusive en ce moment, communiquez avec le soutien
pour que nous puissions les bloquer immédiatement.

## Étapes suivantes

- [Créer une grappe](/fr/public-cloud/kubernetes/create-cluster)
- [Accès kubectl](/fr/public-cloud/kubernetes/kubectl-access)
