# WebSocket Security

Handshake, origin checks, message authz, channel confusion.

## Basics

WS handshake is HTTP Upgrade. Auth usually via cookie/token at connect.

## Risks

Missing origin check (CSWSH concept), message-level authz missing, channel spoofing.

## Lab

Build/use a local echo WS lab; test two accounts/channels.

## Related

- [Payload labs](../vulnerabilities/payload-labs/README.md)
- [Web checklist](../bug-bounty/checklists/web-app-checklist.md)
