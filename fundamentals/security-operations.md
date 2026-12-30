# Security Operations Basics

Security operations focus on detecting, responding to, and recovering from attacks.

## Monitoring sources

Common log sources:

- Operating system authentication and system logs.
- Web server and application logs.
- Firewall, VPN, DNS, proxy, and email gateway logs.
- Cloud audit logs.
- Endpoint detection and response telemetry.
- Database and administrative audit logs.

## Useful security events

### Linux

- SSH login success/failure.
- `sudo` or root commands.
- New users/groups or SSH keys.
- New services, cron jobs, or systemd units.
- Firewall changes.

### Windows

- Event ID 4624: successful logon.
- Event ID 4625: failed logon.
- Event ID 4720: user account created.
- Event ID 4732: member added to security-enabled local group.
- Event ID 4688: process creation, if command-line auditing is enabled.
- PowerShell script-block logging.

## Incident response lifecycle

A common lifecycle:

1. **Preparation:** tools, contacts, runbooks, backups.
2. **Identification:** determine whether an event is an incident.
3. **Containment:** stop spread without destroying evidence.
4. **Eradication:** remove attacker access and persistence.
5. **Recovery:** restore systems and verify integrity.
6. **Lessons learned:** improve controls and runbooks.

## Indicators

- **IOC:** hash, IP, domain, URL, filename, email sender.
- **IOA:** behavior such as unusual PowerShell, credential dumping, lateral movement, or mass file encryption.

IOCs can change quickly; behavior and logs often provide better detection.

## Backups and recovery

A backup strategy should include:

- Regular automated backups.
- Offline or immutable copies.
- Encryption.
- Access controls separate from production.
- Periodic restore tests.
- Documentation for recovery order.

An untested backup is not a reliable backup.

## Patch management

1. Inventory software and versions.
2. Subscribe to vendor advisories.
3. Prioritize internet-facing and exploited vulnerabilities.
4. Test patches when possible.
5. Deploy and verify.
6. Track exceptions and compensating controls.

## Blue-team lab ideas

- Set up a Linux server and review `journalctl` after failed SSH attempts.
- Enable Windows logon auditing and inspect Event Viewer.
- Build a simple Wireshark/firewall log exercise.
- Create an incident timeline from synthetic logs.
- Write a runbook for a compromised web account or ransomware scenario.

## Frameworks

- [MITRE ATT&CK](https://attack.mitre.org/): adversary tactics and techniques.
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework): identify, protect, detect, respond, recover.
- [CIS Controls](https://www.cisecurity.org/controls): prioritized defensive actions.
