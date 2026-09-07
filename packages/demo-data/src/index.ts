import { Temporal } from "@js-temporal/polyfill";
import {
  type PlanId,
  type Platform,
  type Interval,
  formats,
  niches,
  platforms,
} from "@nichegen/product-config";
export const DEMO_NOW = "2026-09-06T12:00:00Z";
export const STORAGE_KEY = "nichegen-demo-v1";
export type Role = "owner" | "admin" | "editor" | "viewer";
export type ViewState =
  | "populated"
  | "loading"
  | "empty"
  | "error"
  | "locked"
  | "connection-required"
  | "unavailable";
export interface Workspace {
  id: string;
  name: string;
  niche: string;
  timezone: string;
  language: string;
  country: string;
  goal: string;
  website: string;
  status: string;
  billingId: string;
  brand: Record<string, string>;
}
export interface Member {
  id: string;
  workspaceId: string;
  name: string;
  email: string;
  role: Role;
  status: string;
}
export interface Trend {
  id: string;
  title: string;
  caption: string;
  platform: Platform;
  niche: string;
  format: string;
  creator: string;
  views: number | null;
  likes: number | null;
  comments: number | null;
  previousViews: number | null;
  publishedAt: string;
  observedAt: string;
  previousAt: string;
  media: string | null;
  visibility: "visible" | "hidden" | "removed";
  source: string;
  tags: string;
}
export interface Asset {
  id: string;
  workspaceId: string;
  title: string;
  kind: "image" | "video" | "audio";
  origin: "uploaded" | "licensed" | "generated";
  src: string | null;
  poster: string | null;
  sessionOnly?: boolean;
  mime: string;
  bytes: number;
  width: number;
  height: number;
  duration: number | null;
  license: string;
  tags: string;
  status: string;
}
export interface Scene {
  id: string;
  title: string;
  body: string;
  assetId: string;
  duration: number;
}
export interface Content {
  id: string;
  workspaceId: string;
  title: string;
  caption: string;
  format: string;
  assetIds: string[];
  revision: number;
  status: string;
  scenes: Scene[];
  settings: Record<string, string>;
  inspirationId?: string;
  archived: boolean;
}
export type PostStatus =
  | "draft"
  | "scheduled"
  | "validating"
  | "submitting"
  | "processing"
  | "published"
  | "canceled"
  | "retryable failure"
  | "reconnect required"
  | "uncertain";
