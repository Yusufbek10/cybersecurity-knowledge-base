# Cloud Enumeration

Cloud enumeration maps identities, storage, compute, networking, and managed services. Only inspect accounts and resources you own or are explicitly authorized to assess.

## General areas

- Identity and access users/roles.
- Object storage buckets/containers.
- Virtual machines and containers.
- Managed databases.
- Serverless functions.
- Load balancers and public IPs.
- DNS zones.
- Logging and monitoring configuration.
- Secrets and key-management services.

## AWS focus

- IAM users, roles, policies, MFA.
- S3 bucket visibility and policies.
- EC2 security groups and public IPs.
- RDS exposure.
- Lambda functions and environment variables.
- CloudTrail and GuardDuty.
- Instance metadata service hardening.

## Azure focus

- Entra ID users, groups, applications, service principals.
- Storage accounts and blob access.
- Network security groups.
- Key Vault access policies.
- Virtual machines and public endpoints.
- Activity logs and Defender for Cloud.

## GCP focus

- IAM bindings and service accounts.
- Cloud Storage buckets.
- Compute firewall rules.
- Cloud SQL exposure.
- Secret Manager.
- Audit logs and Security Command Center.

## Safe principles

- Use read-only credentials for enumeration where possible.
- Do not modify cloud resources during assessment.
- Do not download secrets or customer data.
- Record account/region and API calls.
- Check whether findings are intentional public resources.
- Validate public exposure from an external perspective without accessing data.

## Common risks

- Overly broad IAM policies.
- Public storage.
- Open management ports.
- Long-lived access keys.
- Missing logging.
- Public snapshots/images.
- Metadata service exposure in compromised workloads.

See [cloud security starters](../cloud-security/README.md).
