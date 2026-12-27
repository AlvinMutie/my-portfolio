export type ProjectStatus = "Live" | "Open Source" | "Building" | "Coming Soon";
export type ProjectCategory = "All" | "Full Stack" | "AI & Tools" | "UI & Motion" | "Systems";

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  outcome: string;
  tagline: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  role: string;
  timeline: string;
  status: ProjectStatus;
  featured: boolean;
  locked?: boolean;
  tags: string[];
  accentBg: string;
  accentText: string;
  previewType: "canvas" | "agent" | "telemetry" | "motion" | "commerce" | "notes";
  githubUrl: string;
  liveUrl?: string;
  challenge: string;
  solution: string;
  architecture: string[];
  highlights: string[];
  metrics: { label: string; value: string }[];
  codeSnippet?: { filename: string; code: string };
}

export interface GardenEntry {
  date: string;
  title: string;
  type: "Note" | "Experiment" | "Snippet" | "Essay";
  summary: string;
  tag: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
  type: "work" | "freelance" | "education";
}

export const SITE = {
  name: "Alvin Mutie",
  firstName: "Alvin",
  lastName: "Mutie",
  role: "Full Stack Software Engineer",
  location: "Nairobi, Kenya",
  timezone: "Africa/Nairobi",
  email: "alvinmutie.dev@gmail.com",
  github: "https://github.com/AlvinMutie",
  githubUsername: "AlvinMutie",
  linkedin: "https://linkedin.com/in/alvinmutie",
  availability: "Available for Q1 2027",
  responseTime: "< 24h",
  // Optional Formspree / Web3Forms endpoint for direct submissions on GitHub Pages
  formEndpoint: "",
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "nexus-flow",
    number: "01",
    title: "Nexus Flow",
    outcome: "Helping teams sketch systems together at 60fps",
    tagline: "Real-time CRDT collaborative canvas & diagram engine",
    description:
      "A multiplayer spatial workspace built for engineering teams to sketch architectures, sync state conflict-free over WebSockets, and export crisp SVG diagrams offline or online.",
    category: "Full Stack",
    year: "2026",
    role: "Lead Full Stack Engineer",
    timeline: "14 weeks",
    status: "Live",
    featured: true,
    tags: ["Next.js", "TypeScript", "Yjs CRDT", "WebSockets", "Canvas API"],
    accentBg: "bg-[#E8F0FE] dark:bg-[#1A2438]",
    accentText: "text-[#1D4ED8] dark:text-[#93C5FD]",
    previewType: "canvas",
    githubUrl: "https://github.com/AlvinMutie",
    liveUrl: "https://github.com/AlvinMutie",
    challenge:
      "Browser diagram tools slow down once boards pass a few hundred nodes, and concurrent edits routinely break state during patchy network sessions.",
    solution:
      "Built a viewport-culled 2D canvas renderer backed by Yjs CRDT documents, optimistic local mutations, and delta-compressed binary sync frames.",
    architecture: [
      "Client viewport culling with spatial quad-tree hit testing",
      "Yjs document store persisted in IndexedDB for instant offline load",
      "Lightweight Node.js WebSocket relay with live presence cursors",
      "Incremental SVG & PNG export pipeline off the main thread",
    ],
    highlights: [
      "Sub-16ms pan/zoom performance with 1,500+ interactive nodes",
      "Zero-conflict offline editing with automatic reconciliation",
      "Live multiplayer cursors, selection rings, and undo/redo",
    ],
    metrics: [
      { label: "Frame Rate", value: "60 fps" },
      { label: "Sync Latency", value: "~38 ms" },
      { label: "Offline Support", value: "100%" },
    ],
    codeSnippet: {
      filename: "sync/useCanvasPresence.ts",
      code: `export function broadcastCursor(awareness: Awareness, pt: Point) {
  awareness.setLocalStateField("cursor", {
    x: Math.round(pt.x),
    y: Math.round(pt.y),
    updatedAt: performance.now(),
  });
}`,
    },
  },
  {
    slug: "aura-copilot",
    number: "02",
    title: "Aura Copilot",
    outcome: "Turning rough tickets into structured engineering plans",
    tagline: "Structured LLM reasoning agent for developer workflows",
    description:
      "An AI workspace that converts ambiguous tickets into scoped implementation plans, typed diff previews, and verification checklists with streaming tool calls.",
    category: "AI & Tools",
    year: "2026",
    role: "Creator & Architect",
    timeline: "10 weeks",
    status: "Open Source",
    featured: true,
    tags: ["TypeScript", "AI SDK", "React 19", "PostgreSQL", "pgvector"],
    accentBg: "bg-[#F3EEE4] dark:bg-[#241E18]",
    accentText: "text-[#8B4513] dark:text-[#FDBA74]",
    previewType: "agent",
    githubUrl: "https://github.com/AlvinMutie",
    liveUrl: "https://github.com/AlvinMutie",
    challenge:
      "Raw chat UIs return walls of prose that engineers struggle to verify or translate into scoped changes inside real codebases.",
    solution:
      "Engineered a multi-step agent loop with strict Zod tool schemas, hybrid repo search, and a live split-pane UI rendering each step as interactive cards.",
    architecture: [
      "Streaming SSE transport with resumable tool-call state machines",
      "Hybrid keyword + pgvector semantic search over code chunks",
      "Strict Zod schema validation for every structured output",
      "Token budget tracker with automatic context compaction",
    ],
    highlights: [
      "Live tool-execution timeline with expandable arguments & diffs",
      "One-click export to GitHub Issues or Markdown specs",
      "Model routing for quick triage vs deep architecture reviews",
    ],
    metrics: [
      { label: "Plan Accuracy", value: "94%" },
      { label: "Avg Triage", value: "4.2 s" },
      { label: "Tools Wired", value: "12" },
    ],
    codeSnippet: {
      filename: "agent/planSchema.ts",
      code: `export const TaskPlanSchema = z.object({
  summary: z.string(),
  filesToTouch: z.array(z.string()),
  steps: z.array(z.object({
    title: z.string(),
    risk: z.enum(["low", "medium", "high"]),
  })),
});`,
    },
  },
  {
    slug: "hyperion-core",
    number: "03",
    title: "Hyperion Core",
    outcome: "Making production latency spikes visible in real time",
    tagline: "High-throughput telemetry dashboard & alert pipeline",
    description:
      "Real-time observability UI for ingesting service metrics, tailing structured logs, and catching p95/p99 latency anomalies before users notice.",
    category: "Systems",
    year: "2025",
    role: "Full Stack Engineer",
    timeline: "12 weeks",
    status: "Live",
    featured: true,
    tags: ["Go", "Next.js", "ClickHouse", "WebSockets", "Tailwind"],
    accentBg: "bg-[#E6F4EE] dark:bg-[#14261F]",
    accentText: "text-[#0F766E] dark:text-[#6EE7B7]",
    previewType: "telemetry",
    githubUrl: "https://github.com/AlvinMutie",
    challenge:
      "Lean teams needed fast percentile visibility without enterprise SaaS pricing or sluggish multi-minute dashboard refreshes.",
    solution:
      "Built a Go ingestion worker batch-writing events into ClickHouse, paired with a ring-buffered React dashboard updating smoothly at frame cadence.",
    architecture: [
      "Go HTTP/gRPC collector with bounded in-memory ring buffers",
      "Time-partitioned ClickHouse schema with materialized rollups",
      "Rolling z-score alert evaluator with webhook dispatch",
      "Virtualized log viewer filtering 50k lines client-side",
    ],
    highlights: [
      "Real-time p50/p95/p99 breakdown per API route",
      "Zero-jank chart updates throttled to animation frames",
      "Instant correlation between spikes and deploy markers",
    ],
    metrics: [
      { label: "Throughput", value: "18k/s" },
      { label: "Query p95", value: "120 ms" },
      { label: "Uptime", value: "99.95%" },
    ],
    codeSnippet: {
      filename: "collector/batch.go",
      code: `func (b *Batcher) Flush(ctx context.Context) error {
  if len(b.events) == 0 {
    return nil
  }
  err := b.store.InsertBatch(ctx, b.events)
  b.events = b.events[:0]
  return err
}`,
    },
  },
  {
    slug: "verve-ui",
    number: "04",
    title: "Verve UI",
    outcome: "Tactile, accessible motion primitives for React 19",
    tagline: "Accessible motion & spring component toolkit",
    description:
      "A curated collection of React 19 UI primitives built with unified Framer Motion springs, keyboard-first navigation, and Tailwind v4 design tokens.",
    category: "UI & Motion",
    year: "2025",
    role: "Design Engineer",
    timeline: "8 weeks",
    status: "Open Source",
    featured: false,
    tags: ["React 19", "Framer Motion", "Tailwind v4", "ARIA", "TypeScript"],
    accentBg: "bg-[#EEEAF8] dark:bg-[#1F1A2E]",
    accentText: "text-[#4338CA] dark:text-[#A5B4FC]",
    previewType: "motion",
    githubUrl: "https://github.com/AlvinMutie",
    liveUrl: "https://github.com/AlvinMutie",
    challenge:
      "Most motion libraries ship heavy wrappers or overlook reduced-motion preferences, focus rings, and screen-reader semantics.",
    solution:
      "Authored lightweight copy-paste primitives built on compositor-only transforms, consistent spring constants, and complete keyboard support.",
    architecture: [
      "Zero-runtime CSS token layer compatible with Tailwind v4",
      "Shared spring presets across interactive controls",
      "Automatic prefers-reduced-motion degradation",
      "Tree-shakeable TypeScript ESM exports",
    ],
    highlights: [
      "24+ primitives including morphing tabs & spotlight cards",
      "Full light and dark theme parity out of the box",
      "Tiny per-component footprint",
    ],
    metrics: [
      { label: "Components", value: "24+" },
      { label: "A11y Score", value: "100" },
      { label: "Core Size", value: "3.1 kb" },
    ],
  },
  {
    slug: "kora-storefront",
    number: "05",
    title: "Kora Storefront",
    outcome: "Mobile-first commerce with instant M-Pesa & card checkout",
    tagline: "Headless commerce experience built for speed & conversion",
    description:
      "A fast storefront featuring instant facet filtering, optimistic cart state, dual M-Pesa & Stripe checkout flows, and a streamlined merchant admin view.",
    category: "Full Stack",
    year: "2025",
    role: "Full Stack Engineer",
    timeline: "9 weeks",
    status: "Building",
    featured: false,
    tags: ["Next.js", "Prisma", "PostgreSQL", "Stripe", "M-Pesa"],
    accentBg: "bg-[#FBF1E3] dark:bg-[#292014]",
    accentText: "text-[#B45309] dark:text-[#FCD34D]",
    previewType: "commerce",
    githubUrl: "https://github.com/AlvinMutie",
    challenge:
      "Mobile shoppers experienced sluggish reloads while filtering collections and dropped off during multi-step checkout.",
    solution:
      "Combined static catalogs with instant client filtering, optimistic carts, and a single-page checkout tuned for local payments.",
    architecture: [
      "Pre-rendered product catalogs paired with instant filtering",
      "Idempotent webhook handlers for Stripe and M-Pesa callbacks",
      "Transactional stock reservation via Prisma & PostgreSQL",
      "Automated order confirmation emails & receipts",
    ],
    highlights: [
      "Sub-second LCP on simulated 4G mobile networks",
      "Unified card + M-Pesa STK checkout flow",
      "Real-time low-stock alerts in merchant view",
    ],
    metrics: [
      { label: "LCP", value: "0.9 s" },
      { label: "Checkout Lift", value: "+27%" },
      { label: "Lighthouse", value: "98" },
    ],
  },
  {
    slug: "pulse-notes",
    number: "06",
    title: "Pulse Notes",
    outcome: "Local-first Markdown notebook with zero lock-in",
    tagline: "Private engineering notes with instant fuzzy search",
    description:
      "A distraction-free notebook supporting bi-directional wiki links, command-palette search, syntax highlighting, and plain Markdown export.",
    category: "UI & Motion",
    year: "2026",
    role: "Solo Developer",
    timeline: "In progress",
    status: "Coming Soon",
    featured: false,
    locked: true,
    tags: ["TypeScript", "Next.js", "IndexedDB", "Fuse.js"],
    accentBg: "bg-[#E9EFF4] dark:bg-[#192026]",
    accentText: "text-[#334155] dark:text-[#CBD5E1]",
    previewType: "notes",
    githubUrl: "https://github.com/AlvinMutie",
    challenge:
      "Cloud note tools feel heavy on cold start and lock engineering notes inside proprietary formats.",
    solution:
      "Building a local-first workspace backed by IndexedDB with instant fuzzy heading indexing and one-click folder export.",
    architecture: [
      "Plain-text Markdown AST parser with live wiki-link graph",
      "Client-side fuzzy index updated per keystroke",
      "Keyboard-first capture and navigation",
    ],
    highlights: [
      "Instant start with zero login wall",
      "Full keyboard shortcuts",
      "Clean light & dark reading modes",
    ],
    metrics: [
      { label: "Search", value: "< 5 ms" },
      { label: "Lock-in", value: "None" },
      { label: "Offline", value: "100%" },
    ],
  },
];

