<!-- GENERATED from context/technical-environment.md by scripts/context_sync.py. Do not edit here; edit context/technical-environment.md and re-run the script. -->

# Technical Environment

Project technical defaults for **Executive Persona Lab** deployed on **Netlify**.

Part of the shared context layer (`context/`), read by every agent. The few rules that must
never be broken are repeated in `aidlc/spaces/default/memory/project.md`.

## Project Technical Summary

Greenfield web application with an AI Research Orchestrator and grounded Executive Persona
simulation agents. One repository. CI/CD on GitHub Actions with **Netlify** hosting two
environments: `staging` (Netlify deploy previews / branch deploy) and `production` (behind
manual GitHub environment approval).

**Cloud / Hosting: Netlify.**

Repository layout the build must follow:

| Path | Contents |
|---|---|
| `app/web/` | React + TypeScript single-page app (Vite) |
| `app/api/` | TypeScript (Node.js 22) REST API, Orchestrator, and Persona agents (Netlify Functions) |
| `infra/app/` | Netlify configuration (`netlify.toml`) and infrastructure definitions |
| `tests/e2e/` | Playwright end-to-end and accessibility tests (already scaffolded) |
| `tests/perf/` | k6 smoke/load test (already scaffolded) |
| `tests/ai-security/` | promptfoo tests for the Orchestrator and Persona agents (already scaffolded) |

## Programming Languages and Libraries

- TypeScript (strict mode) for application code; no plain JavaScript.
- Web: React 19, Vite, React Router, Testing Library, Vitest.
- API: Zod for input validation, Vitest, Netlify Functions (Node.js 22), Netlify Blobs / Netlify DB (Postgres) for personas, source posts, interview sessions, and insights summaries.
- AI: Netlify AI Gateway (or configured LLM provider via environment secrets) with structured JSON outputs for grounding labels, audit notes, and citations.
- Tests: Playwright with `@axe-core/playwright`, k6, promptfoo.
- Prohibited: agent frameworks that hide prompts or tool calls from logs, and any library with
  a known critical CVE.

## Architecture and Patterns

- Static web hosting behind Netlify CDN, with `/api/*` routed to Netlify Functions. Prefer managed,
  pay-per-use services that cost little when idle.
- JSON REST under `/api/v1`; Zod-validated input; errors as
  `{ "error": { "code", "message" } }`; OpenAPI file at `app/api/openapi.yaml`.
- AI agents (Orchestrator and Executive Personas): explicit, bounded loop (limit tool turns and
  time). Every tool is `read-only` or `requires confirmation`; the model never sets confirmation
  itself. Tools run with the caller's identity.
- Keep personal data to the minimum (public executive posts only; no social logins). Accessible
  (WCAG 2.2 AA) and responsive.

## Security

- Private research workspace with managed sign-in (e.g. Netlify Identity or site access control);
  role checks happen server-side.
- Encryption at rest, TLS only, storage private by default.
- No secrets in code or workflow files; runtime secrets in Netlify environment variables / GitHub
  Actions secrets.
- Rate limiting on API and AI endpoints, least-privilege tokens, and budget/usage caps on LLM calls.
- Alarms/checks named with the prefix `aidlc-closed-loop-`: API error rate, function errors, p95
  latency, blocked-request spike, model throttles, and refusal spikes.
- AI (OWASP Top 10 for LLM Applications): all user inputs and scraped public social posts are
  untrusted model input (defend against indirect prompt injection in executive posts); tool calls
  are validated and authorized server-side; cap tokens and requests to limit cost; never fabricate
  private metrics or impersonate executives without simulation labeling.

## Testing

- Unit tests with Vitest, at least 80% line coverage for `app/api`.
- Playwright for every journey `J-n` in the spec with axe checks, k6 (p95 under 800 ms for
  non-agent routes), OWASP ZAP and promptfoo against staging.
- CodeQL, dependency review, gitleaks and Checkov on every pull request.
- `scripts/spec_check.py` on every pull request.

## Pipeline gates

The pipeline starts from a spec (`specs/<name>/`). A person approves every AI-DLC gate; each
approval becomes a `gate:` pull request that merges only when the checks pass. Staging builds
and verifies the artifact; production deploys after staging tests pass and a person approves.
