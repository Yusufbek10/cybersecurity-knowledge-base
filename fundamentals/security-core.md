# Security Core Concepts

## CIA triad

| Property | Question | Example failure |
|---|---|---|
| Confidentiality | Can only authorized people read this? | Public S3 bucket, leaked password, missing encryption |
| Integrity | Can data/system state be changed properly? | Attacker modifies a file, database row, or release binary |
| Availability | Can authorized users access it when needed? | Ransomware, DDoS, disk failure, deleted backups |

Many real issues affect more than one property. For example, ransomware violates availability and integrity; a credential leak violates confidentiality and may enable integrity attacks.

## Other core properties

- **Authentication:** Are you who you claim to be?
- **Authorization:** Are you allowed to perform this action?
- **Accounting:** Can actions be traced to an identity and time?
- **Non-repudiation:** Can the actor convincingly deny the action?
- **Privacy:** Is personal data collected, stored, and shared appropriately?

## Threats, vulnerabilities, and risk

A **threat** is a source of harm. A **vulnerability** is a weakness. **Risk** is the potential impact when a threat uses a vulnerability.

A simple model:

```text
Risk ≈ Likelihood × Impact
```

Risk cannot usually be reduced to zero. Teams decide what level is acceptable.

## Attack surface

The attack surface is everything an attacker might reach:

- Public websites, APIs, mobile apps, and cloud services.
- Open ports and network services.
- User accounts, passwords, tokens, and SSH keys.
- File uploads, imports, webhooks, and integrations.
- Employees and social-engineering channels.
- Supply-chain dependencies and CI/CD systems.

Reducing attack surface means disabling unused services, removing old accounts, patching software, and limiting exposure.

## Defense in depth

Do not rely on one control. Example layers for a web application:

1. Secure coding and code review.
2. Input validation and output encoding.
3. Authentication, MFA, and authorization checks.
4. WAF and rate limiting.
5. Network segmentation and firewall rules.
6. Logging, alerting, and incident response.
7. Backups and patch management.

## Attacker and defender mindset

Attackers ask:

- What can I reach?
- What input is trusted?
- Where are missing checks?
- What happens when rules are combined or bypassed?
- What is the smallest action that proves impact?

Defenders ask the same questions, then add:

- How would we detect this?
- How would we contain it?
- How do we recover?
- What control prevents recurrence?

## Safe practice

Use these concepts when analyzing a lab system. For every asset, list:

1. What the asset is.
2. Who depends on it.
3. What threats affect it.
4. What vulnerabilities exist.
5. What controls are present.
6. What monitoring and backups exist.
