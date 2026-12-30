<!-- GENERATED from context/operations.md by scripts/context_sync.py. Do not edit here; edit context/operations.md and re-run the script. -->

# Operations context

Operations targets for **Netlify**.

## Environments
| Env | Deployed by | Gate |
|---|---|---|
| staging | `.github/workflows/deploy.yml` (`netlify deploy --alias staging`) on push to `main` | CI + Security green |
| production | the same workflow (`netlify deploy --prod`) using the verified staging build | Required reviewer on the `production` environment |

## Service levels (targets)
- Availability of `/api/v1/*`: 99.5% monthly
- Non-agent API p95 latency: under 800 ms
- Agent interview / AI response latency: p95 under 8 seconds
- On-demand persona creation: p95 under 60 seconds

## Alarms (names must start with `aidlc-closed-loop-`)
| Signal | Route |
|---|---|
| API error rate, function errors, p95 latency, model throttles | bugfix |
| Blocked-request spike, AI agent refusal spike, threat findings | security-patch |

## Closed-loop routing
1. Production findings (`ops/feedback/handler.py`) open a deduplicated GitHub issue labeled
   `closed-loop` showing only basic facts.
2. `loop-triage.yml` (if a Claude token is set) comments a diagnosis and labels `triage:*`.
3. The operator runs `/aidlc security-patch Fix #N: ...` or `/aidlc bugfix Fix #N: ...`.
4. The fix PR adds the lesson to `context/lessons.md`; merging closes the issue (`Fixes #N`).

## Recovery
A failed Netlify deploy never publishes (the previous deploy stays live). For a bad published
deploy, **fix forward**: revert the commit on a PR and let the pipeline build, test, and
redeploy.
