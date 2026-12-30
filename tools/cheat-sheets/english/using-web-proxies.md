# Using Web Proxies — Cheat Sheet

Burp Suite and OWASP ZAP intercept HTTP between browser and lab app so you can inspect and replay requests.

> Lab/authorized scope only. Use canary values and stop at minimal proof.

## Quick table

| Item | Meaning / use |
|---|---|
| `Proxy listen` | 127.0.0.1:8080 (Burp/ZAP default concept) |
| `Intercept` | Pause/modify outgoing requests |
| `History` | List of captured requests |
| `Repeater` | Replay edited requests |
| `Decoder` | Base64/URL/hex conversion |
| `Intruder/Fuzzer` | Controlled lab fuzzing; low rate only |

## Workflow

1. Start proxy, configure separate browser profile to 127.0.0.1:8080.
2. Browse Juice Shop locally and record history.
3. Send one request to Repeater; change one field; compare response.
4. Save request file for sqlmap/ffuf lab use; redact cookies from notes.

## Defense / fix

Proxies are training wheels for understanding HTTP. Defenders should log proxy/WAF traffic and alert on abuse patterns.

## Practice

Complete the linked lab in [Payload Labs](../../../vulnerabilities/payload-labs/README.md) or [Web Mastery](../../../web-mastery/README.md), then write a short report with the [template](../../../templates/bug-bounty-report-template.md).
