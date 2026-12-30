# Risk and Controls

## Risk treatment options

| Option | Meaning | Example |
|---|---|---|
| Avoid | Remove the risky activity | Disable an unused public service |
| Reduce/Mitigate | Lower likelihood or impact | Patch, MFA, firewall, backups |
| Transfer | Move risk to another party | Cyber insurance, managed security provider |
| Accept | Knowingly accept residual risk | Low-risk internal tool with compensating controls |

Acceptance should be documented by someone with authority.

## Control types

### By function

- **Preventive:** stops an attack or mistake. Examples: MFA, input validation, firewall rules.
- **Detective:** identifies activity. Examples: logs, IDS, alerts, file-integrity monitoring.
- **Corrective:** fixes an issue after detection. Examples: patch, account lock, malware removal.
- **Recovery:** restores service. Examples: backups, disaster-recovery runbook.
- **Deterrent:** discourages misuse. Examples: warning banners, audit policy.

### By implementation

- **Technical:** software/hardware controls.
- **Administrative:** policies, training, procedures.
- **Physical:** locks, cameras, secure hardware areas.

## Common security policies

Organizations often have policies for:

- Acceptable use.
- Passwords and MFA.
- Access control and joiner/mover/leaver processes.
- Remote access and VPN.
- Patch management.
- Backup and recovery.
- Incident response.
- Data classification and encryption.
- Third-party/vendor risk.
- Logging and retention.

## Risk assessment workflow

1. Inventory assets and data.
2. Classify sensitivity and criticality.
3. Identify threats and vulnerabilities.
4. Estimate likelihood and impact.
5. Review existing controls.
6. Prioritize remediation.
7. Assign owners and deadlines.
8. Reassess after changes.

## Security metrics that matter

Avoid counting only vulnerabilities. Useful metrics include:

- Time to patch critical vulnerabilities.
- Percentage of accounts with MFA.
- Backup restore success rate.
- Alert mean-time-to-detect and respond.
- Number of privileged accounts.
- Exposed services and stale accounts.
- Security-training completion.
- Repeated findings after fixes.

## Personal risk checklist

- Use a password manager and unique passwords.
- Enable MFA, preferably app-based or hardware keys.
- Keep OS, browser, and apps updated.
- Use disk encryption.
- Keep offline or cloud backups.
- Review account sessions and connected apps.
- Be cautious with email attachments, links, and QR codes.
- Do not run unknown scripts as administrator/root.
