import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api";
import { GroundingBadge } from "../components/GroundingBadge";
import { MarkdownView } from "../components/MarkdownView";
import type { ExecutivePersona, InsightsSummary, InterviewSession } from "../types";

export function InterviewStudio() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [session, setSession] = useState<InterviewSession | null>(null);
  const [personas, setPersonas] = useState<ExecutivePersona[]>([]);
  const [input, setInput] = useState("");
  const [followups, setFollowups] = useState<string[]>([]);
  const [handoffTarget, setHandoffTarget] = useState("");
  const [confirmEnd, setConfirmEnd] = useState(false);
  const [summary, setSummary] = useState<InsightsSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.listPersonas().then((r) => setPersonas(r.personas)).catch(() => {});
  }, []);

  useEffect(() => {
    if (!id) return;
    setSummary(null);
    setFollowups([]);
    setConfirmEnd(false);
    api
      .getInterview(id)
      .then((res) => setSession(res.session))
      .catch((err) => setError(err instanceof Error ? err.message : "Unable to load interview."));
  }, [id]);

  const sendQuestion = async (text: string) => {
    if (!id || !text.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await api.sendMessage(id, text.trim());
      setSession(res.session);
      setInput("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send message.");
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const loadFollowups = async () => {
    if (!id) return;
    setError(null);
    try {
      const res = await api.suggestFollowups(id);
      setFollowups(res.suggestions);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to suggest follow-ups.");
    }
  };

  const handleHandoff = async () => {
    if (!id || !handoffTarget) return;
    setError(null);
    try {
      const res = await api.handoffInterview(id, handoffTarget);
      navigate(`/interview/${res.session.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to hand off session.");
    }
  };

  const handleConfirmEnd = async () => {
    if (!id) return;
    setError(null);
    try {
      const res = await api.endAndSummarize(id);
      setSummary(res.summary);
      setConfirmEnd(false);
      if (session) setSession({ ...session, status: "ended" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to generate summary.");
    }
  };

  if (!session) {
    return (
      <section className="card">
        {error ? <div className="error-box">{error}</div> : <p>Loading clean-slate interview session...</p>}
      </section>
    );
  }

  return (
    <section aria-labelledby="studio-heading">
      <div className="meta-row" style={{ marginBottom: "1rem" }}>
        <div>
          <h1 id="studio-heading" style={{ fontSize: "2rem", marginBottom: "0.2rem" }}>
            1:1 Interview: {session.personaName}
          </h1>
          {session.researchGoal && (
            <p className="subtitle" style={{ fontSize: "0.9rem" }}>
              Research goal: <strong>{session.researchGoal}</strong>
            </p>
          )}
        </div>
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap" }}>
          <span className="badge badge-sim">Simulation · Clean-Slate Session</span>
          {session.status === "active" && session.messages.length > 0 && (
            <button type="button" className="btn btn-secondary" onClick={() => setConfirmEnd(true)}>
              End &amp; Summarize
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="error-box" role="alert">
          {error}
        </div>
      )}

      {confirmEnd && (
        <div className="card" style={{ marginBottom: "1rem", borderColor: "var(--accent)" }} role="dialog" aria-label="Confirm ending interview">
          <p style={{ marginTop: 0 }}>
            <strong>Confirm ending interview?</strong> This closes the session and saves a structured Insights Summary to your workspace.
          </p>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button type="button" className="btn btn-primary" onClick={handleConfirmEnd}>
              Confirm &amp; Save Summary
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => setConfirmEnd(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {summary && (
        <article className="card" style={{ marginBottom: "1.25rem", borderColor: "var(--grounded-ink)" }}>
          <div className="meta-row">
            <h2 style={{ margin: 0 }}>Insights Summary — {summary.personaName}</h2>
            <span className="badge badge-sim">Simulation Artifact</span>
          </div>
          <p style={{ fontSize: "0.84rem", color: "var(--ink-muted)" }}>{summary.simulationNotice}</p>
          <h3>Key Reactions</h3>
          <ul>{summary.keyReactions.map((r) => <li key={r}>{r}</li>)}</ul>
          <h3>Objections &amp; Concerns</h3>
          <ul>{summary.objectionsAndConcerns.map((o) => <li key={o}>{o}</li>)}</ul>
          <h3>What Would Win Them Over</h3>
          <ul>{summary.whatWouldWinThemOver.map((w) => <li key={w}>{w}</li>)}</ul>
          <h3>Grounding Caveats</h3>
          <ul>{summary.groundingCaveats.map((c) => <li key={c}>{c}</li>)}</ul>
        </article>
      )}

      <div className="studio-layout">
        <div className="card">
          {session.messages.length === 0 ? (
            <p className="subtitle">
              Clean-slate interview ready. Ask {session.personaName} a question below, or request Orchestrator follow-ups.
            </p>
          ) : (
            <div className="message-list">
              {session.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`message ${msg.role === "interviewer" ? "message-interviewer" : "message-persona"}`}
                >
                  <div className="meta-row">
                    <strong>{msg.role === "interviewer" ? "You" : session.personaName}</strong>
                    {msg.role === "persona" && (
                      <div style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                        {msg.groundingLabel && <GroundingBadge label={msg.groundingLabel} />}
                        <span className="badge badge-sim">Simulation</span>
                      </div>
                    )}
                  </div>
                  <MarkdownView content={msg.content} />
                  {msg.role === "persona" && (
                    <div className="audit-box">
                      {msg.auditNote && <div><strong>Audit note:</strong> {msg.auditNote}</div>}
                      {msg.citations && msg.citations.length > 0 && (
                        <div style={{ marginTop: "0.35rem" }}>
                          <strong>Sources: </strong>
                          {msg.citations.map((c) => (
                            <a
                              key={c.sourcePostId}
                              href={c.url}
                              target="_blank"
                              rel="noreferrer"
                              style={{ marginRight: "0.75rem" }}
                            >
                              {c.platform.toUpperCase()} ({c.weight})
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {session.status === "active" && (
            <form onSubmit={handleFormSubmit}>
              <div className="field">
                <label htmlFor="interview-question">Ask {session.personaName}</label>
                <textarea
                  id="interview-question"
                  className="textarea"
                  rows={3}
                  placeholder="Ask a question, test an objection, or challenge a prior point..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading || !input.trim()}>
                {loading ? "Thinking..." : "Send Question"}
              </button>
            </form>
          )}
        </div>

        <aside className="card" aria-label="In-interview Orchestrator support">
          <h2 style={{ fontSize: "1.4rem", marginBottom: "0.5rem" }}>Orchestrator Co-Pilot</h2>
          <p className="subtitle" style={{ fontSize: "0.85rem", marginBottom: "1rem" }}>
            Probe deeper objections or hand off to another executive without losing your research goal.
          </p>

          <button type="button" className="btn btn-secondary" style={{ width: "100%", marginBottom: "0.85rem" }} onClick={loadFollowups}>
            Suggest Follow-Up Questions
          </button>

          {followups.length > 0 && (
            <div className="chip-list" style={{ marginBottom: "1.25rem" }}>
              {followups.map((q) => (
                <button key={q} type="button" className="chip-btn" onClick={() => sendQuestion(q)}>
                  {q}
                </button>
              ))}
            </div>
          )}

          <div className="field">
            <label htmlFor="handoff-select">Hand off mid-session to</label>
            <select
              id="handoff-select"
              className="select"
              value={handoffTarget}
              onChange={(e) => setHandoffTarget(e.target.value)}
            >
              <option value="">Select executive...</option>
              {personas
                .filter((p) => p.id !== session.personaId)
                .map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.organization})
                  </option>
                ))}
            </select>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            style={{ width: "100%" }}
            disabled={!handoffTarget}
            onClick={handleHandoff}
          >
            Hand Off Session
          </button>
        </aside>
      </div>
    </section>
  );
}
