import { NavLink, Route, Routes } from "react-router-dom";
import { AddPersonaPage } from "./pages/AddPersonaPage";
import { InterviewStudio } from "./pages/InterviewStudio";
import { PersonaLibrary } from "./pages/PersonaLibrary";
import { ResearchHome } from "./pages/ResearchHome";
import { SummariesPage } from "./pages/SummariesPage";

export function App() {
  return (
    <div className="app-shell">
      <div className="sim-banner" role="note">
        Private Research Simulation Workspace — All executive personas, profile cards, and summaries are AI simulations grounded in public commentary.
      </div>
      <header className="top-nav">
        <NavLink to="/" className="brand">
          <span className="brand-title">Executive Persona Lab</span>
        </NavLink>
        <nav className="nav-links" aria-label="Primary">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            Research Guide
          </NavLink>
          <NavLink to="/personas" end className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            Persona Library
          </NavLink>
          <NavLink to="/summaries" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            Summaries
          </NavLink>
          <NavLink to="/personas/new" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
            + Add Persona
          </NavLink>
        </nav>
      </header>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<ResearchHome />} />
          <Route path="/personas" element={<PersonaLibrary />} />
          <Route path="/personas/new" element={<AddPersonaPage />} />
          <Route path="/personas/:id" element={<PersonaLibrary />} />
          <Route path="/interview/:id" element={<InterviewStudio />} />
          <Route path="/summaries" element={<SummariesPage />} />
        </Routes>
      </main>
    </div>
  );
}
