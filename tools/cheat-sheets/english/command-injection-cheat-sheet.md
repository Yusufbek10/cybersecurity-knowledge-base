# Command Injection — Cheat Sheet

Input reaching a shell is the bug. Lab canaries: whoami/echo only.

> Lab/authorized scope only. Use canary values and stop at minimal proof.

## Quick table

| Item | Meaning / use |
|---|---|
| `Separators` | ; && | $() backticks (recognize in logs) |
| `Blind/OOB` | No output returned; time/callback in labs |
| `Fix` | No shell APIs with user input; allowlists |

## Workflow

1. Find a lab command feature (DVWA/WebGoat).
2. Test baseline vs separator + whoami in lab.
3. Document process execution evidence.
4. Fix in custom code: subprocess list args, no shell.

## Defense / fix

Argument arrays, allowlists for commands/flags, least-privilege service user, EDR process-tree monitoring.

## Practice

Complete the linked lab in [Payload Labs](../../../vulnerabilities/payload-labs/README.md) or [Web Mastery](../../../web-mastery/README.md), then write a short report with the [template](../../../templates/bug-bounty-report-template.md).
