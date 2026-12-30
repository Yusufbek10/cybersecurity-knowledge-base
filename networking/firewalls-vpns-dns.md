# Firewalls, VPNs, and DNS Security

## Firewalls

A firewall filters traffic according to rules. It may be:

- Host-based: Windows Defender Firewall, `ufw`, `firewalld`.
- Network-based: router, next-generation firewall, cloud security group.
- Web application firewall: inspects HTTP traffic.

Firewall rules should follow least privilege and be reviewed regularly.

## Segmentation

Separate networks by trust level:

- Guest Wi-Fi.
- User workstations.
- Servers.
- Management network.
- Lab/DMZ.

Segmentation reduces lateral movement and limits blast radius.

## VPNs

A VPN creates an encrypted tunnel. It protects traffic from the local network but does not make a user anonymous or authorize access to everything.

Enterprise VPNs often combine:

- Encryption.
- User authentication.
- Device posture checks.
- MFA.
- Access policies.

## DNS security

DNS is critical and often abused.

Protective practices:

- Use trusted resolvers.
- Enable DNS filtering where appropriate.
- Monitor unusual DNS queries and high entropy subdomains.
- Protect domain registrar accounts with MFA.
- Use DNSSEC where supported.
- Configure SPF, DKIM, and DMARC for email domains.

## Common DNS records for email

- SPF: authorized sending servers.
- DKIM: signed outgoing mail.
- DMARC: policy for failed SPF/DKIM.

## Zero trust access

Zero trust does not automatically trust a user because they are inside the network. Access is based on identity, device health, context, and policy.

## Lab

Compare firewall rules on a VM before and after enabling a web service. Verify that:

- Required ports are reachable.
- Unused ports remain blocked.
- SSH/RDP are not exposed to the whole internet.