export interface Connection {
  id: string;
  workspaceId: string;
  platform: Platform;
  name: string;
  status: string;
  scopes: string;
  expiresAt: string;
  eligible: boolean;
}
export interface Post {
  id: string;
  workspaceId: string;
  contentId: string;
  connectionId: string;
  at: string;
  timezone: string;
  status: PostStatus;
  approvedRevision: number;
  approvedCaption: string;
  approvedAssetIds: string[];
  settings: Record<string, string>;
  externalId: string | null;
  attempts: { at: string; result: string }[];
}
export interface Collection {
  id: string;
  workspaceId: string;
  title: string;
  trendIds: string[];
}
export interface Note {
  workspaceId: string;
  trendId: string;
  text: string;
}
export interface Campaign {
  id: string;
  workspaceId: string;
  title: string;
  status: string;
  start: string;
  end: string;
  timezone: string;
  frequency: number;
  connectionIds: string[];
  formats: string[];
  contentIds: string[];
  budget: number;
  mode: string;
  history: string[];
  prompt?: string;
  model?: string;
}
export interface Influencer {
  id: string;
  workspaceId: string;
  title: string;
  appearance: string;
  reference: string;
  status: string;
  variations: string[];
  angles: string;
  accountIds: string[];
  contentIds: string[];
  archived: boolean;
}
export interface Job {
  id: string;
  workspaceId: string;
  title: string;
  kind: string;
  status: string;
  model: string;
  prompt: string;
  quote: number;
  cost: number;
  attempts: number;
  error: string;
  input: string;
  output: string;
  startedAt: string;
}
export interface Subscription {
  id: string;
  billingId: string;
  plan: PlanId;
  interval: Interval;
  status: string;
  renewal: string;
  credits: number;
}
export interface Ledger {
  id: string;
  billingId: string;
  workspaceId: string;
  unit: string;
  amount: number;
  kind: string;
  reason: string;
  jobId: string;
  at: string;
}
export interface Ticket {
  id: string;
  workspaceId: string;
  title: string;
  category: string;
  message: string;
  status: string;
  severity: string;
  assignee: string;
  response: string;
  attachment: string;
  at: string;
}
export interface Notice {
  id: string;
  workspaceId: string;
  type: string;
  title: string;
  read: boolean;
  path: string;
  at: string;
}
export interface RecordItem {
  id: string;
  workspaceId: string;
  title: string;
  status: string;
  details: Record<string, string>;
  image?: string;
  history: string[];
  version: number;
}
export interface Audit {
  id: string;
  actor: string;
  action: string;
  target: string;
  reason: string;
  result: string;
  at: string;
}
export interface DemoState {
  version: 1;
  sequence: number;
  workspaceId: string;
  role: Role;
  publishingPermission: boolean;
  view: ViewState;
  planState: string;
  workspaces: Workspace[];
  members: Member[];
  trends: Trend[];
  assets: Asset[];
  content: Content[];
  posts: Post[];
  connections: Connection[];
  collections: Collection[];
  notes: Note[];
  bookmarks: { workspaceId: string; trendId: string }[];
  campaigns: Campaign[];
  influencers: Influencer[];
  jobs: Job[];
  subscriptions: Subscription[];
  ledger: Ledger[];
  tickets: Ticket[];
  notices: Notice[];
  records: Record<string, RecordItem[]>;
  audit: Audit[];
  preferences: Record<string, string>;
  availability: Record<string, string>;
}
const poster = (i: number) => `/media/concept-${(i % 12) + 1}.svg`;
const titles = [
  "A calmer way to plan your week",
  "Three things I stopped doing at work",
  "Small rituals, better mornings",
  "Your product deserves a simpler story",
  "The five-minute reset",
  "From scattered notes to one clear plan",
  "A daily habit worth keeping",
  "What actually belongs on your desk",
  "Make room for your next idea",
  "A little care goes a long way",
  "One useful feature, three different stories",
  "The routine I keep coming back to",
];
const brand = {
  products: "A thoughtful productivity app for independent creators.",
  audience: "Creators and small teams who want a calmer workflow.",
  tone: "Warm, direct and practical",
  colors: "#F97316",
  logo: "",
  claims: "Organize tasks and content in one workspace.",
  exclusions: "No guarantees about productivity, income or virality.",
  angles: "Less busywork; a calmer week; small daily improvements",
};
export function initialState(): DemoState {
  const workspaces: Workspace[] = [
    {
      id: "w1",
      name: "Sunday Studio",
      niche: "Productivity",
      timezone: "America/Los_Angeles",
      language: "English",
      country: "United States",
      goal: "Build a consistent content practice",
      website: "https://example.com",
      status: "active",
      billingId: "b1",
      brand: { ...brand },
    },
    {
      id: "w2",
      name: "Bloom & Co.",
      niche: "Wellness",
      timezone: "Europe/London",
      language: "English",
      country: "United Kingdom",
      goal: "Tell thoughtful product stories",
      website: "",
      status: "active",
      billingId: "b1",
      brand: {
        ...brand,
        products: "Everyday wellness accessories",
        audience: "People building small healthy habits",
      },
    },
  ];
  const trends: Trend[] = Array.from({ length: 27 }, (_, i) => ({
    id: `t${i + 1}`,
    title: titles[i % 12],
    caption:
      titles[i % 12] +
      ". " +
      (i === 4
        ? "A longer editorial example: start by choosing one task that matters, leave some space between meetings, and give your ideas a place to land. Save the thought, then turn it into something original."
        : "A fictional reference about making useful, thoughtful content."),
    platform: platforms[i % 3],
    niche: niches[i % 3],
    format: formats[1 + (i % 7)].id,
    creator: ["studio.notes", "bloom.daily", "made.simple"][i % 3],
    views: i % 8 === 0 ? null : i === 5 ? 0 : 1800 + ((i * 7331) % 150000),
    likes: i % 8 === 0 ? null : 160 + i * 49,
    comments: i % 8 === 0 ? null : 4 + i * 3,
    previousViews: i % 4 === 0 ? null : 600 + i * 700,
    publishedAt: `2026-08-${String(10 + (i % 20)).padStart(2, "0")}T09:00:00Z`,
    observedAt: DEMO_NOW,
    previousAt: "2026-09-05T12:00:00Z",
    media: i === 8 ? null : poster(i),
    visibility: "visible",
    source: "https://example.com",
    tags: ["quiet productivity", "creator tips", "brand story"][i % 3],
  }));
  const assets: Asset[] = Array.from({ length: 15 }, (_, i) => ({
    id: `a${i + 1}`,
    workspaceId: i < 12 ? "w1" : "w2",
    title: titles[i % 12],
    kind: i % 5 === 0 ? "video" : "image",
    origin: i % 4 === 0 ? "generated" : i % 3 === 0 ? "uploaded" : "licensed",
    src: i % 5 === 0 ? null : poster(i),
    poster: poster(i),
    mime: i % 5 === 0 ? "video/mp4" : "image/svg+xml",
    bytes: 4200 + i * 1300,
    width: 600,
    height: 780,
    duration: i % 5 === 0 ? 15 + i : null,
    license: "Original NicheGen illustration · permitted demo use",
    tags: ["productivity", "brand", "lifestyle"][i % 3],
    status: "ready",
  }));
  assets.forEach((a, i) => {
    a.tags += ", " + ["UGC", "background", "green-screen", "editorial"][i % 4];
  });
  assets.push({
    id: "a16",
    workspaceId: "w1",
    title: "Original soft demo tone",
    kind: "audio",
    origin: "licensed",
    src: "/media/demo-tone.wav",
    poster: null,
    mime: "audio/wav",
    bytes: 32044,
    width: 0,
    height: 0,
    duration: 1,
    license: "Original synthesized tone · permitted demo use",
    tags: "audio, original",
    status: "ready",
  });
  const content: Content[] = Array.from({ length: 14 }, (_, i) => ({
    id: `c${i + 1}`,
    workspaceId: i < 12 ? "w1" : "w2",
    title: titles[i % 12],
    caption:
      titles[i % 12] + ". A simple idea for a more intentional day. #MakeSpace",
    format: formats[i % 8].id,
    assetIds: [`a${(i % 15) + 1}`],
    revision: 1,
    status: ["draft", "approved", "scheduled", "published", "failed"][i % 5],
    scenes: [
      {
        id: `scene-${i}`,
        title: titles[i % 12],
        body: "Start with one useful idea. Make it your own.",
        assetId: `a${(i % 15) + 1}`,
        duration: 6,
      },
    ],
    settings: {
      theme: "Warm",
      position: "center",
      scale: "100",
      crop: "cover",
      typography: "Geist",
      alignment: "center",
      voice: "Calm demo voice",
      language: "English",
      model: "Studio preview",
      script: titles[i % 12],
    },
    archived: false,
  }));
  const connections: Connection[] = platforms.flatMap((platform, i) =>
    workspaces.map((w) => ({
      id: `${w.id}-account-${i}`,
      workspaceId: w.id,
      platform,
      name: w.id === "w1" ? "@sunday.studio" : "@bloom.and.co",
      status: i === 0 ? "connected" : i === 1 ? "expired" : "disconnected",
      scopes:
        i === 0
          ? "Profile and content publishing (demo)"
          : i === 1
            ? "Profile, upload, explicit publication consent (preview)"
            : "Channel and upload (preview)",
      expiresAt: "2026-10-01T12:00:00Z",
      eligible: i === 0,
    })),
  );
  const posts: Post[] = content
    .filter((c) => ["scheduled", "published", "failed"].includes(c.status))
    .map((c, i) => ({
      id: `p${i + 1}`,
      workspaceId: c.workspaceId,
      contentId: c.id,
      connectionId: `${c.workspaceId}-account-0`,
      at: `2026-09-${String(7 + i).padStart(2, "0")}T16:00:00Z`,
      timezone: "America/Los_Angeles",
      status: c.status === "failed" ? "uncertain" : (c.status as PostStatus),
      approvedRevision: 1,
      approvedCaption: c.caption,
      approvedAssetIds: [...c.assetIds],
      settings: {
        placement: "Reel",
        privacy: "public",
        disclosure: "Original content",
      },
      externalId: c.status === "published" ? `demo-post-${i}` : null,
      attempts: [
        {
          at: DEMO_NOW,
          result:
            c.status === "failed"
              ? "Simulated timeout after submission; reconcile before retry."
              : "Fixture status — no external request.",
        },
      ],
    }));
  const records: Record<string, RecordItem[]> = {};
  const add = (
    key: string,
    title: string,
    status: string,
    details: Record<string, string>,
    image?: string,
  ) => {
    (records[key] ??= []).push({
      id: `${key}-${(records[key]?.length ?? 0) + 1}`,
      workspaceId: "w1",
      title,
      status,
      details,
      image,
      history: ["Created in the fictional demo baseline"],
      version: 1,
    });
  };
  add("sources", "Productivity references", "enabled", {
    provider: "Apify · unconfigured",
    niche: "Productivity",
    creator: "studio.notes",
    hashtag: "calmwork",
    schedule: "Daily at 06:00 UTC",
    limit: "100",
    budget: "5",
    runId: "demo-run-001",
    counts: "32 references / 5 duplicates",
    error: "None",
  });
  add("sources", "Wellness reference refresh", "paused", {
    provider: "Apify · unconfigured",
    niche: "Wellness",
    creator: "bloom.daily",
    hashtag: "smallrituals",
    schedule: "Weekly",
    limit: "50",
    budget: "3",
    runId: "demo-run-002",
    counts: "0 accepted",
    error: "Fixture dataset missing required caption field",
  });
  for (let i = 0; i < 8; i++)
    add(
      "templates",
      formats[i].name,
      "visible",
      {
        format: formats[i].id,
        layout: "Centered title with a generous media preview",
        asset: `a${i + 1}`,
        tags: "editorial, original",
        version: "1",
      },
      poster(i),
    );
  for (const name of [
    "DeepSeek",
    "Higgsfield",
    "fal.ai",
    "PixVerse",
    "BytePlus",
    "Apify",
  ])
    add("providers", name, "disabled", {
      capability:
        name === "DeepSeek"
          ? "Text tagging / copy"
          : name === "Apify"
            ? "Acquisition"
            : "Image / animation / video preview",
      model: "Not selected",
      quote: "12",
      concurrency: "2",
      spendLimit: "20",
      configured: "No · no secrets in demo",
      error: "Integration not configured",
    });
  for (let i = 0; i < 4; i++)
    add(
      "base-characters",
      ["River", "Quinn", "Avery", "Jules"][i],
      "visible",
      {
        appearance: [
          "Editorial, warm neutral palette",
          "Bright studio setting",
          "Minimal everyday style",
          "Natural outdoors direction",
        ][i],
        references: "Original abstract character concept",
        permitted: "Demo illustration only",
        influencer: `influencer-${i + 1}`,
      },
      poster(i + 4),
    );
  add("knowledge", "Sunday Studio voice guide", "published", {
    context: "Brand voice",
    body: "Use practical, welcoming language. Avoid exaggerated claims.",
    scope: "w1",
    indexing: "Indexed · simulation",
  });
  add("knowledge", "Product claim review", "draft", {
    context: "Approved claims",
    body: "Organize creative work in one place. Revenue claims are excluded.",
    scope: "w1",
    indexing: "Pending · simulation",
  });
  add("copilot", "Planning a calmer content week", "reviewed", {
    messages:
      "Creator: How do I plan a week?\nDemo assistant: Start with three useful ideas, select your own media, and review every destination.\nCreator: That gives me a clear starting point.",
    feedback: "Helpful",
    access:
      "Fictional thread; live support access must be authorized and audited",
  });
  for (let i = 0; i < 6; i++)
    add(
      "orders",
      `${["Instagram", "TikTok"][i % 2]} · ${["United States", "United Kingdom"][i % 2]}`,
      ["requested", "preparing", "ready", "paused", "failed", "canceled"][i],
      {
        platform: platforms[i % 3],
        country: i % 2 ? "United Kingdom" : "United States",
        niche: niches[i % 3],
        quantity: String((i % 3) + 1),
        monthly: "6000",
        uploadCharge: "200",
        allowance: "20 uploads",
        provider: "Not selected",
        leadTime: "Illustrative 7–14 days; not a service promise",
        incident: i === 4 ? "Demo fulfillment validation failed" : "None",
        support: "Use Feedback for a demo ticket",
      },
    );
  for (let i = 0; i < 5; i++)
    add(
      "referrals",
      `Referral ${i + 1}`,
      ["pending", "approved", "reversed", "paid", "pending"][i],
      {
        referrer: ["Maya", "Robin", "Alex"][i % 3],
        clicks: String(12 + i * 9),
        conversions: String(i % 3),
        reward: String(1000 + i * 500),
        payout: i === 3 ? "paid" : "pending",
        terms: "Illustrative rewards; program not live",
      },
    );
  add("public-content", "A more thoughtful content workflow", "published", {
    kind: "changelog",
    date: "2026-09-06",
    body: "The local NicheGen review includes inspiration, owned-media drafts and a shared demo calendar.",
    audience: "Public",
  });
  add("public-content", "Authorized Instagram publishing", "planned", {
    kind: "roadmap",
    date: "Core-1",
    body: "An eligible account, explicit review and inspectable per-destination status are the first live publishing milestone.",
    audience: "Public",
  });
  add("public-content", "Demo services", "published", {
    kind: "status",
    date: "2026-09-06",
    body: "Local preview is operational. Live providers are not connected.",
    audience: "Public",
    service: "Local UI",
    incident: "Resolved · sample",
  });
  add("public-content", "Connect an eligible social account", "published", {
    kind: "guide",
    date: "2026-09-06",
    body: "Open Settings → Connections. Inspect the platform eligibility and permissions. Simulate a connection for review; no OAuth happens.",
    audience: "Workspace",
  });
  add("public-content", "You are exploring a local demo", "published", {
    kind: "notice",
    date: "2026-09-06",
    body: "All data is fictional and no external actions are sent.",
    audience: "Workspace",
  });
  add("release-ops", "Content review handoff", "in review", {
    type: "Playbook",
    owner: "Maya Chen",
    body: "Inspect source rights, owned assets and exact approved revision before scheduling.",
    history: "Draft → in review",
  });
  add("release-ops", "Keep planned capabilities honest", "draft", {
    type: "Doctrine",
    owner: "Robin Lee",
    body: "A preview should never promise a live provider capability.",
    history: "Draft",
  });
  add("developers", "Local review client", "active", {
    scopes: "content:read, posts:read",
    masked: "demo_••••_preview",
    usage: "42 requests · synthetic",
    transport: "REST / MCP not configured",
  });
  for (let i = 0; i < 4; i++)
    add("engagement", titles[i], "unread", {
      platform: platforms[i % 3],
      account: "@sunday.studio",
      comment: [
        "How do you keep this routine?",
        "Love the simpler layout.",
        "Could you share your first step?",
        "A useful reminder.",
      ][i],
      reply: "",
      views: i === 3 ? "Unavailable" : String(i * 43),
      date: "2026-09-05",
    });
  return {
    version: 1,
    sequence: 100,
    workspaceId: "w1",
    role: "owner",
    publishingPermission: true,
    view: "populated",
    planState: "paid",
    workspaces,
    members: [
      {
        id: "u1",
        workspaceId: "w1",
        name: "Maya Chen",
        email: "maya@example.com",
        role: "owner",
        status: "active",
      },
      {
        id: "u2",
        workspaceId: "w1",
        name: "Robin Lee",
        email: "robin@example.com",
        role: "editor",
        status: "active",
      },
      {
        id: "u3",
        workspaceId: "w1",
        name: "Alex Morgan",
        email: "alex@example.com",
        role: "viewer",
        status: "pending",
      },
      {
        id: "u4",
        workspaceId: "w2",
        name: "Jordan Kim",
        email: "jordan@example.com",
        role: "owner",
        status: "active",
      },
    ],
    trends,
    assets,
    content,
    posts,
    connections,
    collections: [
      {
        id: "collection-1",
        workspaceId: "w1",
        title: "Ideas for September",
        trendIds: ["t1", "t4"],
      },
    ],
    notes: [],
    bookmarks: [
      { workspaceId: "w1", trendId: "t1" },
      { workspaceId: "w1", trendId: "t4" },
    ],
    campaigns: [
      {
        id: "campaign-1",
        workspaceId: "w1",
        title: "A calmer September",
        status: "draft",
        start: "2026-09-08",
        end: "2026-09-14",
        timezone: "America/Los_Angeles",
        frequency: 1,
        connectionIds: ["w1-account-0"],
        formats: ["slideshow"],
        contentIds: ["c1", "c2"],
        budget: 2500,
        mode: "Existing media",
        history: ["Created · awaiting content review"],
      },
      {
        id: "campaign-2",
        workspaceId: "w1",
        title: "Small rituals",
        status: "paused",
        start: "2026-09-10",
        end: "2026-09-20",
        timezone: "America/Los_Angeles",
        frequency: 2,
        connectionIds: ["w1-account-0"],
        formats: ["ugc"],
        contentIds: [],
        budget: 5000,
        mode: "AI preview",
        history: ["Preview launched", "Paused: content review required"],
      },
    ],
    influencers: Array.from({ length: 4 }, (_, i) => ({
      id: `influencer-${i + 1}`,
      workspaceId: "w1",
      title: ["River", "Quinn", "Avery", "Jules"][i],
      appearance: [
        "Warm, editorial, everyday",
        "Bright studio, confident",
        "Calm natural palette",
        "Friendly outdoor style",
      ][i],
      reference: poster(i + 4),
      status: ["ready", "preparing", "failed", "ready"][i],
      variations: [poster(i + 4), poster(i + 5)],
      angles: "A practical daily tip",
      accountIds: ["w1-account-0"],
      contentIds: ["c1"],
      archived: false,
    })),
    jobs: [
      {
        id: "job-1",
        workspaceId: "w1",
        title: "Editorial still concept",
        kind: "generation",
        status: "succeeded",
        model: "Studio preview",
        prompt: "A calm creative workspace",
        quote: 12,
        cost: 12,
        attempts: 1,
        error: "",
        input: "Original illustration",
        output: poster(3),
        startedAt: DEMO_NOW,
      },
      {
        id: "job-2",
        workspaceId: "w1",
        title: "Reference refresh",
        kind: "ingestion",
        status: "failed",
        model: "Apify preview",
        prompt: "Productivity",
        quote: 0,
        cost: 0,
        attempts: 2,
        error: "Simulated dataset validation error",
        input: "source-2",
        output: "",
        startedAt: DEMO_NOW,
      },
      {
        id: "job-3",
        workspaceId: "w1",
        title: "Scene render preview",
        kind: "render",
        status: "queued",
        model: "Not selected",
        prompt: "c1",
        quote: 15,
        cost: 0,
        attempts: 0,
        error: "",
        input: "c1",
        output: "",
        startedAt: DEMO_NOW,
      },
      {
        id: "job-4",
        workspaceId: "w1",
        title: "Instagram review",
        kind: "publishing",
        status: "uncertain",
        model: "Instagram preview",
        prompt: "c4",
        quote: 0,
        cost: 0,
        attempts: 1,
        error: "Timeout after simulated submission; reconcile",
        input: "c4",
        output: "",
        startedAt: DEMO_NOW,
      },
    ],
    subscriptions: [
      {
        id: "sub1",
        billingId: "b1",
        plan: "Growth",
        interval: "monthly",
        status: "active",
        renewal: "2026-10-06",
        credits: 200,
      },
    ],
    ledger: [
      {
        id: "ledger-1",
        billingId: "b1",
        workspaceId: "w1",
        unit: "credits",
        amount: 200,
        kind: "grant",
        reason: "Illustrative monthly allowance",
        jobId: "",
        at: DEMO_NOW,
      },
      {
        id: "ledger-2",
        billingId: "b1",
        workspaceId: "w1",
        unit: "credits",
        amount: -12,
        kind: "settlement",
        reason: "Sample generation job",
        jobId: "job-1",
        at: DEMO_NOW,
      },
    ],
    tickets: [
      {
        id: "ticket-1",
        workspaceId: "w1",
        title: "Calendar timezone question",
        category: "other",
        message: "How is the timezone shown for each destination?",
        status: "open",
        severity: "normal",
        assignee: "Maya Chen",
        response: "",
        attachment: "",
        at: DEMO_NOW,
      },
    ],
    notices: [
      {
        id: "notice-1",
        workspaceId: "w1",
        type: "account",
        title: "TikTok demo connection needs review",
        read: false,
        path: "/app/settings/connections",
        at: DEMO_NOW,
      },
      {
        id: "notice-2",
        workspaceId: "w1",
        type: "post",
        title: "A destination needs reconciliation",
        read: false,
        path: "/app/calendar",
        at: DEMO_NOW,
      },
      {
        id: "notice-3",
        workspaceId: "w1",
        type: "billing",
        title: "Your illustrative allowance is ready",
        read: true,
        path: "/app/settings/billing",
        at: DEMO_NOW,
      },
    ],
    records,
    audit: [],
    preferences: {
      name: "Maya Chen",
      email: "maya@example.com",
      notifications: "All notices",
      theme: "Light",
      timezone: "America/Los_Angeles",
      language: "English",
    },
    availability: {},
  };
}
export function nextId(s: DemoState, prefix: string) {
  s.sequence++;
  return `${prefix}-${s.sequence}`;
}
export function audit(
  s: DemoState,
  action: string,
  target: string,
  reason: string,
) {
  s.audit.unshift({
    id: nextId(s, "audit"),
    actor: "Demo operator · Maya",
    action,
    target,
    reason,
    result: "Local simulation",
    at: DEMO_NOW,
  });
}
export function toggleBookmark(s: DemoState, trendId: string) {
  const exists = s.bookmarks.some(
    (b) => b.workspaceId === s.workspaceId && b.trendId === trendId,
  );
  if (exists) {
    s.bookmarks = s.bookmarks.filter(
      (b) => !(b.workspaceId === s.workspaceId && b.trendId === trendId),
    );
    s.collections
      .filter((c) => c.workspaceId === s.workspaceId)
      .forEach((c) => (c.trendIds = c.trendIds.filter((id) => id !== trendId)));
  } else s.bookmarks.push({ workspaceId: s.workspaceId, trendId });
}
export function saveContent(s: DemoState, content: Content) {
  if (!content.title.trim()) throw Error("Give your draft a title.");
  if (content.workspaceId !== s.workspaceId)
    throw Error("Select the workspace that owns this draft.");
  const i = s.content.findIndex((c) => c.id === content.id);
  const draft = { ...content, revision: i < 0 ? 1 : s.content[i].revision + 1 };
  if (i < 0) s.content.unshift(draft);
  else s.content[i] = draft;
}
export function localToUtc(local: string, zone: string) {
  try {
    return Temporal.PlainDateTime.from(local)
      .toZonedDateTime(zone, { disambiguation: "reject" })
      .toInstant()
      .toString();
  } catch {
    throw Error(
      "Choose a valid local time and timezone. This time may be ambiguous or skipped by daylight saving.",
    );
  }
}
export function scheduleContent(
  s: DemoState,
  contentId: string,
  accountIds: string[],
  local: string,
  timezone: string,
  settings: Record<string, string>,
) {
  const c = s.content.find(
    (c) => c.id === contentId && c.workspaceId === s.workspaceId && !c.archived,
  );
  if (!c) throw Error("Save a draft in this workspace first.");
  if (s.role === "viewer" || (s.role === "editor" && !s.publishingPermission))
    throw Error("This demo role does not have publishing permission.");
  if (!c.assetIds.length)
    throw Error("Select original or licensed media before review.");
  if (
    c.assetIds.some(
      (id) =>
        !s.assets.some(
          (a) =>
            a.id === id &&
            a.workspaceId === s.workspaceId &&
            a.status === "ready",
        ),
    )
  )
    throw Error(
      "Every approved asset must be available in this workspace. Re-upload expired session media or resolve its review status.",
    );
  if (
    s.preferences.maintenance === "read-only preview" ||
    s.workspaces.find((w) => w.id === s.workspaceId)?.status !== "active"
  )
    throw Error("Workspace publishing is restricted in this demo state.");
  if (!accountIds.length)
    throw Error("Choose at least one eligible destination.");
  if (settings.consent !== "approved")
    throw Error(
      "Explicitly approve this content revision and destination settings.",
    );
  const at = localToUtc(local, timezone);
  if (Date.parse(at) <= Date.parse(DEMO_NOW))
    throw Error("Schedule after the demo clock: 6 September 2026, 12:00 UTC.");
  accountIds = [...new Set(accountIds)];
  for (const id of accountIds) {
    const a = s.connections.find(
      (a) => a.id === id && a.workspaceId === s.workspaceId,
    );
    if (!a || a.status !== "connected" || !a.eligible)
      throw Error("Each destination needs an eligible demo connection.");
    if (
      s.posts.some(
        (p) =>
          p.connectionId === id &&
          p.at === at &&
          !["canceled", "published"].includes(p.status),
      )
    )
      throw Error(
        "This account already has a post at that time. Choose another slot.",
      );
  }
  for (const connectionId of accountIds)
    s.posts.push({
      id: nextId(s, "post"),
      workspaceId: s.workspaceId,
      contentId: c.id,
      connectionId,
      at,
      timezone,
      status: "scheduled",
      approvedRevision: c.revision,
      approvedCaption: c.caption,
      approvedAssetIds: [...c.assetIds],
      settings: { ...settings },
      externalId: null,
      attempts: [
        {
          at: DEMO_NOW,
          result:
            "Scheduled locally after explicit review. No external request.",
        },
      ],
    });
  c.status = "scheduled";
  s.notices.unshift({
    id: nextId(s, "notice"),
    workspaceId: s.workspaceId,
    type: "post",
    title: `${c.title} added to your demo calendar`,
    read: false,
    path: "/app/calendar",
    at: DEMO_NOW,
  });
}
export function setPostStatus(s: DemoState, id: string, status: PostStatus) {
  const p = s.posts.find((p) => p.id === id);
  if (!p) throw Error("Post no longer exists.");
  if (p.status === "published" && status !== "published")
    throw Error("A published destination cannot move backward.");
  p.status = status;
  p.attempts.push({
    at: DEMO_NOW,
    result: `Simulated ${status} — no platform contacted.`,
  });
  if (status === "published") p.externalId = `demo-confirmation-${id}`;
  const c = s.content.find((c) => c.id === p.contentId);
  if (c) {
    const peers = s.posts.filter((x) => x.contentId === c.id);
    c.status = peers.every((x) => x.status === "canceled")
      ? "draft"
      : peers.every((x) => ["published", "canceled"].includes(x.status))
        ? "published"
        : peers.some((x) =>
              ["uncertain", "retryable failure", "reconnect required"].includes(
                x.status,
              ),
            )
          ? "failed"
          : "scheduled";
  }
}
export function removeAsset(s: DemoState, id: string) {
  if (
    s.content.some((c) => !c.archived && c.assetIds.includes(id)) ||
    s.posts.some(
      (p) => p.approvedAssetIds.includes(id) && p.status !== "canceled",
    )
  )
    throw Error(
      "This asset is referenced by content or an approved destination. Remove those references or cancel the post first.",
    );
  s.assets = s.assets.filter((a) => a.id !== id);
}
export function serializeDemo(s: DemoState) {
  return JSON.stringify({
    ...s,
    view: "populated",
    assets: s.assets.map((a) =>
      a.sessionOnly
        ? { ...a, src: null, poster: null, status: "Session preview expired" }
        : a,
    ),
    tickets: s.tickets.map((t) => ({
      ...t,
      attachment: t.attachment.startsWith("blob:")
        ? "Session attachment unavailable after refresh"
        : t.attachment,
    })),
  });
}
export function readDemo(raw: string | null): DemoState {
  try {
    const parsed = raw ? JSON.parse(raw) : null;
    if (
      parsed?.version === 1 &&
      [
        "workspaces",
        "members",
        "trends",
        "assets",
        "content",
        "posts",
        "connections",
        "collections",
        "notes",
        "bookmarks",
        "campaigns",
        "influencers",
        "jobs",
        "subscriptions",
        "ledger",
        "tickets",
        "notices",
        "audit",
      ].every((k) => Array.isArray(parsed[k])) &&
      parsed.workspaces.length > 0 &&
      parsed.subscriptions.length > 0 &&
      parsed.records &&
      Object.keys(initialState().records).every((k) =>
        Array.isArray(parsed.records[k]),
      ) &&
      parsed.preferences &&
      parsed.sequence >= 100
    )
      return parsed;
  } catch {
    /* A corrupt or old demo is recoverable through the canonical baseline. */
  }
  return initialState();
}
export function metric(value: number | null) {
  return value === null
    ? "Unavailable"
    : new Intl.NumberFormat("en-US", {
        notation: value >= 10000 ? "compact" : "standard",
        maximumFractionDigits: 1,
      }).format(value);
}

export { publicProjection } from "./public-projection";

/** Stable synthetic observations: filtering never changes a record's measurements. */
export function postObservation(id: string) {
  const n = Array.from(id).reduce((v, c) => v + c.charCodeAt(0), 0);
  return {
    views: id === "p5" ? null : id === "p8" ? 0 : 1480 + n * 3,
    likes: id === "p5" ? null : 72 + (n % 31),
    comments: id === "p5" ? null : 8 + (n % 9),
  };
}
