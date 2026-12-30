# Login Brute-Forcing Defense — Cheat Sheet

Understand password-guessing math and build defenses. Practice only on accounts/hashes you own.

> Lab/authorized scope only. Use canary values and stop at minimal proof.

## Quick table

| Item | Meaning / use |
|---|---|
| `Entropy` | Long random passwords beat complexity rules |
| `Rate limit` | Slow guesses; exponential backoff/lockout carefully |
| `MFA/passkeys` | Block password-only takeover |
| `Breach screening` | Reject known-compromised passwords |
| `Monitoring` | Alert on failure bursts + success-after-failures |

## Workflow

1. Calculate search space for PIN vs long passphrase.
2. Review lab login logs in labs-data.
3. Write policy: length, MFA, throttling, alerts.
4. Test lockout/rate-limit behavior on your lab app.

## Defense / fix

Use NIST SP 800-63B-aligned thinking: length, screening, hashing with Argon2/bcrypt, throttling, MFA.

## Practice

Complete the linked lab in [Payload Labs](../../../vulnerabilities/payload-labs/README.md) or [Web Mastery](../../../web-mastery/README.md), then write a short report with the [template](../../../templates/bug-bounty-report-template.md).
