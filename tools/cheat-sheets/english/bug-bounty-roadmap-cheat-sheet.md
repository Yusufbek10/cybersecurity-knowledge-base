# Bug Bounty Roadmap — Cheat Sheet

Combined workflow from scope to report.

> Lab/authorized scope only. Use canary values and stop at minimal proof.

## Quick table

| Item | Meaning / use |
|---|---|
| `Scope` | Read policy first |
| `Proxy` | Map requests |
| `Recon` | Passive then low-rate active |
| `Authz` | Two-account matrix |
| `Validate` | Minimal canary proof |
| `Report` | Steps + impact + fix |

## Workflow

1. Pick a program/lab with clear scope.
2. Map app for one week before testing.
3. Test one hypothesis class per session.
4. Write report draft even for invalid/lab findings.

## Defense / fix

Quality beats volume: clear scope compliance, honest severity, and remediation-focused reports build reputation.

## Practice

Complete the linked lab in [Payload Labs](../../../vulnerabilities/payload-labs/README.md) or [Web Mastery](../../../web-mastery/README.md), then write a short report with the [template](../../../templates/bug-bounty-report-template.md).
