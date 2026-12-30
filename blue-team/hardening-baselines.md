# Hardening Baselines

## Endpoint

- Full-disk encryption.
- Automatic security updates.
- Endpoint protection enabled.
- Standard user accounts for daily work.
- MFA for login where supported.
- Screen lock and remote-access restrictions.
- Disk and browser backups.

## Server

- Minimal installed packages/services.
- Host firewall.
- SSH key-only access or restricted RDP.
- Least-privilege service accounts.
- Central logging.
- Patch schedule.
- Backup restore tests.

## Identity

- MFA for all privileged and remote accounts.
- Unique service accounts.
- Regular access reviews.
- No shared admin accounts.
- Break-glass accounts stored securely.
- Token/key rotation.

## Network

- Segmentation between users, servers, management, and labs.
- Deny-by-default firewall rules.
- Restrict SMB/RDP/WinRM/SSH to management networks.
- Monitor DNS, VPN, proxy, and firewall logs.
- Use encrypted remote management.

## Cloud

- No broad `*:*` policies for daily identities.
- MFA for cloud admins.
- Disable public storage by default.
- Enable audit logs.
- Review security groups and public IPs.
- Rotate access keys.

## References

- [CIS Benchmarks](https://www.cisecurity.org/cis-benchmarks)
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
- Vendor security baselines for Windows, Linux, and cloud.

See [Linux hardening](../linux/hardening.md), [Windows hardening](../windows/hardening.md), and [cloud checklists](../cloud-security/README.md).
