# Cloud Security Starter

Cloud security shares core security principles but adds provider-managed services, APIs, identity, and shared responsibility.

## Core topics

- Shared responsibility model.
- IAM users, roles, policies, and least privilege.
- Cloud audit logs.
- Object storage exposure.
- Security groups and network segmentation.
- Secrets management.
- Container and Kubernetes basics.
- Infrastructure as Code scanning.
- Backup and disaster recovery.

## Safe practice

Use free-tier/trial labs with billing alerts. Do not attach broad policies such as `AdministratorAccess` to everyday users or CI keys.

## Useful tools

- [Trivy](https://github.com/aquasecurity/trivy) for dependencies, containers, and IaC.
- [Checkov](https://github.com/bridgecrewio/checkov) for IaC scanning.
- [Prowler](https://github.com/prowler-cloud/prowler) for cloud security checks.
- Cloud provider audit tools and well-architected guidance.

## Related

- [Identity and access](../fundamentals/identity-and-access.md)
- [Tools](../tools/essential-tools.md)
