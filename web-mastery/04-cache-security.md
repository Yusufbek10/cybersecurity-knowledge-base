# Cache Poisoning/Deception Concepts (Defense)

How caches key requests and how unkeyed headers/params cause poisoning.

## Concept

Cache key = method+URL+selected headers. Unkeyed inputs stored → poisoned response for others.

## Defense

Canonicalize keys, avoid caching personalized responses, vary correctly, purge on deploy.

## Lab

Local nginx/proxy cache demo with two test users.

## Related

- [Payload labs](../vulnerabilities/payload-labs/README.md)
- [Web checklist](../bug-bounty/checklists/web-app-checklist.md)
