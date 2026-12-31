import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { App } from "../src/App";

const MOCK_PERSONA = {
  id: "dario-amodei",
  name: "Dario Amodei",
  role: "CEO & Co-Founder",
  organization: "Anthropic",
  positioningSummary: "Frontier AI lab CEO pairing rapid capability scaling with empirical safety.",
  communicationStyle: "Analytical and candid.",
  coreBeliefs: [{ id: "da-b1", statement: "Safety evaluations must scale with capabilities.", sourcePostIds: ["da-p1"] }],
  bestTopics: ["Frontier AI safety"],
  likelyObjections: ["Is this real testing or compliance theater?"],
  blindSpots: ["Traditional retail merchandising"],
  sourcePosts: [
    {
      id: "da-p1",
      platform: "x",
      url: "https://x.com/DarioAmodei",
      publishedAt: "2026-10-12",
      postType: "original",
      weight: "primary",
      excerpt: "Safety commitments require concrete evaluations.",
      topics: ["ai-safety"],
    },
  ],
  isSimulation: true,
  simulationNotice: "Simulation: Generated from public commentary for private research only.",
  createdAt: "2026-12-30T00:00:00.000Z",
};

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Executive Persona Lab UI (Unit 2)", () => {
  it("renders permanent simulation banner and goal-based recommendations (J-1)", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          goal: "Testing AI governance pricing",
          hasStrongMatch: true,
          simulationNotice: MOCK_PERSONA.simulationNotice,
          recommendations: [
            {
              personaId: "dario-amodei",
              name: "Dario Amodei",
              role: "CEO & Co-Founder",
              organization: "Anthropic",
              relevanceScore: 92,
              rationale: "Strong fit on governance and evaluations.",
              blindSpots: ["Traditional retail merchandising"],
              starterQuestions: ["What is your first reaction?", "Where would you push back?"],
              isSimulation: true,
            },
          ],
        }),
        { status: 200 },
      ),
    );

    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>,
    );

    expect(screen.getByRole("note")).toHaveTextContent(/simulation/i);
    fireEvent.change(screen.getByLabelText(/what is your research goal/i), {
      target: { value: "Testing AI governance pricing" },
    });
    fireEvent.click(screen.getByRole("button", { name: /find executive personas/i }));

    await waitFor(() => {
      expect(screen.getByText("Dario Amodei")).toBeInTheDocument();
      expect(screen.getByText(/92% match/i)).toBeInTheDocument();
    });
  });

  it("renders Persona Library and one-page Profile Card with source links (J-3)", async () => {
    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(new Response(JSON.stringify({ personas: [MOCK_PERSONA], count: 1 }), { status: 200 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ persona: MOCK_PERSONA }), { status: 200 }));

    render(
      <MemoryRouter initialEntries={["/personas/dario-amodei"]}>
        <App />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "Dario Amodei" })).toBeInTheDocument();
      expect(screen.getByText(/Safety evaluations must scale/i)).toBeInTheDocument();
      expect(screen.getByText(/Simulation Profile Card/i)).toBeInTheDocument();
    });
  });

  it("enforces explicit confirmation before creating a persona from LinkedIn/X (J-4)", async () => {
    render(
      <MemoryRouter initialEntries={["/personas/new"]}>
        <App />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByLabelText(/public linkedin or x profile/i), {
      target: { value: "https://x.com/satyanadella" },
    });
    fireEvent.click(screen.getByRole("button", { name: /create & register persona/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/confirm/i);
  });
});
