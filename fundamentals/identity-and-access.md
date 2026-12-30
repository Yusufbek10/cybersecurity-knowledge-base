# Identity and Access Management

## Authentication vs authorization

- **Authentication (AuthN):** proves identity.
- **Authorization (AuthZ):** decides what the identity can do.
- **Accounting:** records what happened.

A strong password does not fix missing authorization. A user can be fully authenticated and still access another user's object if the application does not check ownership.

## Authentication factors

1. Something you know: password, PIN.
2. Something you have: phone, hardware key, authenticator app.
3. Something you are: biometrics.

MFA combines different factor types. MFA fatigue attacks repeatedly prompt users until they approve; use number matching or hardware keys where possible.

## Session and token concepts

- **Session cookie:** server stores session state; cookie contains a session ID.
- **JWT:** signed claims; server may be stateless but revocation is harder.
- **API key:** long-lived secret for service access; should have scopes and rotation.
- **OAuth access token:** delegated authorization token.
- **Refresh token:** used to obtain new access tokens; should be revocable and stored securely.

Common failures:

- Tokens in URLs, logs, or browser storage where scripts can read them.
- Missing expiration or revocation.
- Accepting `alg: none` in JWTs.
- Not validating issuer/audience.
- Refresh tokens not rotated or revoked on password change.

## Authorization models

- **RBAC:** role-based access control; permissions assigned to roles.
- **ABAC:** attribute-based access control; policies use user/resource/environment attributes.
- **ACL:** access control lists on files or objects.
- **Ownership checks:** users may access only resources they own or are explicitly shared with.

## Least privilege

Give identities and services only the permissions required for the task.

Examples:

- A web app database user should not be database administrator.
- A cloud service account should not have broad `*:*` permissions.
- A support role should not be able to read all customer data by default.
- Personal API tokens should use narrow scopes and expiration.

## Access lifecycle

1. Joiner: create account and assign required access.
2. Mover: adjust access when role changes; remove old permissions.
3. Leaver: disable account, revoke sessions/tokens, transfer resources.
4. Review: periodically recertify access and remove stale accounts.

## Defensive checks

- Enforce MFA for admin and remote access.
- Use unique service accounts.
- Review privileged accounts regularly.
- Log failed and successful logins, privilege changes, and token creation.
- Alert on impossible travel, unusual admin login, or many MFA failures.
- Remove default accounts and shared credentials.

## Related web topics

- [Web authentication and sessions](../web-security/auth-jwt-oauth.md)
- [Bug bounty auth checklist](../bug-bounty/checklists/auth-checklist.md)
