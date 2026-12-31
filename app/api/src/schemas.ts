import { z } from "zod";

export const EvidenceWeightSchema = z.enum(["primary", "secondary"]);
export type EvidenceWeight = z.infer<typeof EvidenceWeightSchema>;

export const GroundingLabelSchema = z.enum(["Grounded", "Inferred", "Speculative"]);
export type GroundingLabel = z.infer<typeof GroundingLabelSchema>;

export const SourcePlatformSchema = z.enum(["linkedin", "x"]);
export type SourcePlatform = z.infer<typeof SourcePlatformSchema>;

export const SourcePostSchema = z.object({
  id: z.string().min(1),
  platform: SourcePlatformSchema,
  url: z.string().url(),
  publishedAt: z.string().min(4),
  postType: z.enum(["original", "commented_reshare", "plain_repost"]),
  weight: EvidenceWeightSchema,
  excerpt: z.string().min(10).max(1200),
  topics: z.array(z.string().min(1)).min(1),
});
export type SourcePost = z.infer<typeof SourcePostSchema>;

export const CoreBeliefSchema = z.object({
  id: z.string().min(1),
  statement: z.string().min(5),
  sourcePostIds: z.array(z.string().min(1)).min(1),
});
export type CoreBelief = z.infer<typeof CoreBeliefSchema>;

export const ExecutivePersonaSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(2),
  role: z.string().min(2),
  organization: z.string().min(2),
  positioningSummary: z.string().min(10),
  communicationStyle: z.string().min(10),
  coreBeliefs: z.array(CoreBeliefSchema).min(1),
  bestTopics: z.array(z.string().min(2)).min(1),
  likelyObjections: z.array(z.string().min(5)).min(1),
  blindSpots: z.array(z.string().min(5)).min(1),
  sourcePosts: z.array(SourcePostSchema).min(1),
  profileUrl: z.string().url().optional(),
  isSimulation: z.literal(true),
  simulationNotice: z.string().min(10),
  createdAt: z.string().min(4),
});
export type ExecutivePersona = z.infer<typeof ExecutivePersonaSchema>;

export const RecommendRequestSchema = z.object({
  goal: z.string().trim().min(5, "Describe your research goal in at least 5 characters.").max(1000),
  maxResults: z.number().int().min(1).max(7).optional().default(4),
});
export type RecommendRequest = z.infer<typeof RecommendRequestSchema>;

export const PersonaRecommendationSchema = z.object({
  personaId: z.string(),
  name: z.string(),
  role: z.string(),
  organization: z.string(),
  relevanceScore: z.number().min(0).max(100),
  rationale: z.string(),
  blindSpots: z.array(z.string()),
  starterQuestions: z.array(z.string()).min(2),
  isSimulation: z.literal(true),
});
export type PersonaRecommendation = z.infer<typeof PersonaRecommendationSchema>;

export const RecommendResponseSchema = z.object({
  goal: z.string(),
  hasStrongMatch: z.boolean(),
  noMatchMessage: z.string().optional(),
  recommendations: z.array(PersonaRecommendationSchema),
  simulationNotice: z.string(),
});
export type RecommendResponse = z.infer<typeof RecommendResponseSchema>;

export const CreateInterviewRequestSchema = z.object({
  personaId: z.string().min(1),
  researchGoal: z.string().trim().min(3).max(1000).optional(),
  starterQuestion: z.string().trim().min(2).max(1000).optional(),
});
export type CreateInterviewRequest = z.infer<typeof CreateInterviewRequestSchema>;

export const CitationSchema = z.object({
  sourcePostId: z.string(),
  url: z.string().url(),
  platform: SourcePlatformSchema,
  weight: EvidenceWeightSchema,
  excerpt: z.string(),
});
export type Citation = z.infer<typeof CitationSchema>;

export const InterviewMessageSchema = z.object({
  id: z.string(),
  role: z.enum(["interviewer", "persona"]),
  content: z.string(),
  createdAt: z.string(),
  groundingLabel: GroundingLabelSchema.optional(),
  auditNote: z.string().optional(),
  citations: z.array(CitationSchema).optional(),
  isSimulation: z.literal(true).optional(),
  simulationNotice: z.string().optional(),
});
export type InterviewMessage = z.infer<typeof InterviewMessageSchema>;

export const InterviewSessionSchema = z.object({
  id: z.string(),
  userId: z.string(),
  personaId: z.string(),
  personaName: z.string(),
  researchGoal: z.string().optional(),
  status: z.enum(["active", "ended"]),
  messages: z.array(InterviewMessageSchema),
  handedOffFromSessionId: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
  isSimulation: z.literal(true),
});
export type InterviewSession = z.infer<typeof InterviewSessionSchema>;

export const SendMessageRequestSchema = z.object({
  message: z.string().trim().min(1, "Message cannot be empty.").max(2000),
});
export type SendMessageRequest = z.infer<typeof SendMessageRequestSchema>;

export const HandoffRequestSchema = z.object({
  targetPersonaId: z.string().min(1),
  reason: z.string().trim().max(500).optional(),
});
export type HandoffRequest = z.infer<typeof HandoffRequestSchema>;

export const SummaryRequestSchema = z.object({
  confirmed: z.boolean(),
});
export type SummaryRequest = z.infer<typeof SummaryRequestSchema>;

export const NotableQuoteSchema = z.object({
  quote: z.string(),
  sourceUrls: z.array(z.string().url()),
  groundingLabel: GroundingLabelSchema,
});
export type NotableQuote = z.infer<typeof NotableQuoteSchema>;

export const InsightsSummarySchema = z.object({
  id: z.string(),
  sessionId: z.string(),
  userId: z.string(),
  personaId: z.string(),
  personaName: z.string(),
  researchGoal: z.string().optional(),
  keyReactions: z.array(z.string()).min(1),
  objectionsAndConcerns: z.array(z.string()).min(1),
  whatWouldWinThemOver: z.array(z.string()).min(1),
  notableQuotes: z.array(NotableQuoteSchema),
  groundingCaveats: z.array(z.string()).min(1),
  isSimulation: z.literal(true),
  simulationNotice: z.string(),
  createdAt: z.string(),
});
export type InsightsSummary = z.infer<typeof InsightsSummarySchema>;

export const RawPublicPostInputSchema = z.object({
  url: z.string().url(),
  text: z.string().min(10).max(2000),
  publishedAt: z.string().optional(),
  postType: z.enum(["original", "commented_reshare", "plain_repost"]).default("original"),
});
export type RawPublicPostInput = z.infer<typeof RawPublicPostInputSchema>;

export const IngestPersonaRequestSchema = z.object({
  profileUrlOrHandle: z.string().trim().min(2).max(300),
  platform: SourcePlatformSchema.optional(),
  displayName: z.string().trim().min(2).max(120).optional(),
  role: z.string().trim().min(2).max(120).optional(),
  organization: z.string().trim().min(2).max(120).optional(),
  publicPosts: z.array(RawPublicPostInputSchema).max(30).optional(),
  confirmed: z.boolean(),
});
export type IngestPersonaRequest = z.infer<typeof IngestPersonaRequestSchema>;
