# API Enumeration

APIs often expose more structure than the web interface.

## Discovery sources

- Browser Network tab.
- Mobile/desktop app traffic in an authorized lab.
- OpenAPI/Swagger documents.
- GraphQL introspection, if enabled and allowed.
- JavaScript bundles.
- API subdomains such as `api.`, `v1.`, `internal-api.`.
- Old mobile app versions.
- Documentation portals.

## What to record

For each endpoint:

- Base URL and version.
- HTTP method.
- Path and query parameters.
- Body schema.
- Auth type.
- Required role/scope.
- Rate limits.
- Example request/response with secrets redacted.

## API versioning

Check for:

- `/v1/`, `/v2/`.
- Header versioning.
- Deprecated routes.
- Mobile-only endpoints.
- Shadow APIs left after migrations.

Old versions may lack newer authorization or validation fixes.

## GraphQL

If GraphQL is in scope:

- Inspect queries/mutations used by the client.
- Review schema documentation if exposed.
- Look for object IDs and nested relationships.
- Test authorization on individual objects.
- Avoid expensive nested queries or denial-of-service behavior.

## Authorization matrix

Use two test accounts:

| Endpoint | Anonymous | User A | User B | Admin |
|---|---:|---:|---:|---:|
| `GET /items/A` | 401 | 200 | 403/404 | 200 |
| `GET /items/B` | 401 | 403/404 | 200 | 200 |
| `POST /admin/...` | 401 | 403 | 403 | 200 |

Do not automate mass data extraction.

## Common API issues to map

- BOLA/IDOR.
- Missing function-level authorization.
- Mass assignment.
- Excessive data exposure.
- Missing rate limiting.
- Unsafe URL fetch/webhook fields.
- Weak token validation.

See the [API checklist](../bug-bounty/checklists/api-checklist.md).
