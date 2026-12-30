# Race Conditions (TOCTOU) Lab

Check-then-act flaws and atomic fixes; inspired by token double-spend patterns.

## Concept

Two requests pass a check before either updates state.

## Lab

Local app with coupon/balance/token redeem; demonstrate safely, then fix with atomic conditional update/lock.

## Fix

Atomic consume, unique constraints, transactions, idempotency keys.

## Related

- [Payload labs](../vulnerabilities/payload-labs/README.md)
- [Web checklist](../bug-bounty/checklists/web-app-checklist.md)
