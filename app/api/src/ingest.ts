import type { ExecutivePersona, IngestPersonaRequest, RawPublicPostInput, SourcePlatform, SourcePost } from "./schemas.js";
import { SIMULATION_NOTICE } from "./seed-personas.js";

export interface ParsedProfileTarget {
  platform: SourcePlatform;
  handle: string;
  profileUrl: string;
}

export function parsePublicProfileTarget(raw: string, explicitPlatform?: SourcePlatform): ParsedProfileTarget | null {
  const trimmed = raw.trim();
  if (/linkedin\.com\/in\/([a-zA-Z0-9-_%]+)/i.test(trimmed)) {
    const match = trimmed.match(/linkedin\.com\/in\/([a-zA-Z0-9-_%]+)/i);
    const handle = match?.[1]?.replace(/\/+$/, "");
    if (!handle) return null;
    return { platform: "linkedin", handle, profileUrl: `https://www.linkedin.com/in/${handle}/` };
  }
  if (/(x\.com|twitter\.com)\/([a-zA-Z0-9_]{1,15})/i.test(trimmed)) {
    const match = trimmed.match(/(?:x\.com|twitter\.com)\/([a-zA-Z0-9_]{1,15})/i);
    const handle = match?.[1];
    if (!handle || ["home", "login", "i", "settings", "messages"].includes(handle.toLowerCase())) {
      return null;
    }
    return { platform: "x", handle, profileUrl: `https://x.com/${handle}` };
  }
  if (/^@?[a-zA-Z0-9_-]{2,40}$/.test(trimmed)) {
    const handle = trimmed.replace(/^@/, "");
    const platform: SourcePlatform = explicitPlatform ?? "x";
    const profileUrl =
      platform === "linkedin"
        ? `https://www.linkedin.com/in/${handle}/`
        : `https://x.com/${handle}`;
    return { platform, handle, profileUrl };
  }
  return null;
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

function titleFromHandle(handle: string): string {
  return handle
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

interface ApifyItem {
  url?: string;
  postUrl?: string;
  text?: string;
  full_text?: string;
  commentary?: string;
  publishedAt?: string;
  createdAt?: string;
  isRetweet?: boolean;
  isRepost?: boolean;
}

export async function fetchPublicPostsViaApify(target: ParsedProfileTarget): Promise<RawPublicPostInput[] | null> {
  const token = process.env.APIFY_TOKEN;
  if (!token) return null;

  const actorId =
    target.platform === "linkedin"
      ? (process.env.APIFY_LINKEDIN_ACTOR_ID ?? "apimaestro~linkedin-profile-posts")
      : (process.env.APIFY_X_ACTOR_ID ?? "apidojo~tweet-scraper");

  const inputPayload =
    target.platform === "linkedin"
      ? { username: target.handle, profileUrl: target.profileUrl, limit: 20 }
      : { twitterHandles: [target.handle], maxItems: 20 };

  const res = await fetch(
    `https://api.apify.com/v2/acts/${encodeURIComponent(actorId)}/run-sync-get-dataset-items?clean=true`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(inputPayload),
    },
  );
  if (!res.ok) return null;

  const items = (await res.json()) as ApifyItem[];
  if (!Array.isArray(items)) return null;

  const normalized: RawPublicPostInput[] = [];
  for (const item of items) {
    const text = (item.text ?? item.full_text ?? item.commentary ?? "").trim();
    const url = item.url ?? item.postUrl ?? target.profileUrl;
    if (text.length < 10) continue;
    normalized.push({
      url,
      text: text.slice(0, 2000),
      publishedAt: item.publishedAt ?? item.createdAt,
      postType: item.isRetweet || item.isRepost ? "plain_repost" : "original",
    });
  }
  return normalized.length > 0 ? normalized : null;
}

export async function fetchPublicPostsViaAdapter(target: ParsedProfileTarget): Promise<RawPublicPostInput[] | null> {
  const apifyPosts = await fetchPublicPostsViaApify(target);
  if (apifyPosts && apifyPosts.length > 0) return apifyPosts;

  const endpoint = process.env.PERSONA_INGEST_ENDPOINT;
  if (!endpoint) return null;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.PERSONA_INGEST_API_KEY
        ? { Authorization: `Bearer ${process.env.PERSONA_INGEST_API_KEY}` }
        : {}),
    },
    body: JSON.stringify({ platform: target.platform, handle: target.handle, profileUrl: target.profileUrl }),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { posts?: RawPublicPostInput[] };
  return Array.isArray(data.posts) ? data.posts : null;
}

