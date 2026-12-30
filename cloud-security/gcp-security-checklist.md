# GCP Security Checklist

## Identity

- [ ] Organization policies defined.
- [ ] MFA enabled for privileged accounts.
- [ ] IAM bindings reviewed; avoid broad `roles/owner`/`roles/editor`.
- [ ] Service accounts use minimal roles.
- [ ] Service account keys rotated or replaced with workload identity.

## Storage

- [ ] Cloud Storage buckets are not public unless intentional.
- [ ] Uniform bucket-level access enabled.
- [ ] IAM and bucket policies reviewed.
- [ ] Encryption and retention policies configured.

## Network

- [ ] Firewall rules do not expose management ports to the internet.
- [ ] VPC Service Controls considered for sensitive services.
- [ ] Private Google Access and private endpoints used where appropriate.
- [ ] Load balancers use HTTPS.

## Monitoring

- [ ] Cloud Audit Logs enabled.
- [ ] Security Command Center reviewed.
- [ ] Logs routed to a protected project.
- [ ] Alerts for IAM, firewall, and storage changes.

## Compute

- [ ] OS patch management enabled.
- [ ] Container images scanned.
- [ ] Workload Identity used instead of long-lived keys.
- [ ] Metadata service access restricted where needed.
