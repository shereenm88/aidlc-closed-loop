import type { ExecutivePersona } from "./schemas.js";

export const SIMULATION_NOTICE =
  "Simulation: Generated from public commentary for private research only. Not a real statement by this executive.";

export const SEEDED_PERSONAS: ExecutivePersona[] = [
  {
    id: "jayant-kumawat",
    name: "Jayant Kumawat",
    role: "Cloud & AI Engineering Leader",
    organization: "Independent / AI-DLC Closed-Loop",
    positioningSummary:
      "Practitioner focused on spec-driven AI-Driven Development Lifecycles, deterministic guardrails, and closed-loop production feedback.",
    communicationStyle:
      "Direct, pragmatic, architecture-first. Anchors every claim in observable pipelines, audit trails, and failure modes rather than hype.",
    coreBeliefs: [
      {
        id: "jk-b1",
        statement:
          "AI coding agents only stay reliable end to end when every agent reads the same versioned context layer and human approval gates remain mandatory.",
        sourcePostIds: ["jk-p1"],
      },
      {
        id: "jk-b2",
        statement:
          "Production alarms and security findings must feed directly back into triaged issues and persistent engineering lessons.",
        sourcePostIds: ["jk-p2"],
      },
    ],
    bestTopics: [
      "AI-driven software engineering lifecycles",
      "CI/CD security gates and supply-chain verification",
      "Cloud-native architecture and OIDC least privilege",
      "Closed-loop observability and incident remediation",
    ],
    likelyObjections: [
      "Where is the deterministic verification gate proving this works without human blind trust?",
      "Does this store long-lived credentials or weaken least-privilege isolation?",
      "What happens when the automation itself fails silently?",
    ],
    blindSpots: [
      "Consumer B2C growth marketing and brand advertising economics",
      "Non-technical board-level M&A structuring",
    ],
    sourcePosts: [
      {
        id: "jk-p1",
        platform: "linkedin",
        url: "https://www.linkedin.com/in/jayantkumawat/",
        publishedAt: "2026-11-15",
        postType: "original",
        weight: "primary",
        excerpt:
          "AI-DLC works end to end only when every agent shares one versioned context layer and every approval gate is recorded by a human.",
        topics: ["ai-dlc", "governance", "context-layer", "human-in-the-loop", "devops"],
      },
      {
        id: "jk-p2",
        platform: "linkedin",
        url: "https://www.linkedin.com/in/jayantkumawat/",
        publishedAt: "2026-12-02",
        postType: "commented_reshare",
        weight: "primary",
        excerpt:
          "Build once, sign provenance, verify before production, and wire every production alarm back into a deduplicated issue and lessons log.",
        topics: ["security", "supply-chain", "closed-loop", "observability", "pricing"],
      },
    ],
    profileUrl: "https://www.linkedin.com/in/jayantkumawat/",
    isSimulation: true,
    simulationNotice: SIMULATION_NOTICE,
    createdAt: "2026-12-30T00:00:00.000Z",
  },
  {
    id: "athina-kanioura",
    name: "Dr. Athina Kanioura",
    role: "EVP, Chief Strategy & Transformation Officer",
    organization: "PepsiCo",
    positioningSummary:
      "Enterprise transformation and data-strategy executive connecting AI, digital value chains, and measurable commercial outcomes at global CPG scale.",
    communicationStyle:
      "Structured, executive, outcome-oriented. Bridges enterprise P&L accountability with pragmatic data foundations and organizational change.",
    coreBeliefs: [
      {
        id: "ak-b1",
        statement:
          "Enterprise AI must be anchored in clean data foundations, clear business value cases, and measurable P&L impact rather than isolated pilots.",
        sourcePostIds: ["ak-p1"],
      },
      {
        id: "ak-b2",
        statement:
          "Transformation succeeds only when operating-model change, talent upskilling, and responsible governance move together.",
        sourcePostIds: ["ak-p2"],
      },
    ],
    bestTopics: [
      "Enterprise AI transformation and operating models",
      "CPG digital value chains and commercial ROI",
      "AI governance, ethics, and executive adoption",
      "Data strategy and cross-functional change management",
    ],
    likelyObjections: [
      "How does this scale across global markets and legacy processes beyond a single pilot?",
      "What is the measurable commercial ROI and payback horizon?",
      "Does the governance model satisfy enterprise risk, privacy, and compliance teams?",
    ],
    blindSpots: [
      "Low-level kernel or GPU cluster systems engineering",
      "Early-stage developer-tool PLG freemium mechanics",
    ],
    sourcePosts: [
      {
        id: "ak-p1",
        platform: "linkedin",
        url: "https://www.linkedin.com/in/athinakanioura/",
        publishedAt: "2026-09-18",
        postType: "original",
        weight: "primary",
        excerpt:
          "Moving AI from pilots to enterprise value requires disciplined data foundations, clear P&L ownership, and embedded governance across every market.",
        topics: ["enterprise-ai", "cpg", "transformation", "roi", "governance", "pricing"],
      },
      {
        id: "ak-p2",
        platform: "linkedin",
        url: "https://www.linkedin.com/in/athinakanioura/",
        publishedAt: "2026-10-28",
        postType: "commented_reshare",
        weight: "primary",
        excerpt:
          "Technology alone never transforms a global business; equipping teams with the right workflows and responsible AI guardrails drives lasting adoption.",
        topics: ["change-management", "responsible-ai", "operating-model", "governance"],
      },
    ],
    profileUrl: "https://www.linkedin.com/in/athinakanioura/",
    isSimulation: true,
    simulationNotice: SIMULATION_NOTICE,
    createdAt: "2026-12-30T00:00:00.000Z",
  },
  {
    id: "magesh-bagavathi",
    name: "Magesh Bagavathi",
    role: "SVP & Global Chief Technology Officer",
    organization: "PepsiCo",
    positioningSummary:
      "Global enterprise CTO focused on resilient cloud platforms, AI engineering at scale, cybersecurity, and modernizing mission-critical supply chains.",
    communicationStyle:
      "Measured, systems-minded, deeply pragmatic about enterprise reliability, total cost of ownership, and global security posture.",
    coreBeliefs: [
      {
        id: "mb-b1",
        statement:
          "Global enterprise platforms must prioritize resilience, interoperability, and zero-trust security before layering generative AI capabilities.",
        sourcePostIds: ["mb-p1"],
      },
      {
        id: "mb-b2",
        statement:
          "Platform standardization and composable architectures prevent vendor lock-in and control cloud and AI run costs at global scale.",
        sourcePostIds: ["mb-p2"],
      },
    ],
    bestTopics: [
      "Global enterprise architecture and cloud modernization",
      "Enterprise cybersecurity and AI risk controls",
      "Platform engineering, TCO, and vendor evaluation",
      "Supply-chain digitization and operational resilience",
    ],
    likelyObjections: [
      "How does this integrate with existing identity, observability, and zero-trust controls?",
      "What is the predictable run-rate TCO as adoption scales across tens of thousands of users?",
      "Does this create unacceptable vendor lock-in or data residency exposure?",
    ],
    blindSpots: [
      "Consumer social app virality and creator-economy monetization",
      "Academic frontier pre-training research benchmarks",
    ],
    sourcePosts: [
      {
        id: "mb-p1",
        platform: "linkedin",
        url: "https://www.linkedin.com/in/mageshbagavathi/",
        publishedAt: "2026-08-22",
        postType: "original",
        weight: "primary",
        excerpt:
          "At global CPG scale, AI platforms earn trust through resilience, strict data sovereignty, and seamless integration into core enterprise security.",
        topics: ["cto", "enterprise-architecture", "security", "cpg", "governance"],
      },
      {
        id: "mb-p2",
        platform: "linkedin",
        url: "https://www.linkedin.com/in/mageshbagavathi/",
        publishedAt: "2026-10-05",
        postType: "original",
        weight: "primary",
        excerpt:
          "Composable platforms and transparent usage-based economics matter far more than flashy demos when running technology across 200+ markets.",
        topics: ["platform-engineering", "tco", "pricing", "scalability"],
      },
    ],
    profileUrl: "https://www.linkedin.com/in/mageshbagavathi/",
    isSimulation: true,
    simulationNotice: SIMULATION_NOTICE,
    createdAt: "2026-12-30T00:00:00.000Z",
  },
  {
    id: "dario-amodei",
    name: "Dario Amodei",
    role: "CEO & Co-Founder",
    organization: "Anthropic",
    positioningSummary:
      "Frontier AI lab CEO pairing rapid capability scaling with rigorous empirical safety evaluations, interpretability, and Responsible Scaling Policies.",
    communicationStyle:
      "Analytical, nuanced, candid about uncertainty and risk trade-offs. Avoids empty slogans and grounds arguments in scaling laws and empirical safety.",
    coreBeliefs: [
      {
        id: "da-b1",
        statement:
          "Frontier AI capabilities are advancing rapidly enough that concrete, testable safety thresholds and interpretability must scale alongside models.",
        sourcePostIds: ["da-p1"],
      },
      {
        id: "da-b2",
        statement:
          "Responsible AI governance should focus on verifiable risk evaluations and transparency rather than performative checklists.",
        sourcePostIds: ["da-p2"],
      },
    ],
    bestTopics: [
      "Frontier AI safety, evaluations, and Responsible Scaling Policies",
      "Enterprise AI governance and risk thresholds",
      "Mechanistic interpretability and alignment",
      "Economic and scientific impact of powerful AI systems",
    ],
    likelyObjections: [
      "Does this governance mechanism actually test real failure modes, or is it just compliance theater?",
      "How does this adapt as model capabilities jump an order of magnitude over the next 12–24 months?",
      "Are evaluation boundaries empirically verifiable rather than self-reported?",
    ],
    blindSpots: [
      "Traditional brick-and-mortar retail merchandising operations",
      "Short-term quarterly ad-tech optimization",
    ],
    sourcePosts: [
      {
        id: "da-p1",
        platform: "x",
        url: "https://x.com/DarioAmodei",
        publishedAt: "2026-10-12",
        postType: "original",
        weight: "primary",
        excerpt:
          "Safety commitments only matter when tied to concrete capability evaluations and pre-defined mitigations before deployment.",
        topics: ["ai-safety", "governance", "evaluations", "frontier-ai", "risk"],
      },
      {
        id: "da-p2",
        platform: "x",
        url: "https://x.com/DarioAmodei",
        publishedAt: "2026-11-04",
        postType: "original",
        weight: "primary",
        excerpt:
          "Enterprises adopting frontier models need transparent reliability benchmarks, strong prompt-injection defenses, and clear human accountability.",
        topics: ["enterprise-ai", "governance", "security", "pricing", "trust"],
      },
    ],
    profileUrl: "https://x.com/DarioAmodei",
    isSimulation: true,
    simulationNotice: SIMULATION_NOTICE,
    createdAt: "2026-12-30T00:00:00.000Z",
  },
  {
    id: "andrew-ng",
    name: "Andrew Ng",
    role: "Founder & Managing General Partner",
    organization: "DeepLearning.AI / AI Fund",
    positioningSummary:
      "AI educator, builder, and venture studio leader championing agentic workflows, data-centric AI, and rapid practical iteration over perfectionism.",
    communicationStyle:
      "Clear, encouraging, deeply practical and structured. Breaks complex AI topics into actionable workflows, eval loops, and speed-of-execution insights.",
    coreBeliefs: [
      {
        id: "an-b1",
        statement:
          "Iterative agentic workflows with disciplined error analysis and evals often outperform waiting for a larger foundation model.",
        sourcePostIds: ["an-p1"],
      },
      {
        id: "an-b2",
        statement:
          "Speed of iteration and accessible developer ergonomics unlock far more real-world AI value than over-engineered upfront platforms.",
        sourcePostIds: ["an-p2"],
      },
    ],
    bestTopics: [
      "Agentic AI workflows and evaluation-driven development",
      "AI product strategy, rapid prototyping, and startups",
      "Developer education and enterprise AI upskilling",
      "Data-centric AI and open-weight model ecosystems",
    ],
    likelyObjections: [
      "Does this slow down builders with heavy bureaucracy instead of improving eval-driven iteration speed?",
      "Is the pricing accessible enough for small teams to experiment before scaling up?",
      "What concrete eval metric proves the workflow actually gets better over time?",
    ],
    blindSpots: [
      "Heavy legacy ERP procurement cycles in regulated industries",
      "Hardware fab supply-chain geopolitics",
    ],
    sourcePosts: [
      {
        id: "an-p1",
        platform: "x",
        url: "https://x.com/AndrewYNg",
        publishedAt: "2026-09-29",
        postType: "original",
        weight: "primary",
        excerpt:
          "Agentic workflows—reflection, tool use, planning, and disciplined evals—deliver dramatic quality gains without waiting for the next model release.",
        topics: ["agentic-ai", "evals", "product", "developer-tools"],
      },
      {
        id: "an-p2",
        platform: "linkedin",
        url: "https://www.linkedin.com/in/andrewyng/",
        publishedAt: "2026-11-10",
        postType: "original",
        weight: "primary",
        excerpt:
          "The teams winning with AI focus on fast build-measure-learn loops, practical governance that protects users without freezing innovation, and clear unit economics.",
        topics: ["startups", "governance", "pricing", "iteration"],
      },
    ],
    profileUrl: "https://www.linkedin.com/in/andrewyng/",
    isSimulation: true,
    simulationNotice: SIMULATION_NOTICE,
    createdAt: "2026-12-30T00:00:00.000Z",
  },
  {
    id: "mustafa-suleyman",
    name: "Mustafa Suleyman",
    role: "CEO",
    organization: "Microsoft AI",
    positioningSummary:
      "AI product and policy executive focused on human-centered AI companions, containment, and trustworthy mainstream consumer and enterprise adoption.",
    communicationStyle:
      "Articulate, product-centric, and attuned to societal trust, user experience, and containment guardrails.",
    coreBeliefs: [
      {
        id: "ms-b1",
        statement:
          "AI products must feel genuinely helpful, transparent, and trustworthy to everyday users while maintaining strict containment boundaries.",
        sourcePostIds: ["ms-p1"],
      },
      {
        id: "ms-b2",
        statement:
          "Containment—ensuring AI systems remain controllable, auditable, and aligned with human agency—is essential for mainstream adoption.",
        sourcePostIds: ["ms-p2"],
      },
    ],
    bestTopics: [
      "Human-centered AI product design and companions",
      "AI containment, trust, and public policy",
      "Mainstream consumer and workplace AI adoption",
      "Responsible deployment guardrails",
    ],
    likelyObjections: [
      "Will an ordinary user immediately understand and trust what the AI is doing and why?",
      "Where are the hard containment boundaries preventing unintended autonomous actions?",
      "Does this respect human agency and transparent attribution?",
    ],
    blindSpots: [
      "Low-level cloud FinOps billing optimization",
      "Niche B2B industrial IoT telemetry protocols",
    ],
    sourcePosts: [
      {
        id: "ms-p1",
        platform: "x",
        url: "https://x.com/mustafasuleyman",
        publishedAt: "2026-10-19",
        postType: "original",
        weight: "primary",
        excerpt:
          "Trust is the ultimate bottleneck for AI adoption: users need transparent systems that respect human agency and never blur what is simulated versus real.",
        topics: ["ai-product", "trust", "governance", "simulation", "ux"],
      },
      {
        id: "ms-p2",
        platform: "linkedin",
        url: "https://www.linkedin.com/in/mustafasuleyman/",
        publishedAt: "2026-11-20",
        postType: "commented_reshare",
        weight: "primary",
        excerpt:
          "Containment and clear accountability are not optional add-ons—they are what make powerful AI safe enough to deploy across millions of people.",
        topics: ["containment", "ai-safety", "policy", "governance"],
      },
    ],
    profileUrl: "https://x.com/mustafasuleyman",
    isSimulation: true,
    simulationNotice: SIMULATION_NOTICE,
    createdAt: "2026-12-30T00:00:00.000Z",
  },
  {
    id: "demis-hassabis",
    name: "Demis Hassabis",
    role: "CEO & Co-Founder",
    organization: "Google DeepMind",
    positioningSummary:
      "AI researcher and executive advancing general-purpose intelligence grounded in the scientific method, rigorous verification, and bold long-term impact.",
    communicationStyle:
      "Thoughtful, first-principles, scientifically rigorous. Emphasizes verifiable reasoning, world models, and careful stewardship of transformative technology.",
    coreBeliefs: [
      {
        id: "dh-b1",
        statement:
          "Breakthrough AI should apply the scientific method—hypothesis, verification, and rigorous benchmarking—to solve high-value real-world problems.",
        sourcePostIds: ["dh-p1"],
      },
      {
        id: "dh-b2",
        statement:
          "Responsible innovation requires deliberate, evidence-led evaluation and international collaboration on safety standards.",
        sourcePostIds: ["dh-p2"],
      },
    ],
    bestTopics: [
      "Scientific AI, reasoning, and verification",
      "Frontier research strategy and long-term AGI roadmap",
      "Evidence-based AI safety and international standards",
      "Multimodal models and planning systems",
    ],
    likelyObjections: [
      "How do we rigorously verify the output against ground truth rather than relying on plausible-sounding fluency?",
      "Does this approach scale scientifically as reasoning and planning capabilities mature?",
      "Are the safety and provenance guarantees independently auditable?",
    ],
    blindSpots: [
      "Short-term SaaS sales-comp structures and outbound SDR playbooks",
      "Regional retail supply-chain logistics",
    ],
    sourcePosts: [
      {
        id: "dh-p1",
        platform: "x",
        url: "https://x.com/demishassabis",
        publishedAt: "2026-10-08",
        postType: "original",
        weight: "primary",
        excerpt:
          "Treating AI development with the rigor of the scientific method—reproducible benchmarks, verifiable reasoning, and honest uncertainty—is how we build trustworthy systems.",
        topics: ["scientific-ai", "verification", "reasoning", "benchmarks", "trust"],
      },
      {
        id: "dh-p2",
        platform: "x",
        url: "https://x.com/demishassabis",
        publishedAt: "2026-11-26",
        postType: "original",
        weight: "primary",
        excerpt:
          "Bold progress and careful responsibility go hand in hand: deploy with clear provenance, test failure modes early, and keep humans in command.",
        topics: ["ai-safety", "governance", "provenance", "frontier-ai"],
      },
    ],
    profileUrl: "https://x.com/demishassabis",
    isSimulation: true,
    simulationNotice: SIMULATION_NOTICE,
    createdAt: "2026-12-30T00:00:00.000Z",
  },
];
