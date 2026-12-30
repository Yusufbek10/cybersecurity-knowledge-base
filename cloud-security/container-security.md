# Container and Kubernetes Security Starter

## Images

- Use minimal, maintained base images.
- Pin versions or digests.
- Scan images with Trivy or similar.
- Do not store secrets in images.
- Remove unnecessary packages and tools.

## Runtime

- Run containers as non-root.
- Use read-only root filesystems where possible.
- Drop unnecessary Linux capabilities.
- Do not mount the Docker socket into untrusted containers.
- Limit CPU/memory.
- Use seccomp/AppArmor/SELinux profiles.

## Kubernetes

- Enable RBAC and least privilege.
- Restrict privileged pods.
- Use NetworkPolicies.
- Protect the API server and kubelet.
- Store secrets in a dedicated secret manager or encrypted etcd.
- Audit API access.
- Scan manifests with Checkov/Trivy.
- Keep Kubernetes and nodes patched.

## Supply chain

- Verify image signatures where practical.
- Use private registries with access control.
- Review CI/CD secrets.
- Generate SBOMs for critical images.

See [Docker labs](../labs/docker-labs.md).
