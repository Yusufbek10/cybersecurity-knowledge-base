# Linux Service Down

Lab web service returns connection refused.

## Tasks

1. Check systemctl status, journalctl, ss -tulpn, firewall, config test.
2. Restart safely; verify with curl localhost.

## Method

Layer by layer: link → IP/route → DNS → port → TLS → app → logs.
