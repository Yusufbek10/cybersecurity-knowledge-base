# Authorization Code Patterns

Central check function, object ownership, deny by default.

## Pattern

Load object, check owner/tenant/role, return 404/403 consistently, log denied attempts.

## Lab

Refactor a tiny lab API to add `require_owner()` helper and tests.

## Test

Add a regression test: malicious lab input must fail safely; normal input still works.
