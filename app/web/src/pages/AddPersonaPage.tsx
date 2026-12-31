import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import type { SourcePlatform } from "../types";

export function AddPersonaPage() {
  const navigate = useNavigate();
  const [profileUrlOrHandle, setProfileUrlOrHandle] = useState("");
  const [platform, setPlatform] = useState<SourcePlatform>("linkedin");
  const [displayName, setDisplayName] = useState("");
  const [role, setRole] = useState("");
  const [organization, setOrganization] = useState("");
  const [postUrl, setPostUrl] = useState("");
  const [postText, setPostText] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!confirmed) {
      setError("Please confirm that you want to create a simulated persona from this public profile.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const { persona } = await api.ingestPersona({
        profileUrlOrHandle: profileUrlOrHandle.trim(),
        platform,
        displayName: displayName.trim() || undefined,
        role: role.trim() || undefined,
        organization: organization.trim() || undefined,
        publicPosts:
          postUrl.trim() && postText.trim()
            ? [{ url: postUrl.trim(), text: postText.trim(), postType: "original" }]
            : undefined,
        confirmed: true,
      });
      navigate(`/personas/${persona.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create persona.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section aria-labelledby="add-persona-heading">
      <div className="page-header">
        <h1 id="add-persona-heading">Add Executive Persona</h1>
        <p className="subtitle">
          Build a new simulated persona strictly from a public LinkedIn or X profile—no personal social logins required.
        </p>
      </div>

      <div className="card" style={{ maxWidth: "680px" }}>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="profile-url">Public LinkedIn or X Profile URL / Handle</label>
            <input
              id="profile-url"
              className="input"
              required
              placeholder="https://www.linkedin.com/in/username/ or https://x.com/handle"
              value={profileUrlOrHandle}
              onChange={(e) => setProfileUrlOrHandle(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="platform-select">Platform</label>
            <select
              id="platform-select"
              className="select"
              value={platform}
              onChange={(e) => setPlatform(e.target.value as SourcePlatform)}
            >
              <option value="linkedin">LinkedIn (public profile)</option>
              <option value="x">X (public handle)</option>
            </select>
          </div>

          <div className="grid-cards" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
            <div className="field">
              <label htmlFor="exec-name">Executive Name (optional)</label>
              <input id="exec-name" className="input" value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="exec-role">Role (optional)</label>
              <input id="exec-role" className="input" value={role} onChange={(e) => setRole(e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="exec-org">Organization (optional)</label>
              <input id="exec-org" className="input" value={organization} onChange={(e) => setOrganization(e.target.value)} />
            </div>
          </div>

          <div className="field">
            <label htmlFor="post-url">Sample Public Post URL (optional fallback if no live adapter is set)</label>
            <input
              id="post-url"
              className="input"
              type="url"
              placeholder="https://www.linkedin.com/posts/..."
              value={postUrl}
              onChange={(e) => setPostUrl(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="post-text">Sample Public Post Commentary (optional fallback)</label>
            <textarea
              id="post-text"
              className="textarea"
              rows={3}
              placeholder="Paste public post text to extract beliefs and ground the persona immediately..."
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
            />
          </div>

          <div className="field">
            <label style={{ display: "flex", gap: "0.5rem", alignItems: "flex-start", fontWeight: 500 }}>
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
              />
              <span>
                I confirm this persona will be built strictly from public commentary for private research and labeled as a simulation.
              </span>
            </label>
          </div>

          {error && (
            <div className="error-box" role="alert">
              {error}
            </div>
          )}

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Building Persona Profile Card..." : "Create & Register Persona"}
          </button>
        </form>
      </div>
    </section>
  );
}
