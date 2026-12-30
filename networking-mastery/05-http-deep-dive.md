# HTTP Deep Dive

Networking mastery lesson. Previous: [Networking track](../networking/README.md).

## Request line

Method, path, version.

## Headers that matter

Host, User-Agent, Cookie, Authorization, Content-Type, Origin, Referer.

## Responses

Status, headers, body. Redirects, caching, security headers.

## Commands

```bash
# Run in your lab VM / authorized network only
ip addr; ip route; ss -tulpn; dig example.com; curl -I http://127.0.0.1:8000
```

## Practice tasks

1. curl -v a lab URL.
2. Use browser DevTools Network tab.
3. Compare GET vs POST requests.

## Security angle

Most web bugs start as HTTP misunderstandings.

## Checkpoint

Explain the concept in your own words and complete the tasks from memory.
