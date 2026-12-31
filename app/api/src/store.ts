import { getDeployStore, getStore } from "@netlify/blobs";
import type { ExecutivePersona, InsightsSummary, InterviewSession } from "./schemas.js";
import { SEEDED_PERSONAS } from "./seed-personas.js";

export interface WorkspaceStore {
  listPersonas(): Promise<ExecutivePersona[]>;
  getPersona(id: string): Promise<ExecutivePersona | null>;
  savePersona(persona: ExecutivePersona): Promise<void>;
  createSession(session: InterviewSession): Promise<void>;
  getSession(id: string): Promise<InterviewSession | null>;
  saveSession(session: InterviewSession): Promise<void>;
  listSummaries(userId: string): Promise<InsightsSummary[]>;
  saveSummary(summary: InsightsSummary): Promise<void>;
}

export class MemoryWorkspaceStore implements WorkspaceStore {
  private readonly personas = new Map<string, ExecutivePersona>();
  private readonly sessions = new Map<string, InterviewSession>();
  private readonly summaries = new Map<string, InsightsSummary>();

  constructor(seed: ExecutivePersona[] = SEEDED_PERSONAS) {
    for (const p of seed) {
      this.personas.set(p.id, structuredClone(p));
    }
  }

  async listPersonas(): Promise<ExecutivePersona[]> {
    return Array.from(this.personas.values()).map((p) => structuredClone(p));
  }

  async getPersona(id: string): Promise<ExecutivePersona | null> {
    const found = this.personas.get(id);
    return found ? structuredClone(found) : null;
  }

  async savePersona(persona: ExecutivePersona): Promise<void> {
    this.personas.set(persona.id, structuredClone(persona));
  }

  async createSession(session: InterviewSession): Promise<void> {
    this.sessions.set(session.id, structuredClone(session));
  }

  async getSession(id: string): Promise<InterviewSession | null> {
    const found = this.sessions.get(id);
    return found ? structuredClone(found) : null;
  }

  async saveSession(session: InterviewSession): Promise<void> {
    this.sessions.set(session.id, structuredClone(session));
  }

  async listSummaries(userId: string): Promise<InsightsSummary[]> {
    return Array.from(this.summaries.values())
      .filter((s) => s.userId === userId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .map((s) => structuredClone(s));
  }

  async saveSummary(summary: InsightsSummary): Promise<void> {
    this.summaries.set(summary.id, structuredClone(summary));
  }
}

export class NetlifyBlobWorkspaceStore implements WorkspaceStore {
  private readonly storeName: string;
  private readonly useDeployScope: boolean;

  constructor(deployContext?: string) {
    this.storeName = "executive-persona-lab";
    this.useDeployScope = deployContext !== "production";
  }

  private blobStore() {
    return this.useDeployScope
      ? getDeployStore({ name: this.storeName, consistency: "strong" })
      : getStore({ name: this.storeName, consistency: "strong" });
  }

  async listPersonas(): Promise<ExecutivePersona[]> {
    const store = this.blobStore();
    const map = new Map<string, ExecutivePersona>();
    for (const p of SEEDED_PERSONAS) {
      map.set(p.id, structuredClone(p));
    }
    const listed = await store.list({ prefix: "personas/" });
    for (const blob of listed.blobs) {
      const item = (await store.get(blob.key, { type: "json" })) as ExecutivePersona | null;
      if (item) map.set(item.id, item);
    }
    return Array.from(map.values());
  }

  async getPersona(id: string): Promise<ExecutivePersona | null> {
    const store = this.blobStore();
    const custom = (await store.get(`personas/${id}`, { type: "json" })) as ExecutivePersona | null;
    if (custom) return custom;
    const seeded = SEEDED_PERSONAS.find((p) => p.id === id);
    return seeded ? structuredClone(seeded) : null;
  }

  async savePersona(persona: ExecutivePersona): Promise<void> {
    await this.blobStore().setJSON(`personas/${persona.id}`, persona);
  }

  async createSession(session: InterviewSession): Promise<void> {
    await this.blobStore().setJSON(`sessions/${session.id}`, session);
  }

  async getSession(id: string): Promise<InterviewSession | null> {
    return (await this.blobStore().get(`sessions/${id}`, { type: "json" })) as InterviewSession | null;
  }

  async saveSession(session: InterviewSession): Promise<void> {
    await this.blobStore().setJSON(`sessions/${session.id}`, session);
  }

  async listSummaries(userId: string): Promise<InsightsSummary[]> {
    const store = this.blobStore();
    const listed = await store.list({ prefix: `summaries/${userId}/` });
    const items: InsightsSummary[] = [];
    for (const blob of listed.blobs) {
      const item = (await store.get(blob.key, { type: "json" })) as InsightsSummary | null;
      if (item) items.push(item);
    }
    return items.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async saveSummary(summary: InsightsSummary): Promise<void> {
    await this.blobStore().setJSON(`summaries/${summary.userId}/${summary.id}`, summary);
  }
}
