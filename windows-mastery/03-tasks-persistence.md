# Scheduled Tasks Deep Dive

Triggers, actions, authors, last run results.

## Lab tasks

1. Audit tasks for unsigned/odd paths in lab; document.

## Commands

```powershell
# Lab VM, read-only first where possible
Get-Service; Get-ScheduledTask; Get-WinEvent -LogName Security -MaxEvents 20
```
