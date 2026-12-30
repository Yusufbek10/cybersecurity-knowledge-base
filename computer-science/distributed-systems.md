# Distributed Systems

Distributed systems split work across machines/networks. They power cloud services and introduce consistency, failure, and security challenges.

## Core ideas

- Nodes communicate over unreliable networks.
- Failures are normal: latency, crashes, partitions.
- Data may be replicated for availability.

## Consistency vs availability

CAP intuition: during network partitions, systems trade consistency and availability.

Security relevance: authorization caches, revoked tokens, stale data.

## Replication and consensus

Replicas must agree. Consensus protocols help nodes agree despite failures.

## Queues and async jobs

Messages decouple services. Risks include replay, duplicate processing, poison messages, and missing idempotency.

Test idempotency keys and retry behavior in labs.

## Microservices

Small services communicate via APIs. Risks:

- Overly broad service tokens.
- Missing per-service authorization.
- Internal APIs exposed accidentally.
- Logging secrets across services.

## Race conditions

Two operations can interleave unexpectedly. The Arkeep TOCTOU case in [`../enumeration/README.md`](../enumeration/README.md) examples and the CVE index illustrate why atomic checks matter.

## Observability

Distributed systems need:

- Correlation IDs.
- Central logs.
- Metrics.
- Traces.
- Alerting.

## Practice

1. Build a small API with a background job queue.
2. Add idempotency to a payment-like lab endpoint.
3. Simulate duplicate requests.
4. Log correlation IDs end-to-end.
