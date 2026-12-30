# Windows Firewall Deep Dive

Profiles, inbound/outbound rules, logging, default deny.

## Lab tasks

1. Audit rules; remove a lab rule; verify with Test-NetConnection.

## Commands

```powershell
# Lab VM, read-only first where possible
Get-Service; Get-ScheduledTask; Get-WinEvent -LogName Security -MaxEvents 20
```
