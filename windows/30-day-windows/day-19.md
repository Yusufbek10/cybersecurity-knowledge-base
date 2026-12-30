# Day 19 — Remote Access: RDP/WinRM/SSH

## Goal

Exposure risks, NLA, MFA/VPN, port restrictions.

## Commands to master

| Command | Meaning |
|---|---|
| `Get-NetTCPConnection -LocalPort 3389 -State Listen` | Practice in lab VM |
| `systemctl-not-applicable` | Practice in lab VM |
| `Test-NetConnection <lab-host> -Port 3389` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
Get-NetTCPConnection -LocalPort 3389 -State Listen
systemctl-not-applicable
Test-NetConnection <lab-host> -Port 3389
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Check listening RDP.
2. Explain why 3389 must not be public.
3. Use VPN/gateway concept.

## Security angle

Remote admin ports are high-value targets.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
