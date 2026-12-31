import { useEffect, useState } from "react";
import { api } from "../api";
import { GroundingBadge } from "../components/GroundingBadge";
import type { InsightsSummary } from "../types";

export function SummariesPage() {
  const [summaries, setSummaries] = useState<InsightsSummary[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .listSummaries()
      .then((res) => setSummaries(res.summaries))
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load summaries."));
  }, []);

  return (
    <section aria-labelledby="summaries-heading">
      <div className="page-header">
        <h1 id="summaries-heading">Saved Insights Summaries</h1>
        <p className="subtitle">
          Structured, source-linked research artifacts generated when interviews conclude.
        </p>
      </div>

      {error && (
        <div className="error-box" role="alert">
          {error}
        </div>
      )}

      {summaries.length === 0 ? (
        <div className="card">
          <p style={{ margin: 0 }}>
            No Insights Summaries saved yet. Complete a 1:1 interview and click <strong>End &amp; Summarize</strong> to generate one.
          </p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          {summaries.map((s) => (
            <article key={s.id} className="card">
              <div className="meta-row">
                <h2 style={{ margin: 0 }}>{s.personaName}</h2>
                <span className="badge badge-sim">Simulation Artifact</span>
              </div>
              {s.researchGoal && (
                <p className="subtitle" style={{ marginBottom: "0.75rem" }}>
                  Goal: <strong>{s.researchGoal}</strong>
                </p>
              )}
              <p style={{ fontSize: "0.82rem", color: "var(--ink-muted)" }}>{s.simulationNotice}</p>

              <h3>Key Reactions</h3>
              <ul>{s.keyReactions.map((r) => <li key={r}>{r}</li>)}</ul>

              <h3>Objections &amp; Concerns</h3>
              <ul>{s.objectionsAndConcerns.map((o) => <li key={o}>{o}</li>)}</ul>

              <h3>What Would Win Them Over</h3>
              <ul>{s.whatWouldWinThemOver.map((w) => <li key={w}>{w}</li>)}</ul>

              {s.notableQuotes.length > 0 && (
                <>
                  <h3>Notable Quotes</h3>
                  <ul>
                    {s.notableQuotes.map((q, idx) => (
                      <li key={idx} style={{ marginBottom: "0.45rem" }}>
                        “{q.quote}” <GroundingBadge label={q.groundingLabel} />{" "}
                        {q.sourceUrls.map((u) => (
                          <a key={u} href={u} target="_blank" rel="noreferrer" style={{ marginLeft: "0.4rem" }}>
                            Source
                          </a>
                        ))}
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <h3>Grounding Caveats</h3>
              <ul>{s.groundingCaveats.map((c) => <li key={c}>{c}</li>)}</ul>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
