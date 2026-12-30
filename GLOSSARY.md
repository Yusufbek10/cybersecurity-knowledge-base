# Cybersecurity Glossary

Plain-language definitions for terms used throughout this repository.

## Core security

- **Asset:** Anything valuable to an organization or person: data, systems, accounts, reputation, devices.
- **Threat:** A possible source of harm, such as an attacker, malware, natural disaster, or accidental mistake.
- **Vulnerability:** A weakness that can be used to cause harm.
- **Risk:** The combination of likelihood and impact when a threat exploits a vulnerability.
- **Exploit:** A method, request, file, or program that takes advantage of a vulnerability.
- **Payload:** The part of an attack that performs the intended action. In labs, use harmless markers.
- **Mitigation / control:** A measure that reduces risk.
- **Least privilege:** Giving an account or process only the access needed for its task.
- **Defense in depth:** Using multiple overlapping controls so one failure does not cause total compromise.
- **Zero trust:** A model that does not automatically trust users, devices, or network locations; it verifies continuously.

## CIA triad

- **Confidentiality:** Only authorized parties can read data.
- **Integrity:** Data and systems are not changed improperly.
- **Availability:** Systems and data remain accessible when needed.

Related terms:

- **Authentication (AuthN):** Proving who you are.
- **Authorization (AuthZ):** What you are allowed to do.
- **Accounting / auditing:** Recording actions for accountability.
- **Non-repudiation:** Strong evidence that an action was performed by a specific party.

## Cryptography

- **Encoding:** Reversible data representation, such as Base64 or URL encoding; not security.
- **Encryption:** Converting data so only authorized parties can decrypt it.
- **Hashing:** One-way transformation used for integrity or password storage. Passwords need slow, salted hashes such as Argon2/bcrypt.
- **Salt:** Random data added before password hashing to resist precomputed attacks.
- **Symmetric encryption:** Uses one shared key, e.g. AES.
- **Asymmetric encryption:** Uses a public/private key pair, e.g. RSA or ECC.
- **TLS:** Encrypts traffic between a client and server; HTTPS is HTTP over TLS.
- **Certificate:** A signed identity document used in TLS and code signing.
- **Signature:** Proves authenticity and integrity using asymmetric cryptography.

## Vulnerability identifiers

- **CVE:** Common Vulnerabilities and Exposures identifier, such as `CVE-2026-12345`.
- **CWE:** Common Weakness Enumeration, a category of software weakness, such as CWE-79 XSS.
- **CVSS:** Common Vulnerability Scoring System, a numeric severity score and vector.
- **GHSA:** GitHub Security Advisory identifier.
- **NVD:** National Vulnerability Database, which enriches CVEs with CVSS/CWE/references.
- **Advisory:** A public or private report describing a vulnerability, affected versions, and fixes.
- **Patch:** Code or configuration changes that fix a vulnerability.
- **Disclosure:** Releasing vulnerability information, ideally after a fix and coordinated process.
- **Zero-day:** A vulnerability with no available patch or public fix at the time it is known.

## Networking

- **IP address:** Numeric address of a host on a network.
- **MAC address:** Layer-2 hardware address.
- **Port:** Number identifying a service on a host, such as 443 for HTTPS.
- **TCP:** Reliable, connection-oriented transport protocol.
- **UDP:** Connectionless transport protocol used by DNS, VoIP, and some streaming.
- **DNS:** Translates domain names to IP addresses.
- **DHCP:** Assigns IP configuration to clients.
- **NAT:** Maps private network addresses to public addresses.
- **Firewall:** Filters traffic based on rules.
- **VPN:** Encrypted tunnel between devices/networks.
- **Proxy:** Intermediary for client requests; can filter, log, or cache traffic.
- **VLAN:** Logical network segmentation at layer 2.
- **Subnet:** A smaller division of an IP network.

## Web and API

- **HTTP method:** Action such as GET, POST, PUT, PATCH, DELETE.
- **Status code:** Server response class: 2xx success, 3xx redirect, 4xx client error, 5xx server error.
- **Header:** Metadata in HTTP requests/responses.
- **Cookie:** Small data stored by the browser and sent to a domain.
- **Session:** Server-side state associated with a user.
- **JWT:** JSON Web Token, a signed token often used for authentication.
- **OAuth:** Authorization framework for delegated access.
- **OIDC:** Identity layer built on OAuth 2.0.
- **CORS:** Browser mechanism controlling cross-origin reads.
- **CSP:** Content Security Policy, a browser defense against script injection.
- **Same-origin policy:** Browser rule separating documents from different origins.
- **API:** Application Programming Interface; web APIs often use JSON over HTTP.

## Common vulnerability names

- **XSS:** Cross-Site Scripting; untrusted input reaches a browser script context.
- **SQLi:** SQL Injection; untrusted input changes SQL query structure.
- **CSRF:** Cross-Site Request Forgery; a browser is tricked into sending an authenticated request.
- **SSRF:** Server-Side Request Forgery; the server is tricked into making requests.
- **IDOR:** Insecure Direct Object Reference; accessing objects by changing IDs without authorization.
- **Path traversal:** Using `../` or absolute paths to access files outside an intended directory.
- **File upload flaw:** Uploading dangerous files or controlling storage paths/types unsafely.
- **RCE:** Remote Code Execution.
- **Privilege escalation:** Gaining higher permissions than intended.
- **Authentication bypass:** Circumventing login or token validation.
- **Broken access control:** Users can access resources or actions they should not.
- **Security misconfiguration:** Insecure defaults, exposed admin panels, verbose errors, missing headers, etc.

## Bug bounty terms

- **Scope:** Assets and actions explicitly allowed by a program.
- **Out of scope:** Assets or actions not allowed.
- **Safe harbor:** Legal protection for good-faith researchers following policy.
- **Duplicate:** A report already known or submitted by another researcher.
- **Triaged:** The program/reviewer accepted and categorized the report.
- **PoC:** Proof of Concept; minimal evidence that a vulnerability is real.
- **Reproduction steps:** Numbered instructions to recreate the issue.
- **Impact:** What an attacker could achieve in the real deployment.
- **Remediation:** How to fix or reduce the issue.
- **Regression test:** A test that ensures a fixed bug does not return.

## Blue-team terms

- **Log:** Recorded event from a system, application, firewall, or service.
- **SIEM:** Security Information and Event Management system for collecting/searching logs.
- **EDR:** Endpoint Detection and Response.
- **IDS/IPS:** Intrusion Detection/Prevention System.
- **IOC:** Indicator of Compromise, such as a hash, IP, domain, or filename.
- **IOA:** Indicator of Attack, based on behavior.
- **MITRE ATT&CK:** Knowledge base of adversary tactics and techniques.
- **Incident response:** Process for detecting, containing, eradicating, and recovering from attacks.
- **Forensics:** Preserving and analyzing digital evidence.
- **Backup:** Copy of data used for recovery; offline/immutable backups resist ransomware.
- **Patch management:** Process of testing and deploying security updates.
