# Log Sources

## Endpoint

- Windows Security event log.
- PowerShell script-block/module logs.
- Sysmon.
- EDR telemetry.
- Linux `auth.log`, `journalctl`, auditd.
- Process, file, registry, and network events.

## Network

- Firewall allow/deny logs.
- IDS/IPS alerts.
- DNS query logs.
- Proxy logs.
- VPN and RDP gateway logs.
- NetFlow/Zeek/Suricata logs.

## Application

- Web server access/error logs.
- Application authentication and audit logs.
- API gateway logs.
- Database audit logs.
- Email gateway logs.

## Cloud

- AWS CloudTrail.
- Azure Activity Log / Entra sign-in logs.
- GCP Cloud Audit Logs.
- Storage access logs.
- Load balancer and security-group flow logs.

## What makes logs useful

- Synchronized time/NTP.
- Consistent user/host identifiers.
- Enough context for process and network correlation.
- Secure retention and access controls.
- Regular review and alerting.

## First detections to build

- Many failed logins followed by success.
- New privileged account creation.
- New service or scheduled task.
- Unusual PowerShell execution.
- Outbound connection to rare domains/IPs.
- Public storage change.
- Security control disabled.
