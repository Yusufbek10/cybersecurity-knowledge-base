# Windows Services Deep Dive

Startup types, service accounts, binPath concept, event 7045.

## Lab tasks

1. Inventory services by account/startup; flag Third-party unknowns in lab.

## Commands

```powershell
# Lab VM, read-only first where possible
Get-Service; Get-ScheduledTask; Get-WinEvent -LogName Security -MaxEvents 20
```
