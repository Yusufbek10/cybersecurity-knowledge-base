# API Security Checklist

## Discovery

- [ ] API base URLs and versions identified.
- [ ] Endpoints, methods, parameters, and auth requirements listed.
- [ ] GraphQL/OpenAPI/Swagger/health/debug endpoints reviewed if in scope.
- [ ] Mobile/desktop API differences considered.

## Authentication

- [ ] Sensitive endpoints require valid tokens.
- [ ] Expired/revoked tokens are rejected.
- [ ] `alg:none` and algorithm confusion are not accepted.
- [ ] API keys have scopes and can be revoked.

## Authorization

- [ ] Object IDs tested with two accounts.
- [ ] Role fields cannot be mass-assigned.
- [ ] Admin actions require admin role server-side.
- [ ] Tenant/organization boundaries are enforced.
- [ ] Bulk endpoints enforce per-object authorization.

## Data exposure

- [ ] Responses contain only necessary fields.
- [ ] Password hashes, tokens, internal IDs, and PII are not over-exposed.
- [ ] Error messages do not leak stack traces or internal details.
- [ ] Export/report endpoints enforce the same access checks.

## Input and rate limits

- [ ] Query/body/path parameters are validated.
- [ ] Pagination and filter parameters are bounded.
- [ ] Rate limits exist for expensive or sensitive operations.
- [ ] Webhook/URL-fetch features validate destinations.

## Evidence

- [ ] Request collection or minimal curl examples.
- [ ] Two-account authorization matrix.
- [ ] Redacted responses.
- [ ] Impact statement.
