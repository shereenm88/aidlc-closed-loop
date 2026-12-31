export type GroundingLabel = "Grounded" | "Inferred" | "Speculative";
export type SourcePlatform = "linkedin" | "x";
export type EvidenceWeight = "primary" | "secondary";

export interface SourcePost {
  id: string;
  platform: SourcePlatform;
  url: string;
  publishedAt: string;
  postType: "original" | "commented_reshare" | "plain_repost";
  weight: EvidenceWeight;
  excerpt: string;
  topics: string[];
}

export interface CoreBelief {
  id: string;
  statement: string;
  sourcePostIds: string[];
}

export interface ExecutivePersona {
  id: string;
  name: string;
  role: string;
  organization: string;
  positioningSummary: string;
  communicationStyle: string;
  coreBeliefs: CoreBelief[];
  bestTopics: string[];
  likelyObjections: string[];
  blindSpots: string[];
  sourcePosts: SourcePost[];
  profileUrl?: string;
  isSimulation: true;
  simulationNotice: string;
  createdAt: string;
}

export interface PersonaRecommendation {
  personaId: string;
  name: string;
  role: string;
  organization: string;
  relevanceScore: number;
  rationale: string;
  blindSpots: string[];
  starterQuestions: string[];
  isSimulation: true;
}

export interface RecommendResponse {
  goal: string;
  hasStrongMatch: boolean;
  noMatchMessage?: string;
  recommendations: PersonaRecommendation[];
  simulationNotice: string;
}

export interface Citation {
  sourcePostId: string;
  url: string;
  platform: SourcePlatform;
  weight: EvidenceWeight;
  excerpt: string;
}

export interface InterviewMessage {
  id: string;
  role: "interviewer" | "persona";
  content: string;
  createdAt: string;
  groundingLabel?: GroundingLabel;
  auditNote?: string;
  citations?: Citation[];
  isSimulation?: true;
  simulationNotice?: string;
}

export interface InterviewSession {
  id: string;
  userId: string;
  personaId: string;
  personaName: string;
  researchGoal?: string;
  status: "active" | "ended";
  messages: InterviewMessage[];
  handedOffFromSessionId?: string;
  createdAt: string;
  updatedAt: string;
  isSimulation: true;
}

export interface NotableQuote {
  quote: string;
  sourceUrls: string[];
  groundingLabel: GroundingLabel;
}

export interface InsightsSummary {
  id: string;
  sessionId: string;
  userId: string;
  personaId: string;
  personaName: string;
  researchGoal?: string;
  keyReactions: string[];
  objectionsAndConcerns: string[];
  whatWouldWinThemOver: string[];
  notableQuotes: NotableQuote[];
  groundingCaveats: string[];
  isSimulation: true;
  simulationNotice: string;
  createdAt: string;
}
