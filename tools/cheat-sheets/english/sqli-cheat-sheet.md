# SQL Injection — Cheat Sheet

Boolean/error/UNION/time/stacked concepts. Primary fix: parameterized queries.

> Lab/authorized scope only. Use canary values and stop at minimal proof.

## Quick table

| Item | Meaning / use |
|---|---|
| `Boolean` | True/false response difference |
| `Error` | DB errors returned |
| `UNION` | Extra result rows |
| `Time` | Delay-based inference |
| `SQLMap lab` | Level1/risk1 only in lab; see SQLMap guide |

## Workflow

1. Capture baseline request in lab.
2. Confirm with quote/boolean tests manually.
3. Use SQLMap conservative lab run and inspect proxy.
4. Stop at banner/canary; write fix.

## Defense / fix

Prepared statements everywhere; allowlist identifiers; least-privilege DB user; generic errors; WAF only as extra layer.

## Practice

Complete the linked lab in [Payload Labs](../../../vulnerabilities/payload-labs/README.md) or [Web Mastery](../../../web-mastery/README.md), then write a short report with the [template](../../../templates/bug-bounty-report-template.md).
