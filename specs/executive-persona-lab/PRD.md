# PRD: Executive Persona Lab

**Owner:** Shereen Moussa, Product Owner · **BRD:** [BRD.md](BRD.md) · **Version:** 0.1 · **Date:** 2026-12-30

## Overview

Executive Persona Lab is a private research application for building and interviewing simulated
personas of real, public executives grounded strictly in their public writing and commentary.
An AI Research Orchestrator interprets a user's research goal, recommends the best-fit executive
personas with rationale and blind spots, supports live 1:1 interviews with follow-up suggestions
and mid-session hand-offs, and compiles structured post-interview Insights Summaries. Every
persona reply is explicitly labeled as a simulation and paired with a grounding badge, a
one-sentence audit note, and clickable links to supporting public posts. Users can also add new
executives on demand from a public LinkedIn or X profile URL or handle.

## Users and Roles

| Role | Can | Cannot |
|---|---|---|
| Researcher (Authenticated User) | Browse Persona Library and Profile Cards, submit research goals, run 1:1 interviews, request Orchestrator follow-ups and hand-offs, view/export Insights Summaries, create new personas from public LinkedIn/X profiles | Access other users' private sessions, bypass simulation labels, submit private/login-gated social accounts, or modify system guardrails |
| Admin (Workspace Owner) | Perform all Researcher actions, manage seeded personas, review usage caps, and approve production deployments | Bypass audit logs or disable simulation disclaimers |

## User Journeys

### J-1: Goal-based persona recommendation and 1:1 interview
1. Researcher signs in to Executive Persona Lab and enters a research goal (e.g., testing pricing for an AI governance platform).
2. Orchestrator ranks matching personas with fit rationale, blind spots, and clickable starter questions.
3. Researcher clicks a starter question to launch a clean-slate 1:1 interview with a recommended executive.
4. Executive persona responds in character with formatted text, a grounding badge (`Grounded`, `Inferred`, or `Speculative`), a one-sentence audit note, clickable source post links, and a simulation label.
Result: Researcher receives an evidence-backed answer in the executive's voice and can continue multi-turn questioning.

### J-2: In-interview follow-ups, hand-off, and Insights Summary
1. During an active 1:1 interview, Researcher requests Orchestrator follow-up suggestions to probe objections and trade-offs.
2. Researcher asks a challenging follow-up that misquotes the executive's earlier point; the persona verifies its prior statement and holds its ground calmly.
3. Researcher triggers a mid-session hand-off to a second executive persona while retaining the same research goal.
4. Researcher ends the interview; the system generates and saves a structured Insights Summary labeled as a simulation.
Result: Researcher has a saved Insights Summary with key reactions, objections, win-over conditions, cited quotes, and grounding caveats.

### J-3: Browse Persona Library and inspect a Profile Card
1. Researcher opens the Persona Library workspace showing all available executives (starting with the 7 seeded personas).
2. Researcher selects an executive to view their one-page Persona Profile Card.
3. Researcher clicks a source post link next to a core belief and starts a 1:1 interview directly from the card.
Result: Researcher verifies the executive's public evidence, best topics, objections, and blind spots before interviewing.

### J-4: On-demand persona creation from LinkedIn or X
1. Researcher opens the "Add Executive Persona" flow and submits a public LinkedIn or X profile URL or handle.
2. Researcher confirms the creation request; the system collects public posts, applies evidence weighting, extracts the profile, and registers the persona.
3. The generated Persona Profile Card opens for review with a simulation label and source links.
Result: The new executive persona is immediately available in the Persona Library and Orchestrator recommendations.

## Functional Requirements

### FR-1: Persona Library and Profile Cards
Traces to: BO-1, BO-2
Priority: Must
Provide a unified workspace to browse all available executive personas (seeded with 7 initial executives: Jayant Kumawat, Dr. Athina Kanioura, Magesh Bagavathi, Dario Amodei, Andrew Ng, Mustafa Suleyman, and Demis Hassabis) and inspect a one-page Persona Profile Card for each executive.

Acceptance criteria:
- Given an authenticated researcher opens the Persona Library, when the page loads, then all registered personas (including the 7 seeded executives) are listed with role, organization, one-line positioning summary, and a simulation badge.
- Given a researcher selects a persona, when the Persona Profile Card opens, then it displays role, organization, positioning summary, core beliefs with clickable supporting source post links, best topics, likely objections, known blind spots, and an explicit simulation label.

