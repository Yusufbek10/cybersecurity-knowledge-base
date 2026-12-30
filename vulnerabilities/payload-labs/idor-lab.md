# IDOR / Broken Object Level Authorization — Lab

## What it is

Changing an object ID accesses another user's object because authorization is missing.

## Lab setup

Juice Shop or a custom two-account lab API. Create Account A and Account B with separate orders/files.

## Benign canary tests (lab only)

`/api/orders/2 (as User A)`
`/api/files/<B-file-id> (as User A)`

Use these only against the lab target above. Replace hosts/parameters with your lab values.

## Steps

1. Create one object as User A and one as User B.
2. Log in as User A and note IDs.
3. Request User B's object while authenticated as A.
4. Compare with anonymous and owner results.
5. Record status codes and redacted bodies.

## What secure behavior looks like

- Input is treated as data, not code/query/path/URL instruction.
- Other users' objects remain inaccessible.
- Errors are generic.
- Logs show the attempt without leaking secrets.

## Detection ideas

Cross-account object access in logs, IDs sequential in URLs, authorization matrix gaps.

## Fix

Server-side object-level authorization on every request, ownership/tenant checks, indirect references as defense only.

## References

- OWASP API Security BOLA: https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/
