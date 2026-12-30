# Sockets Concepts (Defensive)

TCP client/server model, ports, banners in a lab; understand what scanners do.

## Learn

- Read the related concept in [Computer Science](../computer-science/README.md).
- Type every example yourself.
- Use only localhost/lab targets and synthetic files.

## Practice

1. Write a lab TCP echo server/client on 127.0.0.1; capture with tcpdump. Never scan third parties.

## Deliverable

Commit code + notes to your lab repo. Include README, sample output (secrets redacted), and cleanup steps.

## Next

Continue to the next lesson or revisit [Command Reference](../command-reference/python-security-scripts.md).

## Starter snippet

```python
# Lab echo concept: bind 127.0.0.1 only, one message, then close.
import socket
s=socket.socket(); s.bind(('127.0.0.1', 0)); s.listen(1); print(s.getsockname())
```
