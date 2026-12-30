<!-- GENERATED from context/technical-environment.md by scripts/context_sync.py. Do not edit here; edit context/technical-environment.md and re-run the script. -->

# Technical Environment

Project technical defaults for **Netlify**.

Part of the shared context layer (`context/`), read by every agent. The few rules that must
never be broken are repeated in `aidlc/spaces/default/memory/project.md`.

## Project Technical Summary

Greenfield web application, optionally with an AI agent. One repository. CI/CD on GitHub Actions
deploying to **Netlify** across two environments: `staging` (Netlify staging alias deploy) and
`production` (behind manual GitHub environment approval).

**Cloud / Hosting: Netlify.**

Repository layout the build must follow:

| Path | Contents |
|---|---|
| `app/web/` | React + TypeScript single-page app (Vite) |
| `app/api/` | TypeScript (Node.js 22) REST API and any agent (Netlify Functions) |
| `netlify.toml` | Netlify build, redirect, function, and security header configuration |
| `tests/e2e/` | Playwright end-to-end and accessibility tests (already scaffolded) |
| `tests/perf/` | k6 smoke/load test (already scaffolded) |
| `tests/ai-security/` | promptfoo tests for an AI agent (already scaffolded) |

## Programming Languages and Libraries

- TypeScript (strict mode) for application code; no plain JavaScript.
- Web: React 19, Vite, React Router, Testing Library, Vitest.
- API: Zod for input validation, Vitest, Netlify Functions (Node.js 22), Netlify Blobs / Netlify DB (Postgres).
- AI: Netlify AI Gateway (or configured LLM provider via Netlify environment variables) with structured outputs.
- Tests: Playwright with `@axe-core/playwright`, k6, promptfoo.
- Prohibited: agent frameworks that hide prompts or tool calls from logs, and any library with
  a known critical CVE.

## Architecture and Patterns

- Static web hosting behind Netlify CDN, with `/api/*` routed to Netlify Functions. Prefer managed,
  pay-per-use services that cost little when idle.
- JSON REST under `/api/v1`; Zod-validated input; errors as
  `{ "error": { "code", "message" } }`; OpenAPI file at `app/api/openapi.yaml`.
- AI agent (if any): explicit, bounded loop (limit tool turns and time). Every tool is
  `read-only` or `requires confirmation`; the model never sets confirmation itself. Tools run
  with the caller's identity.
- Keep personal data to the minimum. Accessible (WCAG 2.2 AA) and responsive.

## Security

- Managed sign-in (Netlify Identity or site access control); role checks happen server-side.
- Encryption at rest, TLS only, storage private by default.
- No secrets in code, `netlify.toml`, or workflow files; runtime secrets in Netlify environment
  variables and GitHub Actions secrets. Never commit `.netlify/`.
- Rate limiting on API and AI endpoints, least-privilege tokens, and usage/token caps.
- Alarms/checks named with the prefix `aidlc-closed-loop-`: API error rate, function errors, p95
  latency, blocked-request spike, model throttles, and refusal spikes.
- AI (OWASP Top 10 for LLM Applications): all user and external text is untrusted model input;
  tool calls are validated and authorized server-side; cap tokens and requests to limit cost.

## Testing

- Unit tests with Vitest, at least 80% line coverage for `app/api`.
- Playwright for every journey `J-n` in the spec with axe checks, k6 (p95 under 800 ms for
  non-agent routes), OWASP ZAP and promptfoo against staging.
- CodeQL, dependency review, gitleaks and Checkov on every pull request.
- `scripts/spec_check.py` on every pull request.

## Pipeline gates

The pipeline starts from a spec (`specs/<name>/`). A person approves every AI-DLC gate; each
approval becomes a `gate:` pull request that merges only when the checks pass. Staging builds
and signs the artifact; production deploys that exact verified artifact once staging tests pass
and a person approves.
