import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import type { RecommendResponse } from "../types";

const SAMPLE_GOALS = [
  "Testing pricing and enterprise AI governance controls for a global CPG deployment",
  "Comparing frontier AI safety and evaluation positioning across AI lab CEOs",
  "Pressure-testing an agentic software engineering lifecycle pitch for enterprise CTOs",
];

export function ResearchHome() {
  const navigate = useNavigate();
  const [goal, setGoal] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<RecommendResponse | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (goal.trim().length < 5) {
      setError("Please describe your research goal in at least 5 characters.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await api.recommendPersonas(goal.trim());
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to fetch recommendations.");
    } finally {
      setLoading(false);
    }
  };

  const launchInterview = async (personaId: string, starterQuestion?: string) => {
    setError(null);
    try {
      const { session } = await api.startInterview({
        personaId,
        researchGoal: result?.goal ?? goal.trim(),
        starterQuestion,
      });
      navigate(`/interview/${session.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to start interview.");
    }
  };

  return (
    <section aria-labelledby="home-heading">
      <div className="page-header">
        <h1 id="home-heading">Research Guide &amp; Orchestrator</h1>
        <p className="subtitle">
          Describe what you want to test—pricing, governance, positioning, or thought leadership—and
          get matched to grounded executive personas with rationale, blind spots, and starter questions.
        </p>
      </div>

      <div className="card" style={{ marginBottom: "1.5rem" }}>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="research-goal">What is your research goal?</label>
            <textarea
              id="research-goal"
              className="textarea"
              rows={3}
              placeholder="e.g., I'm testing pricing and governance controls for an enterprise AI platform..."
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
            />
          </div>

          <div className="chip-list" style={{ marginBottom: "1rem" }}>
            {SAMPLE_GOALS.map((sample) => (
              <button
                key={sample}
                type="button"
                className="chip-btn"
                onClick={() => setGoal(sample)}
              >
                {sample}
              </button>
            ))}
          </div>

          {error && (
            <div className="error-box" role="alert">
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Matching executive personas..." : "Find Executive Personas"}
          </button>
        </form>
      </div>

      {result && (
        <div>
          <div className="meta-row" style={{ marginBottom: "1rem" }}>
            <h2 style={{ margin: 0 }}>
              {result.hasStrongMatch ? "Recommended Executive Personas" : "No Strong Match Found"}
            </h2>
            <span className="badge badge-sim">Simulation</span>
          </div>

          {!result.hasStrongMatch ? (
            <div className="card">
              <p style={{ marginTop: 0 }}>{result.noMatchMessage}</p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/personas/new")}
              >
                Add a Public Executive Persona
              </button>
            </div>
          ) : (
            <div className="grid-cards">
              {result.recommendations.map((rec) => (
                <article key={rec.personaId} className="card">
                  <div className="meta-row">
                    <span className="badge badge-grounded">{rec.relevanceScore}% match</span>
                    <span className="badge badge-sim">Simulation</span>
                  </div>
                  <h3 style={{ fontSize: "1.45rem", marginBottom: "0.2rem" }}>{rec.name}</h3>
                  <p className="subtitle" style={{ fontSize: "0.875rem", marginBottom: "0.75rem" }}>
                    {rec.role} · {rec.organization}
                  </p>
                  <p style={{ fontSize: "0.92rem" }}>{rec.rationale}</p>

                  <div style={{ marginBottom: "0.85rem" }}>
                    <strong style={{ fontSize: "0.82rem" }}>Known blind spots:</strong>
                    <ul style={{ margin: "0.25rem 0 0", paddingLeft: "1.1rem", fontSize: "0.84rem", color: "var(--ink-muted)" }}>
                      {rec.blindSpots.map((spot) => (
                        <li key={spot}>{spot}</li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ marginBottom: "0.9rem" }}>
                    <strong style={{ fontSize: "0.82rem", display: "block", marginBottom: "0.4rem" }}>
                      Clickable starter questions:
                    </strong>
                    <div className="chip-list">
                      {rec.starterQuestions.map((q) => (
                        <button
                          key={q}
                          type="button"
                          className="chip-btn"
                          onClick={() => launchInterview(rec.personaId, q)}
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => launchInterview(rec.personaId)}
                    >
                      Start Clean-Slate 1:1
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => navigate(`/personas/${rec.personaId}`)}
                    >
                      View Profile Card
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
