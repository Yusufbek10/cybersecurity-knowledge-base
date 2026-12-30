# JavaScript Deobfuscation — Cheat Sheet

Understand minified/packed/obfuscated client code to map APIs and features.

> Lab/authorized scope only. Use canary values and stop at minimal proof.

## Quick table

| Item | Meaning / use |
|---|---|
| `Beautify` | Reformat minified JS |
| `Source maps` | May reveal original structure if exposed |
| `Search strings` | /api/, fetch(, XMLHttpRequest, keys patterns |
| `Base64/Hex` | Decode samples locally with CyberChef/Python |
| `DevTools Sources` | Breakpoints and call stacks |

## Workflow

1. Download lab JS bundles.
2. Beautify and search for endpoints.
3. List API routes/params in a table.
4. Note that public client keys are not server secrets.

## Defense / fix

Do not ship server secrets in client JS. Authenticate/authorize APIs server-side regardless of client obscurity.

## Practice

Complete the linked lab in [Payload Labs](../../../vulnerabilities/payload-labs/README.md) or [Web Mastery](../../../web-mastery/README.md), then write a short report with the [template](../../../templates/bug-bounty-report-template.md).
