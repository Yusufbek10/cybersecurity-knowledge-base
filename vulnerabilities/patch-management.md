# Patch Management Basics

## Process

1. Inventory software and versions.
2. Subscribe to vendor and dependency advisories.
3. Prioritize internet-facing, exploited, and high-impact systems.
4. Test patches in staging when possible.
5. Deploy.
6. Verify versions and service health.
7. Track exceptions and compensating controls.

## Prioritization questions

- Is the vulnerable service internet-facing?
- Is exploit code public or exploitation observed?
- Does authentication reduce risk?
- Is sensitive data or critical infrastructure involved?
- Can the patch break production?
- Is a workaround available?

## Dependency management

- Generate an SBOM where practical.
- Monitor package advisories with Dependabot, OSV-Scanner, or similar.
- Pin versions and review lockfiles.
- Do not blindly update major versions without testing.

## Verification

After patching:

- Confirm the new version/build.
- Run health checks.
- Review logs for restart issues.
- Re-run a safe version check or regression test.
- Close the tracking ticket with evidence.

## Related

- [Security operations](../fundamentals/security-operations.md)
- [CVE guide](cve-guide.md)
