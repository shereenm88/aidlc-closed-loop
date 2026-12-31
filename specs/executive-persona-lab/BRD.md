# BRD: Executive Persona Lab

**Owner:** Shereen Moussa, Product Owner · **Status:** Draft · **Version:** 0.1 · **Date:** 2026-12-30

## Problem Statement

Product managers, market researchers, and thought-leadership teams need to anticipate how specific
real-world executives will react to product concepts, pricing models, governance capabilities, or
industry narratives. Today, teams either spend hours manually reading dozens of scattered LinkedIn
and X posts or rely on generic AI prompts that hallucinate executive opinions with no factual
grounding. Generic AI replies flatten executive differences, flip-flop under pushback, and offer
no verifiable source links, leading to flawed positioning and avoidable executive objections.
Executive Persona Lab solves this by providing a private research workspace where users match their
research goal to grounded executive personas, conduct realistic 1:1 interviews backed by public
sources, and leave with structured, evidence-linked insights.

## Business Objectives

### BO-1: Accelerate evidence-backed executive research
Enable researchers to go from a plain-language research goal to matched executive personas and a
structured, source-cited interview summary without manual social-post sifting.
Measure: Median time from entering a research goal to generating a saved Insights Summary under 10 minutes within the first 30 days.

### BO-2: Ensure high fidelity, source transparency, and simulation integrity
Guarantee that simulated executive responses stay anchored to documented public commentary,
distinguish primary stances from speculative extrapolations, resist sycophantic flip-flopping,
and clearly disclose simulation status.
Measure: 100% of persona replies include a grounding label, one-sentence audit note, and simulation disclosure, with at least 90% stance consistency on repeated benchmark questions.

### BO-3: Expand persona coverage on demand
Allow researchers to onboard any new public executive from a LinkedIn or X profile URL or handle
so the workspace scales beyond the initial 7 seeded executives without engineering intervention.
Measure: At least 90% of valid public LinkedIn and X profile submissions produce a registered Persona Profile Card in under 60 seconds.

## Stakeholders

| Role | Who | Interest | Decides |
|---|---|---|---|
| Sponsor & Product Owner | Shereen Moussa | Fast, trustworthy private executive research tool | Scope, priorities, production release approval |
| Market & Product Researchers | Internal research users | Testing concepts, pricing, governance, and objections across leaders | Research goals, persona relevance feedback |
| Content & Thought Leadership | Internal content strategists | Exploring executive framing and comparing viewpoints | Topic coverage, benchmark questions |

## Scope

### In scope
- Private workspace with a Persona Library and one-page Persona Profile Cards, seeded with 7 initial executives (Jayant Kumawat, Dr. Athina Kanioura, Magesh Bagavathi, Dario Amodei, Andrew Ng, Mustafa Suleyman, Demis Hassabis).
- Orchestrator-guided goal-based persona recommendation with rationale, blind-spot flags, clickable starter questions, and honest no-match responses.
- Grounded 1:1 multi-turn executive interviews with clean-slate sessions, source transparency (grounding labels, audit notes, source links), evidence weighting, pushback resilience, natural interview voice, and zero fabrication.
- In-interview Orchestrator support for suggested follow-up questions and mid-session hand-offs while retaining the overarching research goal.
- Automatic post-interview Insights Summary saved as a structured artifact.
- On-demand persona creation from a public LinkedIn or X profile URL or handle.
- Explicit simulation labeling across every reply, profile card, and saved interview artifact.

### Out of scope
- YouTube ingestion (talks, keynotes, and podcast transcripts) — planned for a subsequent phase.
- Automated holdout accuracy validation harness — planned for a subsequent phase.
- Cross-persona side-by-side comparison views and multi-executive group roundtable panels — planned for a subsequent phase.
- Scraping private accounts, requiring user social-media logins, or public impersonation of real executives.

## Success Metrics

- 90% of researchers who submit a research goal complete at least 1 grounded interview and save an Insights Summary.
- 100% of persona responses, profile cards, and saved summaries display an explicit simulation label.
- 100% of persona replies include a grounding label (`Grounded`, `Inferred`, or `Speculative`) and a one-sentence audit note.
- 90% stance consistency when the same executive persona is asked the same benchmark question across 2 separate clean-slate sessions.
- 90% of on-demand persona creation requests from public LinkedIn or X profiles complete in under 60 seconds.

## Constraints

- **Public data only:** Personas must be built exclusively from publicly available posts and commentary with no private data or personal account logins.
- **Private research use:** Access is restricted to authorized internal researchers; outputs must never be presented as real statements from the executives.
- **Budget & hosting:** Hosted on Netlify using pay-per-use serverless and AI services with per-request token and rate limits to keep idle and operating costs predictable.
- **Compliance & ethics:** Clear simulation disclaimers on every persona output and strict prohibition against fabricating private metrics, dollar figures, or undocumented events.

## Assumptions

- Public posts from LinkedIn and X provide sufficient signal to model core beliefs, communication style, likely objections, and blind spots for active public executives.
- Researchers will supply a clear enough research goal (at least one sentence) for the Orchestrator to rank personas accurately.
- Public profile collection mechanisms (or configured public data providers) remain accessible within rate limits for on-demand persona creation.

## Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Persona hallucinates private metrics or undocumented quotes | Med | High | Enforce structured grounding labels, citation verification against stored posts, and no-fabrication guardrails tested by promptfoo. |
| Indirect prompt injection embedded in a public social post | Med | High | Treat all fetched social posts as untrusted data, separate system instructions from source context, and run OWASP LLM promptfoo tests in staging. |
| LinkedIn or X public post collection rate-limited or blocked | Med | Med | Graceful error reporting, clear user feedback when public evidence is thin, and caching of collected public posts. |
| Sycophantic flip-flopping when interviewer pushes back | Med | Med | Explicit anti-sycophancy verification step checking prior session transcript and documented principles before answering. |

## Open Questions

- [x] Which public data provider or scraping adapter should be used for on-demand LinkedIn and X post collection in production: Apify LinkedIn and X public-post actors configured via Netlify environment variables (`APIFY_TOKEN`, `APIFY_LINKEDIN_ACTOR_ID`, `APIFY_X_ACTOR_ID`), with direct public-post paste fallback for offline or manual research.
- [x] Which hosting platform will be used for staging and production: Netlify (static SPA + Netlify Functions + Netlify Blobs/DB + Netlify AI Gateway).
