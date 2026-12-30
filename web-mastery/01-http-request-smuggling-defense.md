# HTTP Request Smuggling (Defense)

How front-end/back-end desync happens and how to prevent it in labs.

## Concept

When proxy and origin disagree on request boundaries (Content-Length vs Transfer-Encoding), requests can desync. Study in a local lab only with a deliberately vulnerable setup if available; otherwise code-review style.

## Defense

Normalize at edge, reject ambiguous CL+TE, HTTP/2 safeguards, consistent timeouts, patch proxies.

## Lab

Read PortSwigger lab theory; do not test third-party sites.

## Related

- [Payload labs](../vulnerabilities/payload-labs/README.md)
- [Web checklist](../bug-bounty/checklists/web-app-checklist.md)
