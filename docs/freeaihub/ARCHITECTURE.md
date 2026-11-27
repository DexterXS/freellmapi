# FreeAIHub architecture

Preserve upstream main; develop on freeaihub. Node/TypeScript, Express, React and SQLite remain the baseline. Single Railway service with persistent /app/server/data volume.

## Audit findings
MIT license; upstream documents OpenAI surfaces, routing, quota ledger and Fusion. Source entrypoint starts health, catalog, cooldown, model, backup and discovery schedulers and wake-triggered probes. These must be disabled or replaced with bounded request-driven work in serverless mode. Upstream is single-user and not intended for public production exposure.

## Mandatory release gates
- Inspect all outbound inference paths, including retries, Fusion, media, probes and custom providers. Default deny unknown pricing and unverified terms; reserve shared quotas atomically before dispatch.
- Separate project credentials and quotas from admin auth; never expose unclaimed setup publicly.
- Disable idle network activity and dashboard polling; verify actual Railway sleep and wake.
- Audit dependency lockfile and run upstream and new tests before deployment.
- Discovery candidates remain inactive until official endpoint, terms, pricing and network safety are verified.
- No paid inference, no paid catalog subscription, no additional always-on services.

## Status
Initial documentation/source entrypoint review only. No runtime tests, deployment or security certification yet.
