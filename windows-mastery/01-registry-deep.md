# Windows Registry Deep Dive

HKLM/HKCU, hives, Run keys, services config keys — read-only first.

## Lab tasks

1. List Run keys, services config (read-only), explain persistence artifacts.

## Commands

```powershell
# Lab VM, read-only first where possible
Get-Service; Get-ScheduledTask; Get-WinEvent -LogName Security -MaxEvents 20
```
