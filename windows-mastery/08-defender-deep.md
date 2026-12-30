# Microsoft Defender Deep Dive

Real-time protection, ASR rules concept, tamper protection, scan history.

## Lab tasks

1. Check status/signatures; review detection history flags.

## Commands

```powershell
# Lab VM, read-only first where possible
Get-Service; Get-ScheduledTask; Get-WinEvent -LogName Security -MaxEvents 20
```
