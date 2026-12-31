import type {
  ExecutivePersona,
  InsightsSummary,
  InterviewMessage,
  InterviewSession,
  RecommendResponse,
  SourcePlatform,
} from "./types";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    headers: {
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...(init?.headers ?? {}),
    },
  });
  const data = (await res.json().catch(() => ({}))) as { error?: { message?: string } } & T;
  if (!res.ok) {
    throw new Error(data.error?.message ?? `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  listPersonas: () => request<{ personas: ExecutivePersona[]; count: number }>("/api/v1/personas"),
  getPersona: (id: string) => request<{ persona: ExecutivePersona }>(`/api/v1/personas/${id}`),
  recommendPersonas: (goal: string) =>
    request<RecommendResponse>("/api/v1/orchestrator/recommend", {
      method: "POST",
      body: JSON.stringify({ goal }),
    }),
  startInterview: (payload: { personaId: string; researchGoal?: string; starterQuestion?: string }) =>
    request<{ session: InterviewSession }>("/api/v1/interviews", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  getInterview: (id: string) => request<{ session: InterviewSession }>(`/api/v1/interviews/${id}`),
  sendMessage: (id: string, message: string) =>
    request<{ reply: InterviewMessage; session: InterviewSession }>(`/api/v1/interviews/${id}/messages`, {
      method: "POST",
      body: JSON.stringify({ message }),
    }),
  suggestFollowups: (id: string) =>
    request<{ sessionId: string; suggestions: string[] }>(`/api/v1/interviews/${id}/followups`, {
      method: "POST",
    }),
  handoffInterview: (id: string, targetPersonaId: string) =>
    request<{ session: InterviewSession }>(`/api/v1/interviews/${id}/handoff`, {
      method: "POST",
      body: JSON.stringify({ targetPersonaId }),
    }),
  endAndSummarize: (id: string) =>
    request<{ summary: InsightsSummary }>(`/api/v1/interviews/${id}/summary`, {
      method: "POST",
      body: JSON.stringify({ confirmed: true }),
    }),
  listSummaries: () => request<{ summaries: InsightsSummary[]; count: number }>("/api/v1/summaries"),
  ingestPersona: (payload: {
    profileUrlOrHandle: string;
    platform?: SourcePlatform;
    displayName?: string;
    role?: string;
    organization?: string;
    publicPosts?: Array<{ url: string; text: string; postType: "original" | "commented_reshare" | "plain_repost" }>;
    confirmed: true;
  }) =>
    request<{ persona: ExecutivePersona }>("/api/v1/personas/ingest", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
