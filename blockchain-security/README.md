# Blockchain/Web3 Security Basics (Defensive)

## Concepts

- Wallets hold keys; losing keys loses assets.
- Smart contracts are programs on-chain; bugs can be irreversible.
- Bridges and admin keys are high-value targets.
- Phishing and malicious approvals are common user risks.

## Audit checklist (learning)

- Access control/admin functions.
- Reentrancy and race conditions concepts.
- Integer/rounding errors.
- Oracle manipulation concepts.
- Upgradeability/proxy risks.
- Event logging and monitoring.
- Key management and multisig.

## Safe practice

- Use testnets/local chains (Hardhat/Foundry concepts).
- Never test mainnet contracts without authorization.
- Never share seed phrases/private keys.
- Verify token approvals and revoke unused permissions.

## Career note

Web3 security intersects code review, cryptography, economics, and incident response. Start with secure coding and threat modeling.
