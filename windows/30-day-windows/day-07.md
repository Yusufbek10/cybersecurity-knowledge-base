# Day 07 — Networking in Windows

## Goal

ipconfig, ping, tracert, netstat, Get-NetTCPConnection, nslookup.

## Commands to master

| Command | Meaning |
|---|---|
| `ipconfig /all` | Practice in lab VM |
| `ping 1.1.1.1` | Practice in lab VM |
| `tracert example.com` | Practice in lab VM |
| `netstat -ano` | Practice in lab VM |
| `Get-NetTCPConnection -State Listen` | Practice in lab VM |
| `Resolve-DnsName example.com` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
ipconfig /all
ping 1.1.1.1
tracert example.com
netstat -ano
Get-NetTCPConnection -State Listen
Resolve-DnsName example.com
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Map adapters/routes.
2. List listening ports + PID.
3. Resolve DNS A/MX.

## Security angle

Network commands reveal exposure.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
