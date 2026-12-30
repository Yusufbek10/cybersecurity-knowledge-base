# IP Addressing and CIDR

Networking mastery lesson. Previous: [Networking track](../networking/README.md).

## IPv4 structure

32-bit address written as 4 octets. CIDR /24 = 256 addresses, /30 = 4 addresses. Network, broadcast, usable hosts for IPv4.

## Examples

192.168.1.0/24: network .0, broadcast .255, usable .1–.254. 10.0.0.0/30: network .0, usable .1–.2, broadcast .3.

## Private ranges

RFC1918: 10/8, 172.16/12, 192.168/16. Loopback 127/8. Link-local 169.254/16.

## Commands

```bash
# Run in your lab VM / authorized network only
ip addr; ip route; ss -tulpn; dig example.com; curl -I http://127.0.0.1:8000
```

## Practice tasks

1. Convert /24, /25, /26, /30 to address counts.
2. Find network/broadcast for 192.168.56.77/24 and 10.10.5.9/28.
3. In your lab VM run `ip addr` and identify network/gateway.

## Security angle

Subnetting mistakes create hidden exposure and broken segmentation.

## Checkpoint

Explain the concept in your own words and complete the tasks from memory.
