<!-- GENERATED from context/glossary.md by scripts/context_sync.py. Do not edit here; edit context/glossary.md and re-run the script. -->

# Glossary

> One meaning per term, used the same way by every agent, document and test.

| Term | Meaning |
|---|---|
| Tool call | An AI agent's request to run a tool; always validated and authorized server-side. |
| Gate | An AI-DLC approval point. A person approves it in Claude Code (recorded in the AI-DLC audit); `scripts/gate_pr.sh` then opens the pull request `gate: <stage> - <summary>`. |
| BRD | Business Requirements Document, `specs/<name>/BRD.md`: the why. Business objectives `BO-n`, each with a numeric measure. |
| PRD | Product Requirements Document, `specs/<name>/PRD.md`: the what. Requirements `FR-n` (traced to `BO-n`, Given/When/Then criteria), `NFR-n` (numeric targets), journeys `J-n`, agent tools. |
| Spec | A BRD and PRD pair in `specs/<name>/`; the only input the pipeline builds from. |
| Readiness check | `scripts/spec_check.py`: deterministic check that a spec is complete, testable and traceable. Runs in the Spec intake workflow and at the start of `/spec-build`. |
| Spec build | `/spec-build <name>` in Claude Code: checks the spec, loads the context layer and starts AI-DLC from the spec. |
| Intent | One AI-DLC piece of work (feature, bugfix, security patch) with its own artifacts and audit trail. |
| Unit | An AI-DLC Construction slice built and tested on its own. |
| Epic / story | BMad planning units: an epic is an independently working capability; a story is verifiable end to end. |
| Finding | A production signal: a cloud alarm named `aidlc-closed-loop-*` firing, or a threat-detection finding. |
| Closed loop | Finding → GitHub issue → AI-DLC fix → lesson in `context/lessons.md` → every agent reads it. |
| Fingerprint | Stable ID of a finding; repeats add a comment to the open issue instead of a new issue. |
| Context layer | The `context/` folder: the single source of truth every agent reads. |
| Orchestrator | The AI Research Guide that interprets a user's research goal, recommends executive personas, suggests follow-ups, handles mid-session hand-offs, triggers persona builds, and compiles insights summaries. |
| Executive Persona | A simulated interviewee modeled on one real public executive, grounded strictly in their public posts and explicitly labeled as a simulation. |
| Persona Profile Card | A one-page structured summary of an executive persona: role, org, positioning, core beliefs with source links, best topics, likely objections, and known blind spots. |
| Grounding Label | Per-reply evidence badge (`Grounded`, `Inferred`, or `Speculative`) paired with a one-sentence audit note and clickable source post links. |
| Evidence Weighting | Rule that original posts and reshares with the executive's own commentary count as primary evidence, while plain reposts carry lower weight. |
| Insights Summary | Structured post-interview artifact capturing key reactions, objections, what would win the executive over, notable quotes with source references, and grounding caveats. |
