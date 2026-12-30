# LOLBins Awareness for Defenders

Living-off-the-land binaries concept: certutil, mshta, rundll32, regsvr32, bitsadmin — what defenders watch.

## Lab tasks

1. Table: binary, legitimate uses, suspicious contexts, logs to check. No abuse steps.

## Commands

```powershell
# Lab VM, read-only first where possible
Get-Service; Get-ScheduledTask; Get-WinEvent -LogName Security -MaxEvents 20
```
