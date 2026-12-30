# Nmap — Cheat Sheet

Host discovery, port/service/OS enumeration, NSE, output formats. Authorized labs only.

> Lab/authorized scope only. Use canary values and stop at minimal proof.

## Quick table

| Item | Meaning / use |
|---|---|
| `-sn` | Host discovery |
| `-Pn` | Skip discovery |
| `-p-` | All ports (heavy) |
| `-sV` | Service/version |
| `-O` | OS detection |
| `-sC` | Default scripts |
| `--script vuln` | Vuln scripts (noisy; lab) |
| `-oA name` | Save all formats |
| `--top-ports 100` | Popular ports |
| `-T4` | Fast timing (lab) |

## Workflow

1. Discover lab hosts.
2. Scan common ports on one lab host.
3. Deep-scan found ports with -sV -sC.
4. Save -oA and parse with Python.

## Defense / fix

Close unused ports, segment management services, log scan patterns, patch services, verify banners manually.

## Practice

Complete the linked lab in [Payload Labs](../../../vulnerabilities/payload-labs/README.md) or [Web Mastery](../../../web-mastery/README.md), then write a short report with the [template](../../../templates/bug-bounty-report-template.md).
