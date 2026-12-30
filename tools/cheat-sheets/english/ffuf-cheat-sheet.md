# Ffuf — Cheat Sheet

Fast web fuzzer replacing FUZZ with wordlist entries. Low rate, lab only.

> Lab/authorized scope only. Use canary values and stop at minimal proof.

## Quick table

| Item | Meaning / use |
|---|---|
| `-w wordlist` | Wordlist file |
| `-u URL` | Target URL containing FUZZ |
| `-e .php,.bak` | Extensions |
| `-mc/-fc` | Match/filter status |
| `-fs/-ms` | Filter/match response size |
| `-ac` | Auto-calibrate soft-404 |
| `-t threads` | Concurrency (keep low) |
| `-rate` | Requests/sec cap |
| `-o/-of` | Output file/format |
| `-x proxy` | Route through Burp/ZAP |

## Workflow

1. Start with a tiny wordlist on localhost.
2. Filter 404 and calibrate soft-404s.
3. Inspect hits manually in proxy/browser.
4. Stop on 429/blocks; reduce rate.

## Defense / fix

Rate limiting, generic 404s, authentication on sensitive paths, and log monitoring blunt fuzzing. Security by obscurity is not a control.

## Practice

Complete the linked lab in [Payload Labs](../../../vulnerabilities/payload-labs/README.md) or [Web Mastery](../../../web-mastery/README.md), then write a short report with the [template](../../../templates/bug-bounty-report-template.md).
