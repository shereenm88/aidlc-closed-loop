import crypto from "node:crypto";
import { AiEngine } from "./ai-engine.js";
import { buildPersonaFromPublicProfile } from "./ingest.js";
import {
  CreateInterviewRequestSchema,
  HandoffRequestSchema,
  IngestPersonaRequestSchema,
  RecommendRequestSchema,
  SendMessageRequestSchema,
  SummaryRequestSchema,
  type InterviewMessage,
  type InterviewSession,
} from "./schemas.js";
import { MemoryWorkspaceStore, type WorkspaceStore } from "./store.js";

export interface CallerIdentity {
  userId: string;
  role: "researcher" | "admin";
}

export interface RouterDependencies {
  store?: WorkspaceStore;
  ai?: AiEngine;
  rateLimitPerMinute?: number;
}

const DEFAULT_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "X-Content-Type-Options": "nosniff",
  "Cache-Control": "no-store",
};

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: DEFAULT_HEADERS });
}

function errorResponse(code: string, message: string, status: number): Response {
  return jsonResponse({ error: { code, message } }, status);
}

class SlidingWindowRateLimiter {
  private readonly hits = new Map<string, number[]>();
  constructor(private readonly maxPerMinute: number) {}

  allow(key: string, now = Date.now()): boolean {
    const cutoff = now - 60_000;
    const recent = (this.hits.get(key) ?? []).filter((t) => t > cutoff);
    if (recent.length >= this.maxPerMinute) {
      this.hits.set(key, recent);
      return false;
    }
    recent.push(now);
    this.hits.set(key, recent);
    return true;
  }
}

