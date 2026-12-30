<!-- GENERATED from context/product.md by scripts/context_sync.py. Do not edit here; edit context/product.md and re-run the script. -->

# Product context

> Agreed product facts that every agent must share. Fill this in for your product, keep it
> short, and leave the full requirements in `specs/<name>/`. If this file and the spec
> disagree, raise it at the next gate.

## What and for whom
**Executive Persona Lab** is a private research tool for product, market, and thought-leadership
researchers to build and interview simulated personas of real, public executives grounded strictly
in their actual public writing and commentary. Users describe a research goal, get matched to the
right executive personas by an AI Research Orchestrator, interview them 1:1 in character with
transparent source citations and grounding labels, and receive structured, evidence-backed
insights summaries.

## MVP scope
- **Persona Library & Profile Cards:** Browse available executive personas with one-page profile
  cards (role, org, positioning, core beliefs linked to source posts, best topics, likely
  objections, known blind spots). Seeded with 7 initial executive personas (Jayant Kumawat,
  Dr. Athina Kanioura, Magesh Bagavathi, Dario Amodei, Andrew Ng, Mustafa Suleyman, Demis
  Hassabis).
- **Goal-Based Persona Recommendation:** Natural-language research goal input ranked by the
  Orchestrator with fit rationale, blind-spot flags, clickable starter questions, and honest
  "no strong match" reporting.
- **Grounded 1:1 Interviews:** Multi-turn, cleanly formatted interviews with fresh-slate sessions,
  per-reply grounding badges (`Grounded`, `Inferred`, `Speculative`), one-sentence audit notes,
  clickable source links, evidence weighting, pushback resilience, and clear simulation labeling.
- **In-Interview Orchestrator Support:** On-demand follow-up question suggestions and mid-session
  hand-offs to another persona while preserving the overarching research goal.
- **Post-Interview Insights Summary:** Automatic structured summary (key reactions, objections,
  what would win them over, notable quotes with source references, grounding caveats).
- **On-Demand Persona Creation:** Add a new executive persona from a public LinkedIn or X profile
  URL/handle with automated post ingestion, profile extraction, and immediate registration.

## Non-goals for the MVP
- YouTube ingestion (talks, keynotes, podcast transcripts) — planned next phase.
- Holdout accuracy validation harness — planned next phase.
- Cross-persona side-by-side comparison and multi-executive group panels — planned next phase.
- Private account scraping, authenticated social logins, or public impersonation of real executives.

## Success measures
- 100% of persona replies display a grounding label, one-sentence audit note, and simulation label
- 90% of users who start a goal-based recommendation complete at least one interview and save an insights summary
- Every production change goes through the pipeline with all gates recorded
- A production finding becomes a GitHub issue within 5 minutes

## Settled questions
- Hosting and deployment target is **Netlify** (static SPA + Netlify Functions + Netlify Blobs/DB + Netlify AI Gateway).
- Public data only: no private data or personal social account logins are collected or required.
- Every persona reply, profile card, and saved interview artifact must be explicitly labeled as a **simulation**.
