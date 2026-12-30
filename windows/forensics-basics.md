# Windows Logging and Forensics Basics

Digital forensics preserves and analyzes evidence. In security operations, the same artifacts help answer: what happened, when, and which account/process was involved?

## Event IDs to know

| Event ID | Meaning |
|---|---|
| 4624 | Successful logon |
| 4625 | Failed logon |
| 4634 | Logoff |
| 4672 | Special privileges assigned to new logon |
| 4720 | User account created |
| 4726 | User account deleted |
| 4732 | Member added to a security-enabled local group |
| 4728 | Member added to a security-enabled global group |
| 4688 | Process creation |
| 4698 | Scheduled task created |
| 7045 | New service installed |

Event IDs alone are not enough; correlate with process, account, source address, and time.

## Useful artifacts

- Security, System, Application, PowerShell, and Sysmon logs.
- Prefetch files: evidence of program execution.
- ShimCache/Amcache: application execution metadata.
- Registry run keys and services.
- Scheduled tasks.
- Browser history and downloads.
- Recycle Bin and temporary directories.
- SMB/RDP/VPN logs.

## Triage questions

1. Which account was used?
2. What source host/IP initiated activity?
3. What process or file executed?
4. What changed: user, group, service, task, registry, file?
5. Did the activity move to another host?
6. What data or system state was affected?

## Basic timeline approach

1. Preserve logs and note timezone.
2. Identify the alert time window.
3. Review logons around that time.
4. Review process creation and PowerShell logs.
5. Check persistence locations.
6. Correlate with firewall, VPN, DNS, and EDR logs.
7. Document findings without modifying evidence.

## Lab

Generate a failed logon and a successful logon in a VM. Find both events in Event Viewer and compare:

- Account name.
- Logon type.
- Source network address.
- Time.
- Event ID.

## Related

- [Security operations](../fundamentals/security-operations.md)
- [Windows labs](labs.md)
