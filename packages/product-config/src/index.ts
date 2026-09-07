export type PlanId = "Free" | "Starter" | "Growth" | "Pro";
export type Interval = "monthly" | "annual";
export const plans: {
  id: PlanId;
  monthly: number;
  annual: number;
  workspaces: number;
  accounts: number;
  saved: number;
  posts: number;
  storage: number;
  credits: number;
  support: string;
  description: string;
}[] = [
  {
    id: "Free",
    monthly: 0,
    annual: 0,
    workspaces: 1,
    accounts: 1,
    saved: 25,
    posts: 5,
    storage: 1,
    credits: 0,
    support: "Guides",
    description: "Find your creative rhythm.",
  },
  {
    id: "Starter",
    monthly: 2400,
    annual: 24000,
    workspaces: 1,
    accounts: 3,
    saved: 200,
    posts: 30,
    storage: 5,
    credits: 50,
    support: "Standard support",
    description: "A home for your next big idea.",
  },
  {
    id: "Growth",
    monthly: 4900,
    annual: 49000,
    workspaces: 3,
    accounts: 10,
    saved: 1000,
    posts: 120,
    storage: 25,
    credits: 200,
    support: "Priority support",
    description: "Build a consistent content practice.",
  },
  {
    id: "Pro",
    monthly: 9900,
    annual: 99000,
    workspaces: 8,
    accounts: 25,
    saved: 5000,
    posts: 500,
    storage: 100,
    credits: 500,
    support: "Team support",
    description: "More brands. One clear view.",
  },
];
export const money = (minor: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: minor % 100 ? 2 : 0,
  }).format(minor / 100);
