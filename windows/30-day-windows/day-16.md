# Day 16 — CMD Batch Scripting

## Goal

echo, set, if, for, %VAR%, delayed expansion concept.

## Commands to master

| Command | Meaning |
|---|---|
| `@echo off` | Practice in lab VM |
| `set NAME=lab` | Practice in lab VM |
| `echo %NAME%` | Practice in lab VM |
| `for %f in (*.txt) do echo %f` | Practice in lab VM |
| `if exist file.txt echo yes` | Practice in lab VM |

## Try it (Windows, lab VM)

```powershell
@echo off
set NAME=lab
echo %NAME%
for %f in (*.txt) do echo %f
if exist file.txt echo yes
```

Read each command before pressing Enter. If a command needs admin rights, understand why before elevating.

## Practice tasks

1. Write simple .bat in VM.
2. Loop over lab files.
3. Avoid del without confirmation.

## Security angle

Batch still runs installers/logon scripts.

## Checkpoint

Explain today's commands, run them from memory in a fresh PowerShell/CMD window, and note one defensive use.

## Lab note prompt

What did you run? What output matters for security? What would you check next?