export function createApiHandler(deps: RouterDependencies = {}) {
  const store = deps.store ?? new MemoryWorkspaceStore();
  const ai = deps.ai ?? new AiEngine();
  const limiter = new SlidingWindowRateLimiter(deps.rateLimitPerMinute ?? 60);

  return async function handleRequest(
    req: Request,
    caller: CallerIdentity = { userId: "local-researcher", role: "researcher" },
  ): Promise<Response> {
    const url = new URL(req.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    const method = req.method.toUpperCase();

    if (method === "GET" && path === "/api/v1/health") {
      return jsonResponse({ status: "ok", service: "executive-persona-lab-api" });
    }

    if (!limiter.allow(caller.userId)) {
      return errorResponse("RATE_LIMITED", "Rate limit exceeded (60 requests per minute).", 429);
    }

    // GET /api/v1/personas
    if (method === "GET" && path === "/api/v1/personas") {
      const personas = await store.listPersonas();
      return jsonResponse({ personas, count: personas.length });
    }

    // GET /api/v1/personas/:id
    const personaMatch = path.match(/^\/api\/v1\/personas\/([a-z0-9-]+)$/);
    if (method === "GET" && personaMatch?.[1]) {
      const persona = await store.getPersona(personaMatch[1]);
      if (!persona) return errorResponse("NOT_FOUND", "Executive persona not found.", 404);
      return jsonResponse({ persona });
    }

    // POST /api/v1/personas/ingest
    if (method === "POST" && path === "/api/v1/personas/ingest") {
      const body = await parseJson(req);
      if (body === null) return errorResponse("INVALID_JSON", "Request body must be valid JSON.", 400);
      const parsed = IngestPersonaRequestSchema.safeParse(body);
      if (!parsed.success) {
        return errorResponse("VALIDATION_ERROR", parsed.error.issues[0]?.message ?? "Invalid payload.", 400);
      }
      const result = await buildPersonaFromPublicProfile(parsed.data);
      if ("errorCode" in result) {
        return errorResponse(result.errorCode, result.errorMessage, result.status);
      }
      await store.savePersona(result.persona);
      return jsonResponse({ persona: result.persona }, 201);
    }

    // POST /api/v1/orchestrator/recommend
    if (method === "POST" && path === "/api/v1/orchestrator/recommend") {
      const body = await parseJson(req);
      if (body === null) return errorResponse("INVALID_JSON", "Request body must be valid JSON.", 400);
      const parsed = RecommendRequestSchema.safeParse(body);
      if (!parsed.success) {
        return errorResponse("VALIDATION_ERROR", parsed.error.issues[0]?.message ?? "Invalid payload.", 400);
      }
      const personas = await store.listPersonas();
      const recommendation = ai.recommendPersonas(parsed.data.goal, personas, parsed.data.maxResults);
      return jsonResponse(recommendation);
    }

    // POST /api/v1/interviews (clean-slate 1:1 session)
    if (method === "POST" && path === "/api/v1/interviews") {
      const body = await parseJson(req);
      if (body === null) return errorResponse("INVALID_JSON", "Request body must be valid JSON.", 400);
      const parsed = CreateInterviewRequestSchema.safeParse(body);
      if (!parsed.success) {
        return errorResponse("VALIDATION_ERROR", parsed.error.issues[0]?.message ?? "Invalid payload.", 400);
      }
      const persona = await store.getPersona(parsed.data.personaId);
      if (!persona) return errorResponse("NOT_FOUND", "Executive persona not found.", 404);

      const now = new Date().toISOString();
      const session: InterviewSession = {
        id: `int-${crypto.randomUUID().slice(0, 8)}`,
        userId: caller.userId,
        personaId: persona.id,
        personaName: persona.name,
        researchGoal: parsed.data.researchGoal,
        status: "active",
        messages: [],
        createdAt: now,
        updatedAt: now,
        isSimulation: true,
      };

      if (parsed.data.starterQuestion) {
        await appendExchange(session, persona, parsed.data.starterQuestion, ai);
      }

      await store.createSession(session);
      return jsonResponse({ session }, 201);
    }

    // GET /api/v1/interviews/:id
    const sessionGetMatch = path.match(/^\/api\/v1\/interviews\/([a-z0-9-]+)$/);
    if (method === "GET" && sessionGetMatch?.[1]) {
      const session = await store.getSession(sessionGetMatch[1]);
      if (!session || session.userId !== caller.userId) {
        return errorResponse("NOT_FOUND", "Interview session not found.", 404);
      }
      return jsonResponse({ session });
    }

    // POST /api/v1/interviews/:id/messages
    const msgMatch = path.match(/^\/api\/v1\/interviews\/([a-z0-9-]+)\/messages$/);
    if (method === "POST" && msgMatch?.[1]) {
      const session = await store.getSession(msgMatch[1]);
      if (!session || session.userId !== caller.userId) {
        return errorResponse("NOT_FOUND", "Interview session not found.", 404);
      }
      if (session.status !== "active") {
        return errorResponse("SESSION_ENDED", "This interview has ended. Start a new clean-slate session.", 409);
      }
      const body = await parseJson(req);
      if (body === null) return errorResponse("INVALID_JSON", "Request body must be valid JSON.", 400);
      const parsed = SendMessageRequestSchema.safeParse(body);
      if (!parsed.success) {
        return errorResponse("VALIDATION_ERROR", parsed.error.issues[0]?.message ?? "Invalid message.", 400);
      }
      const persona = await store.getPersona(session.personaId);
      if (!persona) return errorResponse("NOT_FOUND", "Executive persona not found.", 404);

      const replyMessage = await appendExchange(session, persona, parsed.data.message, ai);
      await store.saveSession(session);
      return jsonResponse({ reply: replyMessage, session });
    }

    // POST /api/v1/interviews/:id/followups
    const followMatch = path.match(/^\/api\/v1\/interviews\/([a-z0-9-]+)\/followups$/);
    if (method === "POST" && followMatch?.[1]) {
      const session = await store.getSession(followMatch[1]);
      if (!session || session.userId !== caller.userId) {
        return errorResponse("NOT_FOUND", "Interview session not found.", 404);
      }
      const persona = await store.getPersona(session.personaId);
      if (!persona) return errorResponse("NOT_FOUND", "Executive persona not found.", 404);
      const suggestions = ai.suggestFollowups(persona, session);
      return jsonResponse({ sessionId: session.id, suggestions });
    }

    // POST /api/v1/interviews/:id/handoff
    const handoffMatch = path.match(/^\/api\/v1\/interviews\/([a-z0-9-]+)\/handoff$/);
    if (method === "POST" && handoffMatch?.[1]) {
      const session = await store.getSession(handoffMatch[1]);
      if (!session || session.userId !== caller.userId) {
        return errorResponse("NOT_FOUND", "Interview session not found.", 404);
      }
      const body = await parseJson(req);
      if (body === null) return errorResponse("INVALID_JSON", "Request body must be valid JSON.", 400);
      const parsed = HandoffRequestSchema.safeParse(body);
      if (!parsed.success) {
        return errorResponse("VALIDATION_ERROR", parsed.error.issues[0]?.message ?? "Invalid handoff payload.", 400);
      }
      const targetPersona = await store.getPersona(parsed.data.targetPersonaId);
      if (!targetPersona) return errorResponse("NOT_FOUND", "Target executive persona not found.", 404);

      const now = new Date().toISOString();
      const newSession: InterviewSession = {
        id: `int-${crypto.randomUUID().slice(0, 8)}`,
        userId: caller.userId,
        personaId: targetPersona.id,
        personaName: targetPersona.name,
        researchGoal: session.researchGoal,
        status: "active",
        messages: [],
        handedOffFromSessionId: session.id,
        createdAt: now,
        updatedAt: now,
        isSimulation: true,
      };
      await store.createSession(newSession);
      return jsonResponse({ session: newSession }, 201);
    }

    // POST /api/v1/interviews/:id/summary
    const summaryMatch = path.match(/^\/api\/v1\/interviews\/([a-z0-9-]+)\/summary$/);
    if (method === "POST" && summaryMatch?.[1]) {
      const session = await store.getSession(summaryMatch[1]);
      if (!session || session.userId !== caller.userId) {
        return errorResponse("NOT_FOUND", "Interview session not found.", 404);
      }
      const body = await parseJson(req);
      if (body === null) return errorResponse("INVALID_JSON", "Request body must be valid JSON.", 400);
      const parsed = SummaryRequestSchema.safeParse(body);
      if (!parsed.success || !parsed.data.confirmed) {
        return errorResponse(
          "CONFIRMATION_REQUIRED",
          "Ending an interview and saving an Insights Summary requires explicit confirmation (confirmed: true).",
          400,
        );
      }
      if (session.messages.length === 0) {
        return errorResponse("EMPTY_SESSION", "Ask at least one question before generating an Insights Summary.", 400);
      }
      const persona = await store.getPersona(session.personaId);
      if (!persona) return errorResponse("NOT_FOUND", "Executive persona not found.", 404);

      session.status = "ended";
      session.updatedAt = new Date().toISOString();
      await store.saveSession(session);

      const summary = ai.compileInsightsSummary(persona, session);
      await store.saveSummary(summary);
      return jsonResponse({ summary }, 201);
    }

    // GET /api/v1/summaries
    if (method === "GET" && path === "/api/v1/summaries") {
      const summaries = await store.listSummaries(caller.userId);
      return jsonResponse({ summaries, count: summaries.length });
    }

    return errorResponse("NOT_FOUND", `Route not found: ${method} ${path}`, 404);
  };
}

async function appendExchange(
  session: InterviewSession,
  persona: Awaited<ReturnType<WorkspaceStore["getPersona"]>> & object,
  userMessage: string,
  ai: AiEngine,
): Promise<InterviewMessage> {
  const now = new Date().toISOString();
  session.messages.push({
    id: `msg-${crypto.randomUUID().slice(0, 8)}`,
    role: "interviewer",
    content: userMessage,
    createdAt: now,
  });

  const reply = await ai.generatePersonaReply(persona, session, userMessage);
  const personaMsg: InterviewMessage = {
    id: `msg-${crypto.randomUUID().slice(0, 8)}`,
    role: "persona",
    content: reply.content,
    createdAt: new Date().toISOString(),
    groundingLabel: reply.groundingLabel,
    auditNote: reply.auditNote,
    citations: reply.citations,
    isSimulation: true,
    simulationNotice: reply.simulationNotice,
  };
  session.messages.push(personaMsg);
  session.updatedAt = personaMsg.createdAt;
  return personaMsg;
}

async function parseJson(req: Request): Promise<unknown | null> {
  try {
    return await req.json();
  } catch {
    return null;
  }
}
