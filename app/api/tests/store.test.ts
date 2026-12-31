import { beforeEach, describe, expect, it, vi } from "vitest";
import type { InsightsSummary, InterviewSession } from "../src/schemas.js";
import { SEEDED_PERSONAS } from "../src/seed-personas.js";

const mockData = new Map<string, unknown>();

const mockBlobHandle = {
  get: vi.fn(async (key: string) => (mockData.has(key) ? structuredClone(mockData.get(key)) : null)),
  setJSON: vi.fn(async (key: string, value: unknown) => {
    mockData.set(key, structuredClone(value));
  }),
  list: vi.fn(async ({ prefix }: { prefix?: string } = {}) => ({
    blobs: Array.from(mockData.keys())
      .filter((k) => !prefix || k.startsWith(prefix))
      .map((key) => ({ key })),
  })),
};

const getStoreMock = vi.fn(() => mockBlobHandle);
const getDeployStoreMock = vi.fn(() => mockBlobHandle);

vi.mock("@netlify/blobs", () => ({
  getStore: getStoreMock,
  getDeployStore: getDeployStoreMock,
}));

const { NetlifyBlobWorkspaceStore } = await import("../src/store.js");

describe("NetlifyBlobWorkspaceStore", () => {
  beforeEach(() => {
    mockData.clear();
    vi.clearAllMocks();
  });

  it("opens deploy-scoped store with strong consistency outside production", async () => {
    const store = new NetlifyBlobWorkspaceStore("deploy-preview");
    const session: InterviewSession = {
      id: "int-strong-1",
      userId: "researcher-1",
      personaId: "dario-amodei",
      personaName: "Dario Amodei",
      status: "active",
      messages: [],
      createdAt: "2026-12-31T00:00:00.000Z",
      updatedAt: "2026-12-31T00:00:00.000Z",
      isSimulation: true,
    };

    await store.createSession(session);
    const loaded = await store.getSession("int-strong-1");
    expect(loaded?.id).toBe("int-strong-1");
    expect(getDeployStoreMock).toHaveBeenCalledWith({
      name: "executive-persona-lab",
      consistency: "strong",
    });
    expect(getStoreMock).not.toHaveBeenCalled();

    session.status = "ended";
    await store.saveSession(session);
    expect((await store.getSession("int-strong-1"))?.status).toBe("ended");
  });

  it("opens site-wide store with strong consistency in production and persists personas + summaries", async () => {
    const store = new NetlifyBlobWorkspaceStore("production");

    const seeded = await store.getPersona("dario-amodei");
    expect(seeded?.name).toBe("Dario Amodei");

    const custom = structuredClone(SEEDED_PERSONAS[0]!);
    custom.id = "custom-exec";
    custom.name = "Custom Executive";
    await store.savePersona(custom);

    const all = await store.listPersonas();
    expect(all.some((p) => p.id === "custom-exec")).toBe(true);
    expect((await store.getPersona("custom-exec"))?.name).toBe("Custom Executive");

    const summary: InsightsSummary = {
      id: "sum-1",
      sessionId: "int-1",
      userId: "researcher-1",
      personaId: "custom-exec",
      personaName: "Custom Executive",
      keyReactions: ["Anchored in public principles."],
      objectionsAndConcerns: ["Proof required."],
      whatWouldWinThemOver: ["Verifiable metrics."],
      notableQuotes: [],
      groundingCaveats: ["Simulation only."],
      isSimulation: true,
      simulationNotice: "Simulation",
      createdAt: "2026-12-31T00:00:00.000Z",
    };
    await store.saveSummary(summary);
    const summaries = await store.listSummaries("researcher-1");
    expect(summaries).toHaveLength(1);
    expect(summaries[0]?.id).toBe("sum-1");

    expect(getStoreMock).toHaveBeenCalledWith({
      name: "executive-persona-lab",
      consistency: "strong",
    });
    expect(getDeployStoreMock).not.toHaveBeenCalled();
  });
});
