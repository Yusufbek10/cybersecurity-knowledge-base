# CSRF and CORS Issues — Lab

## What it is

CSRF tricks a logged-in browser into state-changing requests. CORS misconfiguration can expose authenticated responses to untrusted origins.

## Lab setup

WebGoat CSRF lessons or a custom lab with a state-changing action and two browser profiles.

## Benign canary tests (lab only)

`Cross-origin form POST canary (lab host file only)`
`GET state-change attempt in lab`

Use these only against the lab target above. Replace hosts/parameters with your lab values.

## Steps

1. Log in to lab app.
2. Identify a state-changing endpoint (change email/name in lab).
3. Attempt request without CSRF token/header from a lab attacker origin.
4. Check SameSite cookie behavior.
5. Review CORS headers on API responses.

## What secure behavior looks like

- Input is treated as data, not code/query/path/URL instruction.
- Other users' objects remain inaccessible.
- Errors are generic.
- Logs show the attempt without leaking secrets.

## Detection ideas

State-changing requests with missing tokens, permissive CORS with credentials, Origin/Referer anomalies.

## Fix

Anti-CSRF tokens, SameSite cookies, custom headers for APIs, strict CORS allowlists, re-authentication for sensitive actions.

## References

- OWASP CSRF Prevention: https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html