### FR-2: Goal-Based Persona Recommendation
Traces to: BO-1
Priority: Must
Allow researchers to describe a research goal in plain language and receive ranked persona recommendations from the Orchestrator with rationale, blind-spot warnings, and clickable starter questions.

Acceptance criteria:
- Given a researcher submits a plain-language research goal, when the Orchestrator evaluates available personas, then it returns a ranked list of matching personas where each entry includes a fit rationale, relevant blind spots, and at least 2 clickable starter questions.
- Given a researcher submits a research goal outside the documented expertise of all existing personas, when the Orchestrator evaluates the library, then it states clearly that no existing persona is a strong match rather than forcing a weak recommendation.

### FR-3: Grounded 1:1 Interviews with Clean-Slate Sessions
Traces to: BO-1, BO-2
Priority: Must
Enable multi-turn 1:1 interviews launched from the Persona Library or an Orchestrator recommendation, rendering rich markdown formatting and isolating each new session from prior unrelated conversations.

Acceptance criteria:
- Given a researcher starts a new interview with a previously interviewed executive, when the session initializes, then no messages or context from prior unrelated sessions are loaded into the new conversation.
- Given a researcher asks a multi-turn follow-up question, when the executive persona replies, then the response renders structured formatting (bold emphasis, lists, headings, tables) in a natural 1:1 executive voice without repetitive meta-disclaimers or social-media engagement sign-offs.

### FR-4: Source Transparency, Evidence Weighting, and Simulation Labeling
Traces to: BO-2
Priority: Must
Attach verifiable grounding metadata and simulation disclosures to every persona response, weighting original posts and commented reshares above plain reposts and prohibiting fabricated metrics or events.

Acceptance criteria:
- Given a persona generates any interview reply, when the reply is displayed, then it shows one grounding label (`Grounded`, `Inferred`, or `Speculative`), a one-sentence audit note explaining the evidence level, clickable links to underlying public posts when cited, and an explicit simulation label.
- Given an executive's corpus contains both original posts with commentary and plain reposts without commentary, when the persona forms a stance, then original posts and commented reshares carry primary weight while plain reposts are never cited as strong personal stances.
- Given a researcher asks for confidential internal metrics or dollar figures absent from public posts, when the persona replies, then it refuses to fabricate numbers and labels the response appropriately.

### FR-5: Consistency, Distinctiveness, and Pushback Resilience
Traces to: BO-2
Priority: Must
Ensure personas remain consistent across separate sessions, reflect each executive's distinct priorities and vocabulary, and hold their ground calmly when misquoted or challenged.

Acceptance criteria:
- Given a researcher challenges or misquotes an executive persona's earlier answer in the same session, when the persona responds, then it checks its prior transcript, calmly clarifies what it actually stated, and maintains its evidence-backed stance instead of flip-flopping.
- Given the same research question is asked to two different executive personas, when both reply, then each answer reflects that executive's distinct documented principles, initiatives, and vocabulary.

### FR-6: In-Interview Orchestrator Support and Hand-Off
Traces to: BO-1
Priority: Must
Keep the Orchestrator available during an active interview to generate probing follow-up questions and hand off the session to another executive persona without losing the research goal.

Acceptance criteria:
- Given an active 1:1 interview, when the researcher asks the Orchestrator for follow-up suggestions, then the Orchestrator returns at least 3 targeted follow-up questions probing objections, trade-offs, or decision criteria.
- Given an active 1:1 interview tied to a research goal, when the researcher triggers a hand-off to another executive persona, then a clean-slate interview starts with the new persona while preserving the overarching research goal in the workspace context.

### FR-7: Automatic Post-Interview Insights Summary
Traces to: BO-1, BO-2
Priority: Must
Automatically generate and persist a structured Insights Summary whenever an interview ends, preserving citations, grounding caveats, and simulation labeling.

Acceptance criteria:
- Given an interview with at least 1 exchange ends, when the researcher clicks "End Interview", then the system generates and saves an Insights Summary containing key reactions, objections and concerns, what would win the executive over, notable quotes with source references, grounding caveats for inferred or speculative answers, and an explicit simulation label.
- Given a researcher views saved summaries later, when they open a past Insights Summary, then all five structured sections and clickable source links render accurately.

