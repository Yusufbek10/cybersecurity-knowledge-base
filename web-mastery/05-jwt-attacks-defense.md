# JWT Attacks and Defense

Algorithm confusion, none alg, kid injection concepts — defense-first in lab.

## Defense

Allowlist alg, verify with correct key type, validate iss/aud/exp, reject none, safe kid handling (no user-controlled key paths).

## Lab

Decode lab JWTs; try tampering payload locally and confirm server rejects.

## Related

- [Payload labs](../vulnerabilities/payload-labs/README.md)
- [Web checklist](../bug-bounty/checklists/web-app-checklist.md)