export const CAPABILITY_CLOUDS = [
  {
    title: "Product & Web Engineering",
    description:
      "End-to-end applications built for clarity, fast load times, and long-term maintainability.",
    tags: [
      { label: "TypeScript", highlight: true },
      { label: "Next.js", highlight: true },
      { label: "React 19" },
      { label: "Node.js" },
      { label: "PostgreSQL", highlight: true },
      { label: "REST & WS" },
      { label: "Performance" },
    ],
  },
  {
    title: "Design Engineering & Motion",
    description:
      "Tactile, human-centered interfaces with crisp typography, springs, and accessible interactions.",
    tags: [
      { label: "Design Systems", highlight: true },
      { label: "Tailwind v4" },
      { label: "Framer Motion", highlight: true },
      { label: "Canvas API" },
      { label: "A11y" },
      { label: "Micro-interactions" },
    ],
  },
  {
    title: "AI Systems & Tooling",
    description:
      "Practical LLM workflows, structured tool calling, and retrieval pipelines that stay auditable.",
    tags: [
      { label: "AI Agents", highlight: true },
      { label: "Zod Schemas" },
      { label: "pgvector", highlight: true },
      { label: "Streaming UI" },
      { label: "Go Workers" },
      { label: "CLI Tools" },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "2025 — Present",
    role: "Full Stack Software Engineer",
    company: "Independent & Contract",
    location: "Nairobi, KE · Remote",
    type: "freelance",
    summary:
      "Partnering with founders and teams to take web products from early wireframe to resilient production software.",
    highlights: [
      "Delivered end-to-end Next.js, TypeScript, and PostgreSQL web apps",
      "Built reusable component libraries speeding up feature iteration",
      "Wired payments, analytics, and automated GitHub Actions deploys",
    ],
  },
  {
    period: "2024 — 2025",
    role: "Frontend / Design Engineer",
    company: "Product Collaborations",
    location: "Remote",
    type: "work",
    summary:
      "Focused on high-craft UI engineering, interactive canvases, and Web Vitals optimization across SaaS tools.",
    highlights: [
      "Eliminated layout thrashing and trimmed initial JS bundles",
      "Designed keyboard-first command palettes and filterable views",
      "Translated design intent into smooth reduced-motion-safe springs",
    ],
  },
  {
    period: "2022 — 2026",
    role: "BSc Software Engineering / CS",
    company: "University Studies",
    location: "Kenya",
    type: "education",
    summary:
      "Deepened fundamentals in data structures, algorithms, databases, distributed systems, and HCI.",
    highlights: [
      "Built collaborative web tools and real-time telemetry capstones",
      "Active in peer code reviews and open-source experimentation",
    ],
  },
];

export const GARDEN_ENTRIES: GardenEntry[] = [
  {
    date: "Dec 2026",
    title: "Why warm paper backgrounds feel easier to read than pure white",
    type: "Note",
    summary:
      "Dropping pure #FFFFFF to #FDFCF8 with deep espresso ink softens harsh contrast while keeping hairline borders razor sharp.",
    tag: "Typography",
  },
  {
    date: "Nov 2026",
    title: "Spring physics that actually feel calm",
    type: "Experiment",
    summary:
      "Testing low-bounce critically damped springs (stiffness ~380, damping ~34) for drawers, tabs, and command palettes.",
    tag: "Motion",
  },
  {
    date: "Oct 2026",
    title: "Static-exporting Next.js portfolios to GitHub Pages cleanly",
    type: "Snippet",
    summary:
      "Handling basePath prefixes, unoptimized images, and pre-rendered dynamic [slug] routes with zero server runtime.",
    tag: "Next.js",
  },
  {
    date: "Sep 2026",
    title: "Designing local-first sync with IndexedDB + CRDTs",
    type: "Essay",
    summary:
      "Notes from building Nexus Flow: keeping reads instant from local storage while merging remote WebSocket deltas safely.",
    tag: "Systems",
  },
  {
    date: "Aug 2026",
    title: "Tiny Web Audio clicks that don't annoy users",
    type: "Experiment",
    summary:
      "Synthesizing 18ms sine/triangle UI micro-ticks with zero audio files, always muted by default with an explicit toggle.",
    tag: "UX",
  },
];

export const NOW_ITEMS = [
  {
    label: "Building",
    detail: "Re-crafting my personal site as a warm editorial showcase and refining Nexus Flow's export pipeline.",
  },
  {
    label: "Learning",
    detail: "Deeper Go concurrency patterns, ClickHouse rollups, and local-first CRDT architectures.",
  },
  {
    label: "Designing",
    detail: "Pairing serif editorial headlines with monospace directory tables for calm contrast.",
  },
  {
    label: "Open To",
    detail: "Full-stack / design engineering roles and select freelance builds starting Q1 2027.",
  },
];

export const USES_GROUPS = [
  {
    title: "Editor & Terminal",
    items: [
      { name: "VS Code / Antigravity", note: "Primary workspace with minimal chrome" },
      { name: "JetBrains Mono", note: "Crisp coding & monospace UI font" },
      { name: "Windows PowerShell + Git", note: "Daily CLI workflow" },
    ],
  },
  {
    title: "Core Stack",
    items: [
      { name: "Next.js 16 & React 19", note: "App Router, static export, Server Components" },
      { name: "TypeScript & Zod", note: "Strict contracts end to end" },
      { name: "Tailwind CSS v4", note: "Semantic CSS tokens + dark mode parity" },
      { name: "Framer Motion", note: "Compositor-friendly springs & layout transitions" },
    ],
  },
  {
    title: "Backend & Shipping",
    items: [
      { name: "Node.js & Go", note: "APIs, WebSockets, and fast workers" },
      { name: "PostgreSQL & Prisma", note: "Reliable relational modeling" },
      { name: "GitHub Pages & Actions", note: "Zero-cost automated static deployments" },
      { name: "Docker", note: "Reproducible local services" },
    ],
  },
];

export const TECH_MARQUEE = [
  "TypeScript",
  "Next.js 16",
  "React 19",
  "Tailwind CSS v4",
  "Framer Motion",
  "Node.js",
  "Go",
  "PostgreSQL",
  "ClickHouse",
  "WebSockets",
  "AI SDK",
  "GitHub Actions",
];
