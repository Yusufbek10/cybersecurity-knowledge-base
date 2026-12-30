# Windows Labs

Use snapshots and do not sign into personal accounts in intentionally vulnerable lab VMs.

## Lab 1 — System inventory

Run read-only PowerShell commands to collect:

- OS version and patch level.
- Local users and administrators.
- Listening ports.
- Running services.
- Defender and firewall status.

## Lab 2 — Event logs

1. Trigger a failed login with a wrong password.
2. Log in successfully.
3. Open Event Viewer.
4. Find Event IDs 4625 and 4624.
5. Record timestamps and account names.

## Lab 3 — Persistence locations

In a VM, inspect:

- Startup folder.
- Task Manager Startup tab.
- `Get-ScheduledTask`.
- Services.
- Registry Run keys.

Do not delete unknown entries until you understand them.

## Lab 4 — Active Directory

Build a small AD lab and:

1. Create a domain user.
2. Join a client to the domain.
3. Log in with the domain user.
4. Create a shared folder.
5. Review DC security logs.

## Lab 5 — Hardening

Apply one hardening change at a time:

- Firewall rule.
- Password policy.
- Audit policy.
- RDP restriction.

Verify the system still works and document rollback steps.

Use [`../templates/lab-notes-template.md`](../templates/lab-notes-template.md).
