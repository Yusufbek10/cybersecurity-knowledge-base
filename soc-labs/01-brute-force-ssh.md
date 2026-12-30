# SOC Lab: SSH Brute Force

Synthetic logs show many Failed password then one Accepted from a new IP.

## Investigate

Count failures by user/IP/time; find success; check new keys/users; review sudo commands.

## Contain

Block source at firewall if authorized, force password/key rotation for affected account, review authorized_keys.

## Detect

Alert: >N failures from one IP in 10 min; success after failures; impossible travel.
