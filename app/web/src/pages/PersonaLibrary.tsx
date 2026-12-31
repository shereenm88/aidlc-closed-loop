import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api";
import type { ExecutivePersona } from "../types";

export function PersonaLibrary() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [personas, setPersonas] = useState<ExecutivePersona[]>([]);
  const [selected, setSelected] = useState<ExecutivePersona | null>(null);
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .listPersonas()
      .then((res) => setPersonas(res.personas))
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load personas."));
  }, []);

  useEffect(() => {
    if (!id) {
      setSelected(null);
      return;
    }
    api
      .getPersona(id)
      .then((res) => setSelected(res.persona))
      .catch((err) => setError(err instanceof Error ? err.message : "Persona not found."));
  }, [id]);

  const startInterview = async (personaId: string) => {
    try {
      const { session } = await api.startInterview({ personaId });
      navigate(`/interview/${session.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to start interview.");
    }
  };

  if (selected) {
    const sourceMap = new Map(selected.sourcePosts.map((s) => [s.id, s]));
    return (
      <section aria-labelledby="profile-heading">
        <div className="meta-row" style={{ marginBottom: "1rem" }}>
          <Link to="/personas">← Back to Persona Library</Link>
          <span className="badge badge-sim">Simulation Profile Card</span>
        </div>

        <article className="card">
          <div className="meta-row">
            <div>
              <h1 id="profile-heading" style={{ fontSize: "2.1rem", marginBottom: "0.2rem" }}>
                {selected.name}
              </h1>
              <p className="subtitle">
                {selected.role} · {selected.organization}
              </p>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => startInterview(selected.id)}
            >
              Start 1:1 Interview
            </button>
          </div>

          <p style={{ marginTop: "1rem" }}>{selected.positioningSummary}</p>
          <p style={{ fontSize: "0.85rem", color: "var(--ink-muted)" }}>{selected.simulationNotice}</p>

          <hr style={{ border: 0, borderTop: "1px solid var(--border)", margin: "1.25rem 0" }} />

          <h2>Core Beliefs &amp; Supporting Public Sources</h2>
          <ul style={{ paddingLeft: "1.2rem" }}>
            {selected.coreBeliefs.map((belief) => (
              <li key={belief.id} style={{ marginBottom: "0.75rem" }}>
                <div>{belief.statement}</div>
                <div style={{ fontSize: "0.82rem", marginTop: "0.25rem" }}>
                  {belief.sourcePostIds.map((srcId) => {
                    const src = sourceMap.get(srcId);
                    if (!src) return null;
                    return (
                      <a
                        key={srcId}
                        href={src.url}
                        target="_blank"
                        rel="noreferrer"
                        style={{ marginRight: "0.75rem" }}
                      >
                        [{src.platform.toUpperCase()} · {src.weight} evidence]
                      </a>
                    );
                  })}
                </div>
              </li>
            ))}
          </ul>

          <div className="grid-cards" style={{ marginTop: "1.25rem" }}>
            <div>
              <h3>Best Topics to Interview</h3>
              <ul>
                {selected.bestTopics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Likely Objections</h3>
              <ul>
                {selected.likelyObjections.map((obj) => (
                  <li key={obj}>{obj}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Known Blind Spots</h3>
              <ul>
                {selected.blindSpots.map((spot) => (
                  <li key={spot}>{spot}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </section>
    );
  }

  const filtered = personas.filter((p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return `${p.name} ${p.role} ${p.organization} ${p.bestTopics.join(" ")}`.toLowerCase().includes(q);
  });

  return (
    <section aria-labelledby="library-heading">
      <div className="meta-row page-header">
        <div>
          <h1 id="library-heading">Executive Persona Library</h1>
          <p className="subtitle">
            Browse grounded executive personas built strictly from public writing and commentary.
          </p>
        </div>
        <Link to="/personas/new" className="btn btn-primary">
          + Add Executive Persona
        </Link>
      </div>

      {error && (
        <div className="error-box" role="alert">
          {error}
        </div>
      )}

      <div className="field" style={{ maxWidth: "420px", marginBottom: "1.25rem" }}>
        <label htmlFor="persona-filter">Filter personas</label>
        <input
          id="persona-filter"
          className="input"
          type="search"
          placeholder="Search by name, org, or topic..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="grid-cards">
        {filtered.map((p) => (
          <article key={p.id} className="card">
            <div className="meta-row">
              <span className="badge badge-sim">Simulation</span>
              <span style={{ fontSize: "0.78rem", color: "var(--ink-muted)" }}>
                {p.sourcePosts.length} public source(s)
              </span>
            </div>
            <h2 style={{ fontSize: "1.5rem", marginBottom: "0.2rem" }}>{p.name}</h2>
            <p className="subtitle" style={{ fontSize: "0.86rem", marginBottom: "0.7rem" }}>
              {p.role} · {p.organization}
            </p>
            <p style={{ fontSize: "0.9rem", marginBottom: "1rem" }}>{p.positioningSummary}</p>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              <Link to={`/personas/${p.id}`} className="btn btn-secondary">
                Profile Card
              </Link>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => startInterview(p.id)}
              >
                Interview 1:1
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
