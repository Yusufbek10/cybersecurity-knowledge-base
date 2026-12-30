# Port and Service Enumeration Reference

This table expands the [networking port list](../networking/protocols-ports.md) with enumeration questions.

| Port | Service | Enumerate |
|---:|---|---|
| 21 | FTP | Version, anonymous access, TLS, writable directories |
| 22 | SSH | Version, supported auth methods, host keys |
| 23 | Telnet | Avoid; identify only in authorized legacy labs |
| 25 | SMTP | Banner, STARTTLS, auth mechanisms, relay policy |
| 53 | DNS | Recursion, AXFR, records, DNSSEC |
| 67/68 | DHCP | Rogue DHCP risk; lab only |
| 80/443 | HTTP/S | Apps, headers, certs, vhosts, redirects |
| 88 | Kerberos | AD domain context; do not attack without scope |
| 110/143 | POP3/IMAP | TLS and auth |
| 135 | RPC | Endpoint mapper and Windows services |
| 139/445 | SMB | Shares, signing, OS version, null/guest access |
| 389/636 | LDAP/LDAPS | Base DN, anonymous bind, directory objects |
| 512/513/514 | rsh/rexec/syslog | Legacy exposure |
| 1433 | MSSQL | Browser service, auth, encryption |
| 1521 | Oracle TNS | Version and service names |
| 2049 | NFS | Exports and root squashing |
| 2375/2376 | Docker API | Unauthenticated management risk |
| 3306 | MySQL | Exposure, auth, TLS |
| 3389 | RDP | NLA, TLS, gateway, exposure |
| 5432 | PostgreSQL | Exposure and auth |
| 5900 | VNC | Auth and encryption |
| 5985/5986 | WinRM | Remote management exposure |
| 6379 | Redis | Unauthenticated access and dangerous config |
| 8080/8443 | HTTP alt | Admin panels, proxies, apps |
| 9200 | Elasticsearch | Unauthenticated data/API exposure |
| 27017 | MongoDB | Auth and exposure |

## Service version caution

Version banners can be wrong, backported, or hidden. Treat them as leads and verify safely.

## Minimum evidence

For each exposed service, record:

- Host and port.
- Scan time.
- Service/version.
- Authentication state.
- Why it is or is not a risk.
- Recommended restriction or patch.
