# Azure Security Checklist

## Identity

- [ ] Entra ID MFA for admins and remote users.
- [ ] Conditional Access policies for risky sign-ins.
- [ ] Privileged Identity Management for admin roles.
- [ ] Guest accounts reviewed.
- [ ] Service principals and managed identities use least privilege.

## Storage

- [ ] Storage accounts disable public blob access by default.
- [ ] Shared access signatures use short expiry and minimal permissions.
- [ ] Storage encryption enabled.
- [ ] Soft delete and backup enabled where needed.

## Network

- [ ] Network security groups restrict RDP/SSH.
- [ ] Azure Firewall or virtual network segmentation used.
- [ ] Public IPs reviewed.
- [ ] Private endpoints used for sensitive PaaS services.

## Monitoring

- [ ] Activity Log collected.
- [ ] Entra sign-in logs reviewed.
- [ ] Defender for Cloud recommendations addressed.
- [ ] Diagnostic settings send logs to Log Analytics.

## Compute

- [ ] VMs patched and protected by Defender.
- [ ] Disk encryption enabled.
- [ ] Key Vault used for secrets.
- [ ] Extensions and automation accounts reviewed.
