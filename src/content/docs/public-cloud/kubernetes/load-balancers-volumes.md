---
title: Load Balancers and Volumes
description: Expose Kubernetes services on a public address and store data on ZCP volumes.
---

A Managed Kubernetes cluster creates ZCP load balancers and block storage volumes for you. You ask
for them with standard Kubernetes objects. They appear in your account next to your other resources.

## Expose a Service

Create a `Service` of type `LoadBalancer`:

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

The cluster takes a public IP address and creates one load balancer rule for each port. Read the
address with `kubectl get service web`. When you delete the `Service`, the cluster deletes the rules
and releases the address.

## Store Data on a Volume

Create a `PersistentVolumeClaim`:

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

The volume is created when the first pod uses the claim. One node at a time can use it. You can make
a claim larger later, but not smaller.

| Storage class         | When you delete the claim |
| --------------------- | ------------------------- |
| `zcp-block` (default) | The volume is deleted     |
| `zcp-block-retain`    | The volume is kept        |

:::caution[Volumes stay when you delete the cluster]

Deleting a cluster does not delete its volumes. They stay in your account and are billed until you
delete them. To remove them with the cluster, delete the claims first.

:::

## Cost

- Each load balancer rule is CA$15 per month. A `Service` with two ports has two rules.
- Public IP addresses and volumes have their usual price.
- The rule for the cluster's own API address is not charged.
- Autoscaling has no separate fee. You pay for the nodes, disks and other resources your cluster
  uses, at their normal price.

## The Cloud Keys in Your Cluster

The cluster needs two API keys of your ZCP account for this work. They are in Secrets in the
`kube-system` namespace, so **anyone who administers the cluster can read them**. The keys work on
your whole account, also outside the cluster:

- **The load balancer key** can release any public IP address, and delete any load balancer rule or
  firewall rule, in your account.
- **The volume key** can detach and delete any volume in your account.

The keys cannot reach another account. They cannot create, stop or delete instances, or manage
users.

To limit the risk:

- Give cluster administrator access only to people you trust with the networks and volumes of the
  account. Use Kubernetes roles for everyone else.
- Do not let users or workloads read Secrets in `kube-system`.
- Keep workloads that must not share this risk in a separate ZCP account.

### Replace the Keys

Replace the keys if someone who should not have them could read them. The account owner sends this
API request, with a new UUID as `requestId`:

```http
POST /v1/accounts/{accountId}/kubernetes/clusters/{clusterId}/rotate-keys

{ "requestId": "{uuid}" }
```

The cluster restarts its load balancer and volume components on the new keys. Your applications keep
running. The old keys stop working about 30 minutes later.

If someone may be misusing the keys now, contact support so that we can stop them at once.

## Next Steps

- [Create a cluster](/public-cloud/kubernetes/create-cluster)
- [Connect with kubectl](/public-cloud/kubernetes/kubectl-access)
