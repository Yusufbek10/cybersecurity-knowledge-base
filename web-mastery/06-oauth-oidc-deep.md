# OAuth/OIDC Deep Dive

Flows, PKCE, state, redirect_uri validation, token lifecycle.

## Flows

Auth code + PKCE for public clients; client credentials for services.

## Risks

Open redirect, missing state, scope overgrant, token leakage.

## Lab

Own OAuth client in a lab IdP (Authentik/Keycloak local) and test redirect validation.

## Related

- [Payload labs](../vulnerabilities/payload-labs/README.md)
- [Web checklist](../bug-bounty/checklists/web-app-checklist.md)
