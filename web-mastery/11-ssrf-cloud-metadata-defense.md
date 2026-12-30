# SSRF and Cloud Metadata Defense

IMDSv1/v2, allowlists, egress control.

## Defense

Block link-local/metadata, require IMDSv2 hop limit 1, allowlist schemes/hosts, egress proxy.

## Lab

Local canary server; verify server-side fetch and blocked private ranges in your own app code.

## Related

- [Payload labs](../vulnerabilities/payload-labs/README.md)
- [Web checklist](../bug-bounty/checklists/web-app-checklist.md)
