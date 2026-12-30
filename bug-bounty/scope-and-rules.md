# Scope and Rules of Engagement

## Before testing

Read and record:

- In-scope domains, subdomains, IPs, apps, APIs, and mobile apps.
- Out-of-scope assets and vulnerability classes.
- Allowed testing methods.
- Rate limits.
- Whether automated scanning is allowed.
- Whether account creation is allowed.
- Test-account rules.
- Data-handling rules.
- Disclosure policy.
- Safe-harbor statement.

## Scope ambiguity

If an asset or test is unclear, ask the program or platform. Do not assume wildcard scope includes every acquired company, cloud bucket, mobile backend, or third-party service.

## Common prohibited actions

Unless explicitly allowed:

- Denial of service or resource exhaustion.
- Brute force, password spraying, or credential stuffing.
- Social engineering, phishing, or spam.
- Physical testing.
- Testing third-party providers used by the target.
- Data exfiltration beyond minimal proof.
- Persistence, webshells, or backdoors.
- Public disclosure before fix/permission.

## Test accounts

- Create accounts only if the program allows it.
- Use program-approved email patterns if provided.
- Do not use real user data.
- Use two accounts for IDOR/authz tests.
- Do not test other users' accounts.

## Rate and traffic

- Prefer manual requests.
- Avoid high-concurrency scanners.
- Stop if the target shows instability.
- Respect `Retry-After`, rate-limit headers, and program limits.

## Documentation

Save the policy version/date and scope. If the program changes scope, follow the current policy.