export async function buildPersonaFromPublicProfile(
  req: IngestPersonaRequest,
): Promise<{ persona: ExecutivePersona } | { errorCode: string; errorMessage: string; status: number }> {
  if (!req.confirmed) {
    return {
      errorCode: "CONFIRMATION_REQUIRED",
      errorMessage: "Creating a new executive persona requires explicit user confirmation (confirmed: true).",
      status: 400,
    };
  }

  const target = parsePublicProfileTarget(req.profileUrlOrHandle, req.platform);
  if (!target) {
    return {
      errorCode: "INVALID_PUBLIC_PROFILE",
      errorMessage:
        "Provide a valid public LinkedIn profile URL (linkedin.com/in/...) or X profile URL/handle. Private or login-gated links are not supported.",
      status: 400,
    };
  }

  const adapterPosts = req.publicPosts && req.publicPosts.length > 0
    ? req.publicPosts
    : await fetchPublicPostsViaAdapter(target);

  if (!adapterPosts || adapterPosts.length === 0) {
    return {
      errorCode: "NO_PUBLIC_POSTS",
      errorMessage:
        "No accessible public posts were returned for this profile. Configure PERSONA_INGEST_ENDPOINT or paste at least one public post with its URL—no personal social login is ever required.",
      status: 422,
    };
  }

  const name = req.displayName ?? titleFromHandle(target.handle);
  const id = slugify(name || target.handle);
  const sourcePosts: SourcePost[] = adapterPosts.map((post, idx) => ({
    id: `${id}-p${idx + 1}`,
    platform: target.platform,
    url: post.url,
    publishedAt: post.publishedAt ?? new Date().toISOString().slice(0, 10),
    postType: post.postType,
    weight: post.postType === "plain_repost" ? "secondary" : "primary",
    excerpt: post.text.trim(),
    topics: extractTopics(post.text),
  }));

  const primaryPosts = sourcePosts.filter((p) => p.weight === "primary");
  const anchorPosts = primaryPosts.length > 0 ? primaryPosts : sourcePosts;

  const persona: ExecutivePersona = {
    id,
    name,
    role: req.role ?? "Public Executive",
    organization: req.organization ?? "Independent",
    positioningSummary: `Simulated executive persona for ${name} grounded in ${sourcePosts.length} public ${target.platform === "linkedin" ? "LinkedIn" : "X"} post(s).`,
    communicationStyle:
      "Direct, first-person executive voice grounded strictly in collected public commentary without fabricated internal metrics.",
    coreBeliefs: anchorPosts.slice(0, 3).map((post, idx) => ({
      id: `${id}-b${idx + 1}`,
      statement: post.excerpt.slice(0, 220),
      sourcePostIds: [post.id],
    })),
    bestTopics: Array.from(new Set(anchorPosts.flatMap((p) => p.topics))).slice(0, 5),
    likelyObjections: [
      "What concrete evidence proves this works in real-world operations?",
      "What are the measurable trade-offs and risks before committing?",
    ],
    blindSpots: [
      "Topics not covered in the collected public posts (flagged as Speculative during interviews).",
    ],
    sourcePosts,
    profileUrl: target.profileUrl,
    isSimulation: true,
    simulationNotice: SIMULATION_NOTICE,
    createdAt: new Date().toISOString(),
  };

  return { persona };
}

function extractTopics(text: string): string[] {
  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !["that", "this", "with", "from", "have", "will", "about", "their", "there"].includes(w));
  const unique = Array.from(new Set(words)).slice(0, 4);
  return unique.length > 0 ? unique : ["leadership"];
}
