# JWT Decode Lab (Concept)

Decode structure without trusting unsigned tokens.

## Structure

header.payload.signature (Base64url). Payload is readable by anyone.

## Lab

Decode a sample lab JWT header/payload locally. Never put secrets in payloads. Verify signature/iss/aud/exp on server with allowlisted alg.

## Tasks

Label iss/aud/exp/nbf. Explain alg=none and key confusion defenses at high level.
