# Software Engineering

Software engineering is building reliable software through design, implementation, testing, review, deployment, and maintenance.

## Lifecycle

```text
Requirements → Design → Implement → Test → Deploy → Monitor → Maintain
```

## Requirements and design

- Who uses the system?
- What data does it handle?
- What are trust boundaries?
- What can fail?

Threat modeling belongs in design. See [`secure-coding-and-cs-security.md`](secure-coding-and-cs-security.md).

## Version control

Git tracks changes, branches, reviews, and releases.

Practices:

- Small commits.
- Meaningful messages.
- Pull requests/code review.
- Branch protection.
- Secret scanning.

## Testing

- Unit tests: small functions.
- Integration tests: components together.
- End-to-end tests: user flows.
- Security tests: authorization, input handling, regression cases.

Testing security controls is essential: a fix without a regression test can return.

## APIs and architecture

- REST/JSON APIs.
- Client/server separation.
- Authentication and authorization at the server.
- Versioning and backward compatibility.
- Logging and observability.

## Deployment

- Environments: dev, test/staging, production.
- Configuration through environment/secret management.
- Rollback plans.
- Infrastructure as code.

## Code review checklist

- Input validation.
- Authentication.
- Authorization.
- Error handling.
- Logging without secrets.
- Dependency risk.
- Tests.

## Documentation

Good docs save users and future maintainers time. This repository is an example: README, guides, templates, and diagrams.

## Projects

1. Build a small API with two roles.
2. Add authorization tests.
3. Add logging.
4. Write deployment notes.
5. Review a friend's lab code for security issues.
