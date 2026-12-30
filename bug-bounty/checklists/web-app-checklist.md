# Web Application Checklist

Use only within authorized scope. This is a thinking checklist, not a payload list.

## Recon and mapping

- [ ] Scope and rules read.
- [ ] Main pages and workflows mapped.
- [ ] Proxy history reviewed.
- [ ] API endpoints documented.
- [ ] Roles and test accounts identified.
- [ ] Technologies and versions noted.

## Access control

- [ ] Protected pages cannot be accessed without login.
- [ ] Low-privilege users cannot access admin routes.
- [ ] Object IDs are checked for ownership.
- [ ] HTTP method changes do not bypass authorization.
- [ ] Old API versions enforce the same checks.
- [ ] CORS does not expose sensitive authenticated data to untrusted origins.

## Input handling

- [ ] Reflected/stored input is encoded where rendered.
- [ ] SQL/NoSQL query structure cannot be changed.
- [ ] Templates and expressions are not injectable.
- [ ] File paths are canonicalized and confined.
- [ ] File uploads are validated and stored safely.
- [ ] URL-fetch features block internal destinations where required.

## Browser security

- [ ] Cookies have appropriate attributes.
- [ ] CSP and security headers are present where expected.
- [ ] CSRF protections cover state-changing requests.
- [ ] Open redirects cannot leak tokens or enable phishing chains.

## Business logic

- [ ] Price/quantity/discount fields are server-validated.
- [ ] Multi-step flows cannot be skipped or replayed improperly.
- [ ] Rate limits protect sensitive actions.
- [ ] State transitions cannot be abused by concurrent requests.

## Evidence

- [ ] Minimal reproduction steps.
- [ ] Safe canary evidence.
- [ ] Negative control.
- [ ] Impact and limitations.
- [ ] Remediation advice.
