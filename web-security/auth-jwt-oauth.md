# Authentication, Sessions, JWT, and OAuth

## Session security

Secure session cookies commonly use:

- `HttpOnly`: prevents JavaScript access.
- `Secure`: sends only over HTTPS.
- `SameSite`: reduces cross-site request risks.
- Random, high-entropy session IDs.
- Rotation after login and privilege changes.
- Invalidation on logout and password reset.

## JWT basics

A JWT has header, payload, and signature. The payload is encoded, not encrypted.

Validation should verify:

- Signature using the correct algorithm/key.
- `exp`, `nbf`, and `iat`.
- Issuer (`iss`).
- Audience (`aud`).
- Algorithm allowlist; reject unexpected `none` or key-confusion attacks.

Do not store secrets in JWT payloads.

## OAuth 2.0 and OIDC

OAuth is for authorization; OIDC adds identity.

Common roles:

- Resource owner: user.
- Client: application.
- Authorization server: issues tokens.
- Resource server: API.

Common flaws to understand:

- Open redirect in `redirect_uri`.
- Missing PKCE for public clients.
- State parameter missing or not validated.
- Token leakage through referrers/logs.
- Overly broad scopes.
- Account linking confusion.
- Refresh-token reuse or missing revocation.

## Safe testing

Use two test accounts and your own client/application. Do not attempt account takeover against real users.

## Related checklist

[Authentication checklist](../bug-bounty/checklists/auth-checklist.md)
