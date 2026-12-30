# Server-Side Request Forgery (SSRF) — Lab

## What it is

The server fetches a URL/host influenced by a user, reaching internal or metadata services.

## Lab setup

Custom local app with an image/API fetch feature, or a lab proxy setup. Use a local canary HTTP server you run on 127.0.0.1 in the lab network.

## Benign canary tests (lab only)

`http://127.0.0.1:9000/canary`
`http://localhost:9000/canary`
`http://169.254.169.254/latest/meta-data/ (recognize only; do not request cloud metadata in real environments)`

Use these only against the lab target above. Replace hosts/parameters with your lab values.

## Steps

1. Run a local canary HTTP server and log requests.
2. Find a URL fetch/image import/webhook test feature in lab.
3. Submit canary URL and confirm server-side hit (not browser hit).
4. Test redirect handling only in your lab.
5. Document whether private/loopback destinations are blocked.

## What secure behavior looks like

- Input is treated as data, not code/query/path/URL instruction.
- Other users' objects remain inaccessible.
- Errors are generic.
- Logs show the attempt without leaking secrets.

## Detection ideas

Server-side requests to private/link-local ranges, metadata IP attempts, unusual outbound fetches, DNS rebinding patterns.

## Fix

Allowlist destinations/schemes, block private/loopback/link-local/reserved ranges, revalidate redirects, separate fetch service with limited network access, IMDSv2 where applicable.

## References

- OWASP SSRF Prevention Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html
