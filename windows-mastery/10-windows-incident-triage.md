# Windows Incident Triage Lab

Hypothesis → logs → processes → persistence → containment.

## Lab tasks

1. Run synthetic scenario: new user + task + PowerShell; timeline it.

## Commands

```powershell
# Lab VM, read-only first where possible
Get-Service; Get-ScheduledTask; Get-WinEvent -LogName Security -MaxEvents 20
```
