// Upstream Kubernetes lifecycle dates shown on public-cloud/kubernetes/create-cluster.mdx.
// The console lists the versions available to a cluster, so this file keeps only the dates.

export type KubernetesLifecycle = {
  minor: string;
  maintenanceDate: string;
  eolDate: string;
};

// Source: https://kubernetes.io/releases/patch-releases/
export const kubernetesLifecycles: KubernetesLifecycle[] = [
  { minor: '1.37', maintenanceDate: 'August 28, 2027', eolDate: 'October 28, 2027' },
  { minor: '1.36', maintenanceDate: 'April 28, 2027', eolDate: 'June 28, 2027' },
  { minor: '1.35', maintenanceDate: 'December 28, 2026', eolDate: 'February 28, 2027' },
  { minor: '1.34', maintenanceDate: 'August 27, 2026', eolDate: 'October 27, 2026' },
];
