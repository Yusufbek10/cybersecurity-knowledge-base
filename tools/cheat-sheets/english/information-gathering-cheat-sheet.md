# Information Gathering — Cheat Sheet

Passive-first discovery of domains, DNS, certificates, technologies, and public surfaces.

> Lab/authorized scope only. Use canary values and stop at minimal proof.

## Quick table

| Item | Meaning / use |
|---|---|
| `crt.sh` | Certificate transparency subdomains |
| `dig` | DNS A/MX/TXT/NS lookups |
| `Wayback` | Historical pages |
| `robots.txt / sitemap` | Public hints about paths |
| `Shodan/Censys` | Internet service search (respect terms) |

## Workflow

1. Record scope roots.
2. Collect CT/DNS/archive sources with timestamps.
3. Fingerprint technologies from headers/pages.
4. Mark unverified data and deduplicate.

## Defense / fix

Defenders maintain an external asset inventory and remove forgotten subdomains/services.

## Practice

Complete the linked lab in [Payload Labs](../../../vulnerabilities/payload-labs/README.md) or [Web Mastery](../../../web-mastery/README.md), then write a short report with the [template](../../../templates/bug-bounty-report-template.md).
