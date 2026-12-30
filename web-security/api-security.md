# API Security Basics

APIs expose application logic directly. Do not rely on the frontend to hide buttons or routes.

## Common API issues

- Missing authentication on sensitive endpoints.
- Missing object-level authorization (IDOR/BOLA).
- Excessive data exposure in responses.
- Mass assignment of privileged fields.
- Weak or long-lived API keys.
- Missing rate limiting.
- Injection through query/body/path parameters.
- Unsafe file upload or URL fetch.
- GraphQL introspection or overly broad queries.
- Versioned APIs retaining old vulnerable routes.

## Object-level authorization

If an endpoint contains an ID such as `/api/orders/123`, the server must verify that the authenticated user may access order `123`. Changing the ID is a normal test in an authorized two-account lab.

## Mass assignment

If the API accepts a user object, fields such as `role`, `isAdmin`, `balance`, or `verified` must not be bindable from client input unless explicitly allowed.

## API keys and tokens

- Use scoped, revocable credentials.
- Store secrets server-side.
- Do not embed private API keys in mobile apps or frontend JavaScript.
- Rotate leaked keys.
- Log token creation, use, and revocation.

## Testing approach in a lab

1. Map endpoints from frontend code, proxy history, and API docs.
2. Identify authentication requirements.
3. Use two low-privilege accounts to test object access.
4. Compare low-privilege and admin responses.
5. Test method and content-type changes.
6. Review response fields for unnecessary secrets/PII.
7. Test rate limits only within safe limits.

Use the [API checklist](../bug-bounty/checklists/api-checklist.md).

## Related standards

- [OWASP API Security Top 10](https://owasp.org/API-Security/)
- [OWASP REST Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html)
