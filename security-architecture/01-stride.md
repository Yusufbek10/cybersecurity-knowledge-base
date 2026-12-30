# STRIDE Threat Modeling

Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege.

## Lab/design tasks

1. Model a lab web app: list elements, boundaries, STRIDE threats, mitigations.

## STRIDE table

| Threat | Example | Mitigation |
|---|---|---|
| Spoofing | Stolen session token | MFA, token rotation |
| Tampering | Modified order price | Server-side calculation |
| Repudiation | No audit log | Signed logs, accountability |
| Info disclosure | Verbose errors | Generic errors, redaction |
| DoS | Unbounded upload | Limits, rate limiting |
| Elevation | Missing authz | Object/role checks |
