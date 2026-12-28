# AI governance

- AI writes political arguments; deterministic code enforces procedure and legal outcomes.
- Never allow a model to invent members, affiliations, vote results, bill enactment, appointments, budgets or constitutional rules.
- Each generation request receives only the member, party, portfolio, bill and debate context it needs.
- Store prompt/model/version metadata for generated speeches.
- Label all generated proceedings as simulated.
- Require admin verification for MP identities, party positions and constitutional rules.
- Persist each event with an idempotency key; do not replay a completed vote.
- Add rate limits, request timeouts, retries and a dead-letter queue before enabling unattended sittings.
