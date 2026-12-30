# PowerShell Remoting Concepts

WinRM, CredSSP concept risks, constrained language mode, logging.

## Lab tasks

1. Check WinRM service/firewall in lab; explain MFA/VPN requirements.

## Commands

```powershell
# Lab VM, read-only first where possible
Get-Service; Get-ScheduledTask; Get-WinEvent -LogName Security -MaxEvents 20
```
