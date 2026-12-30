# AWS Security Checklist

## Identity

- [ ] Root account MFA enabled and root keys unused.
- [ ] IAM users have MFA.
- [ ] Daily identities do not use AdministratorAccess.
- [ ] Roles use least-privilege policies.
- [ ] Access keys rotated and old keys removed.
- [ ] CloudTrail enabled in all regions.

## Storage

- [ ] S3 buckets are not public unless intentionally required.
- [ ] Bucket policies reviewed.
- [ ] Block Public Access enabled where possible.
- [ ] Encryption enabled for S3/EBS/RDS.
- [ ] Bucket access logs enabled for sensitive data.

## Network

- [ ] Security groups do not expose management ports to `0.0.0.0/0`.
- [ ] RDS/Redis/Elasticsearch are not publicly accessible unless required.
- [ ] VPC flow logs enabled.
- [ ] Load balancers use TLS and secure ciphers.

## Compute

- [ ] AMIs and containers patched.
- [ ] IMDSv2 required on EC2 where possible.
- [ ] IAM instance roles have minimal permissions.
- [ ] Unused security groups, volumes, and instances removed.

## Detection

- [ ] GuardDuty enabled if appropriate.
- [ ] CloudWatch alarms for root login, IAM changes, and security-group changes.
- [ ] CloudTrail logs protected from deletion.
- [ ] Findings reviewed regularly.

This is a starter checklist, not a complete AWS security program.
