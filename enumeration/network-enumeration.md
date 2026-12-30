# Network and Service Enumeration

Network enumeration identifies live hosts, open ports, service versions, and possible misconfigurations.

## Process

1. Confirm scope includes IP ranges.
2. Discover live hosts.
3. Scan common ports.
4. Scan all ports only if allowed and necessary.
5. Identify services and versions.
6. Run safe default NSE scripts.
7. Record output and false positives.

## Nmap workflow for an isolated lab

```bash
# Host discovery
nmap -sn 192.168.56.0/24

# Common ports and service/version detection
nmap -sV -sC 192.168.56.10

# Save normal and grepable output
nmap -sV -sC -oN lab-nmap.txt -oG lab-nmap.gnmap 192.168.56.10
```

Avoid aggressive timing and all-port scans on shared or production-like networks unless explicitly permitted.

## Port states

- **Open:** application accepts connections.
- **Closed:** host responds but no service listens.
- **Filtered:** firewall or network device blocks probes.
- **Unfiltered:** reachable but port state cannot be determined.
- **Open|filtered:** Nmap cannot distinguish.

## Service enumeration goals

For each open port, determine:

- Protocol and service.
- Product/version if safely available.
- Authentication requirements.
- Encryption/TLS.
- Anonymous/guest access.
- Known configuration weaknesses.
- Whether the service should be exposed.

## Common service families

| Ports | Service | Enumeration focus |
|---|---|---|
| 21 | FTP | Version, anonymous login, TLS |
| 22 | SSH | Version, auth methods, keys |
| 25/465/587 | SMTP | TLS, auth, relay behavior |
| 53 | DNS | Records, AXFR, recursion |
| 80/443 | HTTP/S | Apps, headers, certs, vhosts |
| 135 | RPC | Windows RPC endpoints |
| 139/445 | SMB | Shares, OS, signing, null sessions |
| 389/636 | LDAP | Directory structure, anonymous bind |
| 3306/5432 | Databases | Exposure and auth |
| 3389 | RDP | TLS, NLA, exposure |
| 5985/5986 | WinRM | Remote management exposure |
| 6379 | Redis | Unauthenticated access risk |
| 27017 | MongoDB | Authentication and exposure |

See the [port/service reference](port-service-reference.md).

## Output handling

Save:

- Target range and authorization reference.
- Scan timing and options.
- Raw Nmap output.
- Service notes.
- Screenshots or command output.

Do not copy password hashes, sensitive files, or large data sets during enumeration.

## Detection perspective

Blue teams should detect:

- Unusual scan volume.
- Many ports from one source.
- Service-specific enumeration patterns.
- Failed SMB/LDAP/RDP authentication.
- New exposed services in cloud security groups.