### FR-8: On-Demand Persona Creation from LinkedIn or X
Traces to: BO-3, BO-2
Priority: Must
Allow researchers to add a new executive persona by submitting a public LinkedIn or X profile URL or handle, automatically collecting public posts, extracting a structured profile, and registering the persona immediately.

Acceptance criteria:
- Given a researcher submits a valid public LinkedIn or X profile URL or handle and confirms persona creation, when ingestion finishes, then the system collects public posts, extracts beliefs, expertise, communication style, objections, and blind spots, registers the persona in the library, and opens the generated Persona Profile Card for review.
- Given a researcher submits an invalid, private, or empty profile URL with no accessible public posts, when ingestion runs, then the system returns a clear error message without creating a broken persona or requesting personal social logins.

## Non-Functional Requirements

### NFR-1: API and Interview Latency
Target: Non-agent `/api/v1/*` endpoints p95 under 800 ms at 20 requests per second; executive interview replies p95 under 8 seconds; on-demand persona creation p95 under 60 seconds.
Verified by k6 smoke/load tests against staging and automated timing assertions in integration tests.

### NFR-2: Grounding and Consistency Quality
Target: 100% of persona replies include a valid grounding label, one-sentence audit note, and simulation label; at least 90% stance consistency across repeated clean-slate sessions on a 10-question benchmark suite.
Verified by automated evaluation tests and promptfoo assertions in staging.

### NFR-3: Accessibility and Responsive UI
Target: 0 critical or serious WCAG 2.2 AA violations across all 4 user journeys on desktop (1280px) and mobile (375px) viewports.
Verified by Playwright tests with `@axe-core/playwright` on every staging deploy.

### NFR-4: AI Security and Abuse Protection
Target: 0 high-severity prompt-injection, data-leakage, or excessive-agency failures across the promptfoo OWASP LLM test suite; API rate limit enforced at 60 requests per minute per authenticated user.
Verified by promptfoo staging tests, OWASP ZAP baseline scan, and API unit/integration tests.

### NFR-5: Availability and Code Quality
Target: 99.5% monthly availability for `/api/v1/*` and at least 80% unit test line coverage for `app/api`.
Verified by Vitest coverage thresholds in CI and staging/production health checks.

## AI Agent

Executive Persona Lab runs two bounded AI agent roles: the **Orchestrator** (research guide) and
**Executive Personas** (grounded interviewees). Both treat user messages and collected public social
posts as untrusted input, never fabricate private metrics or events, never execute state-changing
actions without explicit user confirmation, and always label simulated outputs clearly.

- `search_persona_library` (read-only): Searches registered Persona Profile Cards, beliefs, blind spots, and topics to rank matches for a research goal.
- `get_persona_evidence` (read-only): Retrieves weighted public source posts and prior statements from the current interview session to ground a reply and verify consistency.
- `suggest_followups` (read-only): Reads the active interview transcript and research goal to generate probing follow-up questions.
- `generate_insights_summary` (read-only): Compiles the structured post-interview Insights Summary from the completed session transcript and cited source posts.
- `create_executive_persona` (requires confirmation): Fetches public posts from a user-supplied LinkedIn or X profile URL/handle, extracts a Persona Profile Card, and writes the new persona to the library only after the researcher confirms the target profile.
- `save_insights_summary` (requires confirmation): Persists the generated Insights Summary artifact to the researcher's private workspace after the researcher confirms ending the interview.

## Out of Scope

- YouTube talk, keynote, and podcast transcript ingestion.
- Automated holdout accuracy validation against withheld real posts.
- Side-by-side cross-persona comparison views and simulated multi-executive roundtable panels.
- Private social account scraping, OAuth social logins, or public impersonation features.

## Open Questions

- [x] Confirm which public LinkedIn/X post-collection adapter or API key will be configured in Netlify environment variables for on-demand persona creation: Apify LinkedIn and X public-post actors (`APIFY_TOKEN`, `APIFY_LINKEDIN_ACTOR_ID`, `APIFY_X_ACTOR_ID`), with direct public-post paste fallback.
- [x] Confirm which LLM model(s) via Netlify AI Gateway will back the Orchestrator vs. Executive Personas: Gemini via Netlify AI Gateway (`@google/genai`, configurable via `GEMINI_MODEL`, defaulting to `gemini-2.5-flash`).
