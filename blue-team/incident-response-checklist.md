# Incident Response Checklist

This is a general checklist, not legal advice. Follow your organization's plan and regulators' requirements.

## Preparation

- [ ] Incident response plan and contacts.
- [ ] Roles and escalation path.
- [ ] Logs and backups available.
- [ ] Forensic tools and evidence storage.
- [ ] Out-of-band communication channel.

## Identification

- [ ] Confirm whether the alert is a true incident.
- [ ] Identify affected accounts, hosts, services, and data.
- [ ] Preserve logs and volatile evidence.
- [ ] Record timeline and actions.
- [ ] Determine initial access and scope if possible.

## Containment

- [ ] Disable compromised accounts or revoke tokens.
- [ ] Isolate affected hosts without destroying evidence.
- [ ] Block malicious IPs/domains at firewall/proxy.
- [ ] Contain cloud credentials and rotate keys.
- [ ] Prevent further data loss or lateral movement.

## Eradication

- [ ] Remove persistence.
- [ ] Remove attacker tools/accounts.
- [ ] Patch the initial vulnerability.
- [ ] Reset compromised credentials.
- [ ] Verify no remaining access.

## Recovery

- [ ] Restore from trusted backups or rebuild.
- [ ] Validate system integrity.
- [ ] Bring systems back in phases.
- [ ] Monitor closely for recurrence.
- [ ] Confirm backups and logging work.

## Lessons learned

- [ ] Write incident timeline.
- [ ] Identify gaps in prevention/detection/response.
- [ ] Update runbooks and detections.
- [ ] Conduct blameless review.
- [ ] Track remediation owners and deadlines.

## Evidence handling

- Hash collected files.
- Document chain of custody.
- Do not modify original evidence.
- Store sensitive incident data securely.