export const platforms = ["Instagram", "TikTok", "YouTube"] as const;
export type Platform = (typeof platforms)[number];
export const niches = ["Productivity", "Wellness", "E-commerce"];
export const formats = [
  { id: "upload", name: "Original upload" },
  { id: "slideshow", name: "Slideshow" },
  { id: "wall-text", name: "Wall of text / meme" },
  { id: "hook-demo", name: "Video hook + demo" },
  { id: "green-screen", name: "Green-screen" },
  { id: "ugc", name: "UGC" },
  { id: "avatar", name: "Avatar" },
  { id: "faceless", name: "Faceless" },
];
export const customerNav = [
  ["Home", "/app", "House"],
  ["Blitz", "/app/blitz", "Zap"],
  ["Inspiration Library", "/app/inspiration", "Compass"],
  ["Automations", "/app/automations", "Workflow"],
  ["AI Studio", "/app/ai-studio", "Sparkles"],
  ["Influencers", "/app/influencers", "UsersRound"],
  ["Content", "/app/content", "Clapperboard"],
  ["Library", "/app/library", "Images"],
  ["Calendar", "/app/calendar", "CalendarDays"],
  ["Analytics", "/app/analytics", "ChartNoAxesCombined"],
  ["Warmed Accounts", "/app/warmed-accounts", "Flame"],
  ["Upgrade", "/app/upgrade", "Gem"],
  ["Refer & Earn", "/app/referrals", "Gift"],
  ["Brand", "/app/brand", "Palette"],
  ["Guide", "/app/guide", "BookOpen"],
  ["Feedback", "/app/feedback", "MessageSquare"],
  ["Community", "/app/community", "MessagesSquare"],
  ["Settings", "/app/settings", "Settings"],
];
export const adminNav = [
  ["Overview", "/admin"],
  ["Users", "/admin/users"],
  ["Workspaces", "/admin/workspaces"],
  ["Subscriptions", "/admin/subscriptions"],
  ["Credits & usage", "/admin/credits"],
  ["Ingestion", "/admin/ingestion"],
  ["Trending content", "/admin/trending-content"],
  ["Templates", "/admin/templates"],
  ["Media", "/admin/media"],
  ["Media usage", "/admin/media-usage"],
  ["Zero-view media", "/admin/zero-view-media"],
  ["Jobs", "/admin/jobs"],
  ["Publishing", "/admin/publishing"],
  ["Providers", "/admin/providers"],
  ["Base characters", "/admin/base-characters"],
  ["Knowledge", "/admin/knowledge"],
  ["Copilot", "/admin/copilot"],
  ["Warmed accounts", "/admin/warmed-accounts"],
  ["Feedback", "/admin/feedback"],
  ["Referrals", "/admin/referrals"],
  ["Content operations", "/admin/content-ops"],
  ["Release operations", "/admin/release-ops"],
  ["Audit", "/admin/audit"],
  ["Settings", "/admin/settings"],
];
export const plannedModules = new Set([
  "blitz",
  "automations",
  "ai-studio",
  "influencers",
  "analytics",
  "warmed-accounts",
  "referrals",
  "developers",
  "engagement",
]);
export const liveAvailability = {
  Instagram: "Planned · Core-1",
  TikTok: "Planned · Core-2",
  YouTube: "Planned · Core-2",
};
export const marketingUrl = "http://localhost:3000";
export const dashboardUrl = "http://localhost:5173";
export const useCases = [
  [
    "mobile-apps",
    "Mobile apps",
    "Turn a useful feature into a story people understand.",
  ],
  ["saas", "SaaS", "You build the product. Give its story a place to grow."],
  [
    "e-commerce",
    "E-commerce",
    "Show what makes your products part of a better everyday.",
  ],
  [
    "dropshipping",
    "Dropshipping",
    "Explore product angles with a thoughtful publishing plan.",
  ],
  [
    "agencies",
    "Agencies",
    "Keep every client’s voice and content neatly in place.",
  ],
  [
    "tiktok-shop",
    "TikTok Shop",
    "Plan product stories with account eligibility in view.",
  ],
  [
    "ugc-advertising",
    "UGC advertising",
    "Shape creator-style concepts around your approved claims.",
  ],
];
export interface ToolDefinition {
  slug: string;
  name: string;
  group: string;
  description: string;
  destination: string;
  fields: string[];
}
export const tools: ToolDefinition[] = [
  [
    "engagement-rate-calculator",
    "Engagement rate calculator",
    "Calculators",
    "Understand interactions with a denominator you choose.",
    "analytics",
    "Likes,Comments,Shares,Saves,Views,Followers",
  ],
  [
    "tiktok-engagement-calculator",
    "TikTok engagement calculator",
    "Calculators",
    "Look beyond view counts at the interactions that matter.",
    "analytics",
    "Likes,Comments,Shares,Views,Followers",
  ],
  [
    "instagram-engagement-calculator",
    "Instagram engagement calculator",
    "Calculators",
    "Explore likes, comments, saves and shares in context.",
    "analytics",
    "Likes,Comments,Shares,Saves,Views,Followers",
  ],
  [
    "tiktok-earnings-calculator",
    "TikTok earnings calculator",
    "Calculators",
    "An editable estimate, with every assumption in sight.",
    "analytics",
    "Views,Eligible share (%),Rate per 1,000 views (USD)",
  ],
  [
    "ai-influencer-generator",
    "AI influencer generator",
    "AI & creation",
    "Sketch a consistent character for your brand.",
    "influencers",
    "Character name,Appearance,Reference notes",
  ],
  [
    "ai-ugc-video-generator",
    "AI UGC video generator",
    "AI & creation",
    "Turn a product brief into a creator-style storyboard.",
    "content/new?format=ugc",
    "Product,Script,Character,Language",
  ],
  [
    "ugc-ads",
    "UGC ads",
    "AI & creation",
    "Build an ad concept from a clear promise and a useful story.",
    "content/new?format=ugc",
    "Product,Audience,Approved claim,Call to action",
  ],
  [
    "tiktok-video-generator",
    "TikTok video generator",
    "AI & creation",
    "Try a hook and scene structure for a short-form concept.",
    "content/new?format=hook-demo",
    "Hook,Demo footage notes,Call to action",
  ],
  [
    "slideshow-maker",
    "Slideshow maker",
    "AI & creation",
    "Give your next story room to unfold, slide by slide.",
    "content/new?format=slideshow",
    "Slide title,Slide body,Image direction",
  ],
  [
    "meme-generator",
    "Meme generator",
    "AI & creation",
    "A simple background. A line worth sharing.",
    "content/new?format=wall-text",
    "Overlay text,Background direction",
  ],
  [
    "hook-generator",
    "Hook generator",
    "AI & creation",
    "Explore a few fresh ways into your next post.",
    "blitz",
    "Topic,Niche,Brand tone",
  ],
  [
    "faceless-video-generator",
    "Faceless video generator",
    "AI & creation",
    "Plan a visual story without a talking head.",
    "content/new?format=faceless",
    "Script,Scene direction,Language",
  ],
  [
    "avatar-video-generator",
    "Avatar video generator",
    "AI & creation",
    "Prepare a character-led script and scene plan.",
    "content/new?format=avatar",
    "Script,Avatar reference,Language",
  ],
  [
    "instagram-reels-maker",
    "Instagram Reels maker",
    "AI & creation",
    "Shape your original footage into a clear short-form story.",
    "content/new?format=hook-demo",
    "Hook,Caption,Footage notes",
  ],
  [
    "tiktok-scheduler",
    "TikTok scheduler",
    "Publishing",
    "Explore a calendar with account consent at its center.",
    "calendar",
    "Caption,Local date,Timezone",
  ],
  [
    "social-media-scheduler",
    "Social media scheduler",
    "Publishing",
    "One content plan, separate reviews for every destination.",
    "calendar",
    "Caption,Local date,Timezone",
  ],
  [
    "warmed-accounts",
    "Warmed accounts",
    "Accounts",
    "Explore an illustrative managed-account service quote.",
    "warmed-accounts",
    "Country,Niche,Quantity",
  ],
  [
    "aged-accounts-guide",
    "Aged accounts guide",
    "Accounts",
    "Understand account history, authorization and service questions.",
    "warmed-accounts",
    "Platform,Your question",
  ],
  [
    "followers-guide",
    "Followers guide",
    "Accounts",
    "Build an audience through useful, relevant content.",
    "engagement",
    "Niche,Audience,Content goal",
  ],
].map(([slug, name, group, description, destination, fields]) => ({
  slug,
  name,
  group,
  description,
  destination,
  fields: fields.split(","),
}));
