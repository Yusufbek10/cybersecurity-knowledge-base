# Day 14 — PowerShell Scripting I

## Goal

Variables, parameters, functions, error handling.

## Commands to master

| Command | Meaning |
|---|---|
| `param([string]$Name='lab')` | Practice in lab VM |
| `function Say-Hello($n){ "Hello $n" }` | Practice in lab VM |
| `try { throw 'x' } catch { $_.Exception.Message }` | Practice in lab VM |
| `$ErrorActionPreference='Stop'` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
param([string]$Name='lab')
function Say-Hello($n){ "Hello $n" }
try { throw 'x' } catch { $_.Exception.Message }
$ErrorActionPreference='Stop'
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Write a parameterized script.
2. Add try/catch.
3. Test with -WhatIf.

## Security angle

Scripts must be safe and reviewable.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
