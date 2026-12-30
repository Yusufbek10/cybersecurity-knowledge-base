# LLM App Threat Model

Map an AI feature before deploying it.

## Components

User → App → LLM → Tools/APIs → Data stores → Output. Each arrow is a trust boundary.

## Questions

What data can the model read? What actions can it take? What happens if retrieved text contains instructions? Who approves side effects?
