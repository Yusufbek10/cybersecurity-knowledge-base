# Cross-Site Scripting — Cheat Sheet

Reflected/stored/DOM XSS concepts with lab canaries only.

> Lab/authorized scope only. Use canary values and stop at minimal proof.

## Quick table

| Item | Meaning / use |
|---|---|
| `Reflected` | Input reflected immediately |
| `Stored` | Input saved and later rendered |
| `DOM` | Client-side code sinks (innerHTML etc.) |
| `Canary` | alert(1) or unique string in lab only |
| `Fix` | Context encoding + CSP |

## Workflow

1. Find input/render points in Juice Shop/WebGoat.
2. Test benign canary first.
3. Confirm context with lab alert payload.
4. Document reflection point and fix.

## Defense / fix

Encode by context (HTML/attribute/JS/URL), avoid innerHTML with user data, deploy CSP as defense-in-depth, HttpOnly cookies.

## Practice

Complete the linked lab in [Payload Labs](../../../vulnerabilities/payload-labs/README.md) or [Web Mastery](../../../web-mastery/README.md), then write a short report with the [template](../../../templates/bug-bounty-report-template.md).
