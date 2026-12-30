# Windows Event Logs Deep Dive

4624 logon types, 4672, 4688 process creation, 4104 PowerShell.

## Lab tasks

1. Build a logon timeline for a lab user across a day.

## Commands

```powershell
# Lab VM, read-only first where possible
Get-Service; Get-ScheduledTask; Get-WinEvent -LogName Security -MaxEvents 20
```
