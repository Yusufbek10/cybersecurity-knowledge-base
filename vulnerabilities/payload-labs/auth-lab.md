# Authentication and Session Flaws — Lab

## What it is

Login, reset, MFA, session, or token logic can be bypassed, fixed, enumerated, or replayed.

## Lab setup

Juice Shop account features or a custom two-account lab. Use only test accounts you created.

## Benign canary tests (lab only)

`Expired token reuse attempt (lab)`
`Old session after logout (lab)`
`Reset token reuse after successful change (lab)`

Use these only against the lab target above. Replace hosts/parameters with your lab values.

## Steps

1. Map register/login/logout/password-reset flows.
2. Test logout invalidation in lab.
3. Test session cookie attributes.
4. Test password reset token single-use/expiry in lab.
5. Test rate limiting gently/manual only; do not brute force real accounts.

## What secure behavior looks like

- Input is treated as data, not code/query/path/URL instruction.
- Other users' objects remain inaccessible.
- Errors are generic.
- Logs show the attempt without leaking secrets.

## Detection ideas

Repeated failed logins, token reuse, missing revocation, user-enumeration differences, session fixation indicators.

## Fix

MFA, secure random tokens, short expiry, rotation/revocation, rate limiting, generic errors, secure cookie attributes.

## References

- OWASP Authentication Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
