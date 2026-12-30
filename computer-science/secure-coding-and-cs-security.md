# Secure Coding and CS Security

Secure coding connects computer science to vulnerability prevention.

## Threat modeling

Ask for each feature:

1. What are we building?
2. What can go wrong?
3. What are we going to do about it?
4. Did we do a good job?

Identify assets, actors, data flows, trust boundaries, and abuse cases.

## Input handling

- Treat all client input as untrusted.
- Validate type, length, range, format, and allowlisted values.
- Encode output for context.
- Parameterize queries.
- Canonicalize paths.

## Authentication and authorization

- Server-side checks on every request.
- Object-level authorization.
- Centralized policy where possible.
- Secure session/token lifecycle.

## Secrets and configuration

- Environment/secret managers.
- No hard-coded credentials.
- Separate dev/prod secrets.
- Rotate leaked secrets.

## Error handling and logging

- Generic user errors.
- Detailed server logs without secrets.
- Alerts for repeated failures.

## Dependencies

- Inventory dependencies.
- Patch known vulnerabilities.
- Review licenses and maintainers.
- Pin/lock versions for reproducible builds.

## Testing security

- Unit tests for authorization.
- Negative tests for unauthenticated access.
- Regression tests for fixed vulnerabilities.
- Fuzzing for parsers in labs.

## Memory and systems safety

- Prefer memory-safe languages where practical.
- Sanitize C/C++ inputs carefully.
- Apply least privilege to native services.

## Related guides

- [SQL injection defense](../tools/sqlmap/defense-and-reporting.md)
- [Web security](../web-security/README.md)
- [API security](../web-security/api-security.md)
- [Bug bounty checklists](../bug-bounty/checklists/web-app-checklist.md)
