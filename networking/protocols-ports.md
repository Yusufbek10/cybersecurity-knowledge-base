# Protocols and Common Ports

Ports are not security controls. They identify which service should receive traffic.

## Common ports

| Port | Protocol | Typical use | Security note |
|---:|---|---|---|
| 20/21 | FTP | File transfer | Often unencrypted; prefer SFTP/HTTPS |
| 22 | SSH | Secure remote shell | Restrict source and use keys |
| 23 | Telnet | Legacy remote access | Unencrypted; avoid |
| 25 | SMTP | Email sending | Email security depends on TLS/auth |
| 53 | DNS | Domain resolution | Uses UDP/TCP; can be abused for tunneling |
| 80 | HTTP | Web | Redirect to HTTPS for sensitive sites |
| 110/143 | POP3/IMAP | Email retrieval | Prefer encrypted variants |
| 135 | RPC | Windows services | Should not be public |
| 139/445 | SMB | Windows file sharing | Ransomware/lateral-movement risk if exposed |
| 389/636 | LDAP/LDAPS | Directory access | Used by Active Directory |
| 443 | HTTPS | Secure web | TLS configuration matters |
| 445 | SMB | File sharing | Restrict to trusted networks |
| 3389 | RDP | Windows remote desktop | Do not expose directly to internet |
| 5432 | PostgreSQL | Database | Never expose without strong controls |
| 3306 | MySQL | Database | Never expose directly |
| 6379 | Redis | Cache/data store | Often abused when unauthenticated/exposed |
| 27017 | MongoDB | Database | Restrict and enable auth |

## Application protocols

### HTTP/HTTPS

HTTP is stateless. Cookies, tokens, and server sessions add state. HTTPS protects content in transit with TLS.

### DNS

DNS translates names to IPs. Common record types:

- A/AAAA: IPv4/IPv6 address.
- CNAME: alias.
- MX: mail server.
- TXT: verification, SPF, DKIM, DMARC.
- NS: nameservers.

### SSH

SSH provides encrypted remote administration and file transfer. It supports key authentication and port forwarding.

### SMB

SMB provides file/print sharing and named pipes in Windows networks. It should be restricted to trusted internal networks.

### LDAP/Kerberos

Active Directory uses LDAP for directory queries and Kerberos for authentication.

## Security questions for each service

- Does it need to be running?
- Does it need to be network-accessible?
- Is authentication enabled?
- Is traffic encrypted?
- Are logs collected?
- Are default credentials removed?
- Is it patched?

## Lab

Run `ss -tulpn` on a Linux VM or `Get-NetTCPConnection` on Windows. For each listening port, identify the process and decide whether it should be localhost-only.
