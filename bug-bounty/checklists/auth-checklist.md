# Authentication Checklist

## Login

- [ ] Login errors do not unnecessarily enumerate users.
- [ ] Brute-force/rate-limit protections work within allowed testing.
- [ ] Default credentials are absent.
- [ ] MFA cannot be bypassed by direct navigation or response tampering.
- [ ] Session cookies are generated securely.

## Sessions

- [ ] Session ID changes after login.
- [ ] Logout invalidates the server session.
- [ ] Password reset/change invalidates or revokes old sessions/tokens as designed.
- [ ] Cookies use appropriate `Secure`, `HttpOnly`, and `SameSite` attributes.

## Password reset

- [ ] Reset tokens are random and single-use.
- [ ] Tokens expire.
- [ ] Token is not leaked in URL referrers/logs beyond expected flow.
- [ ] Reset does not reveal whether an email exists more than necessary.
- [ ] Concurrent reset requests do not break single-use guarantees.

## OAuth/OIDC

- [ ] Redirect URIs are strictly validated.
- [ ] `state` is used and validated.
- [ ] PKCE is used for public clients.
- [ ] Tokens are not exposed in URLs where avoidable.
- [ ] Account linking verifies identity appropriately.

## MFA

- [ ] MFA cannot be skipped by calling a later step directly.
- [ ] Backup codes are hashed/stored safely and limited.
- [ ] MFA fatigue protections are considered.
- [ ] Recovery flows do not bypass MFA without strong verification.

## Evidence

- [ ] Test accounts are your own.
- [ ] No real user accounts are targeted.
- [ ] Requests/responses are redacted.
- [ ] Impact is demonstrated minimally.
