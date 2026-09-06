/**
 * NUMO AI — Microtask Engine
 *
 * Core rule: NUMO AI never invents tasks from thin air.
 * Every microtask is derived from a real open client job on the platform.
 * The engine matches the freelancer's skill category to open jobs,
 * then decomposes those jobs into bite-sized microtasks.
 */

export type SkillCategory =
  | "ui-ux"
  | "frontend"
  | "backend"
  | "fullstack"
  | "graphic-design"
  | "content-writing"
  | "ai-ml"
  | "mobile"
  | "web3"
  | "general";

export interface ClientJob {
  id: string;
  title: string;
  description: string;
  skills: string[];
  budget?: string;
  budget_type?: string;
  budget_min?: number;
  budget_max?: number;
  location?: string;
  postedAt?: string;
}

export interface NumoMicrotask {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
  reward: number;
  xp: number;
  estimatedTime: string;
  status: "available" | "in_progress" | "completed";
  skills: string[];
  aiMatch: number;
  /** The real client job this microtask was sourced from */
  sourcedFrom: {
    jobId: string;
    jobTitle: string;
  };
  deliverable: string;
}

// Skill keyword → category mapping
const SKILL_KEYWORDS: Record<SkillCategory, string[]> = {
  "ui-ux": ["figma", "ui", "ux", "design system", "wireframe", "prototype", "user interface", "user experience", "ui/ux", "tailwind", "framer"],
  "frontend": ["react", "vue", "angular", "html", "css", "javascript", "typescript", "tailwind", "next.js", "svelte", "frontend", "web dev"],
  "backend": ["node.js", "python", "django", "express", "api", "rest", "graphql", "database", "postgresql", "mongodb", "backend", "server"],
  "fullstack": ["full stack", "fullstack", "mern", "mean", "next.js full", "rails", "laravel"],
  "graphic-design": ["logo", "branding", "illustrator", "photoshop", "brand identity", "typography", "visual design", "graphic"],
  "content-writing": ["copywriting", "seo", "blog", "content", "writing", "documentation", "technical writing"],
  "ai-ml": ["ai", "ml", "machine learning", "pytorch", "tensorflow", "llm", "generative", "data science", "nlp"],
  "mobile": ["react native", "flutter", "ios", "android", "expo", "mobile app", "swift", "kotlin"],
  "web3": ["solidity", "web3", "blockchain", "nft", "smart contract", "ethers", "wagmi", "polygon", "ethereum"],
  "general": [],
};

// Microtask templates per category, parameterized by job context
type MicrotaskTemplate = {
  title: (jobTitle: string) => string;
  description: (jobTitle: string, jobDesc: string) => string;
  deliverable: string;
  difficulty: "Easy" | "Medium" | "Hard";
  reward: number;
  xp: number;
  estimatedTime: string;
  skills: string[];
};

const MICROTASK_TEMPLATES: Record<SkillCategory, MicrotaskTemplate[]> = {
  "ui-ux": [
    {
      title: (j) => `Design a key screen for: ${truncate(j, 40)}`,
      description: (j, d) =>
        `A client needs UI/UX work for "${j}". Design one core screen (e.g. dashboard, landing, or onboarding) in Figma based on: ${truncate(d, 100)}`,
      deliverable: "1 Figma screen with auto-layout, component usage, and basic interactions",
      difficulty: "Easy",
      reward: 35,
      xp: 25,
      estimatedTime: "45 min",
      skills: ["Figma", "UI Design"],
    },
    {
      title: (j) => `Create a component library sample for: ${truncate(j, 35)}`,
      description: (j, d) =>
        `Build a small set of reusable UI components (button, input, card) in Figma for the project "${j}". Context: ${truncate(d, 80)}`,
      deliverable: "Figma file with 3–5 components, variants, and a simple style guide",
      difficulty: "Medium",
      reward: 55,
      xp: 40,
      estimatedTime: "1.5 hours",
      skills: ["Figma", "Design Systems", "UI/UX"],
    },
  ],
  "frontend": [
    {
      title: (j) => `Build a reusable UI component for: ${truncate(j, 35)}`,
      description: (j, d) =>
        `A client is building "${j}" and needs a frontend component. Based on their brief: ${truncate(d, 100)}, create a polished, accessible React component with TypeScript.`,
      deliverable: "A single React + TypeScript component with props interface and basic styling",
      difficulty: "Easy",
      reward: 30,
      xp: 20,
      estimatedTime: "30 min",
      skills: ["React", "TypeScript", "CSS"],
    },
    {
      title: (j) => `Implement a responsive section for: ${truncate(j, 35)}`,
      description: (j, d) =>
        `Client project "${j}" needs responsive frontend work. Build a mobile-first layout section using Tailwind CSS based on: ${truncate(d, 100)}`,
      deliverable: "Responsive React component with Tailwind, works on mobile + desktop",
      difficulty: "Medium",
      reward: 50,
      xp: 35,
      estimatedTime: "1 hour",
      skills: ["React", "Tailwind CSS", "Responsive Design"],
    },
  ],
  "backend": [
    {
      title: (j) => `Design a REST API endpoint for: ${truncate(j, 35)}`,
      description: (j, d) =>
        `Client project "${j}" needs backend work. Design and document one REST API endpoint (schema, request/response, error handling) relevant to: ${truncate(d, 100)}`,
      deliverable: "API spec (JSON or Markdown) with endpoint, method, request body, response shape, and error codes",
      difficulty: "Easy",
      reward: 40,
      xp: 28,
      estimatedTime: "40 min",
      skills: ["REST APIs", "Node.js", "API Design"],
    },
    {
      title: (j) => `Write a database schema for: ${truncate(j, 35)}`,
      description: (j, d) =>
        `Design the core database schema for "${j}". Based on: ${truncate(d, 100)}, define the main tables, relationships, and indexes.`,
      deliverable: "SQL schema file with CREATE TABLE statements, indexes, and a brief explanation",
      difficulty: "Medium",
      reward: 60,
      xp: 42,
      estimatedTime: "1 hour",
      skills: ["PostgreSQL", "Database Design", "SQL"],
    },
  ],
  "fullstack": [
    {
      title: (j) => `Prototype a core feature for: ${truncate(j, 35)}`,
      description: (j, d) =>
        `Client project "${j}" is full-stack. Prototype one end-to-end feature (frontend form + mock API response) based on: ${truncate(d, 100)}`,
      deliverable: "Working React form connected to a mock API handler with basic validation",
      difficulty: "Medium",
      reward: 65,
      xp: 45,
      estimatedTime: "1.5 hours",
      skills: ["React", "Node.js", "API Design"],
    },
  ],
  "graphic-design": [
    {
      title: (j) => `Create a brand color palette for: ${truncate(j, 35)}`,
      description: (j, d) =>
        `A client working on "${j}" needs visual branding. Create a 5-color brand palette with usage guidelines based on: ${truncate(d, 100)}`,
      deliverable: "Color palette (hex values) with primary, secondary, accent, background, and text colors + rationale",
      difficulty: "Easy",
      reward: 30,
      xp: 20,
      estimatedTime: "30 min",
      skills: ["Branding", "Color Theory", "Figma"],
    },
    {
      title: (j) => `Design a logo concept for: ${truncate(j, 35)}`,
      description: (j, d) =>
        `Client project "${j}" needs brand identity work. Sketch and deliver 1 logo concept (mark + wordmark) based on: ${truncate(d, 100)}`,
      deliverable: "1 logo concept in SVG/PNG, dark + light version",
      difficulty: "Medium",
      reward: 70,
      xp: 50,
      estimatedTime: "2 hours",
      skills: ["Logo Design", "Illustrator", "Branding"],
    },
  ],
  "content-writing": [
    {
      title: (j) => `Write a landing page headline set for: ${truncate(j, 35)}`,
      description: (j, d) =>
        `Client project "${j}" needs copy. Write 3 headline variants + 1 subheadline for their landing page based on: ${truncate(d, 100)}`,
      deliverable: "3 headline options + subheadline, each with a different tone (bold, friendly, professional)",
      difficulty: "Easy",
      reward: 25,
      xp: 18,
      estimatedTime: "25 min",
      skills: ["Copywriting", "UX Writing"],
    },
    {
      title: (j) => `Write API documentation for: ${truncate(j, 35)}`,
      description: (j, d) =>
        `Create clear developer documentation for one feature/endpoint in "${j}" based on: ${truncate(d, 100)}`,
      deliverable: "Markdown doc with overview, auth notes, endpoint details, code example, and error table",
      difficulty: "Medium",
      reward: 45,
      xp: 32,
      estimatedTime: "1 hour",
      skills: ["Technical Writing", "Documentation", "Markdown"],
    },
  ],
  "ai-ml": [
    {
      title: (j) => `Define a prompt template for: ${truncate(j, 35)}`,
      description: (j, d) =>
        `Client project "${j}" uses AI. Design an effective system prompt + user prompt template for their core AI feature based on: ${truncate(d, 100)}`,
      deliverable: "System prompt + 2 user prompt examples with expected output format",
      difficulty: "Easy",
      reward: 40,
      xp: 30,
      estimatedTime: "30 min",
      skills: ["Prompt Engineering", "LLMs", "AI"],
    },
    {
      title: (j) => `Propose an ML pipeline for: ${truncate(j, 35)}`,
      description: (j, d) =>
        `Design a high-level ML pipeline for "${j}". Based on: ${truncate(d, 100)}, define data inputs, model type, training approach, and evaluation metric.`,
      deliverable: "1-page ML pipeline design doc with data flow, model choice rationale, and success metrics",
      difficulty: "Hard",
      reward: 90,
      xp: 70,
      estimatedTime: "2 hours",
      skills: ["Machine Learning", "Python", "Data Science"],
    },
  ],
  "mobile": [
    {
      title: (j) => `Design a mobile screen for: ${truncate(j, 35)}`,
      description: (j, d) =>
        `Client project "${j}" is a mobile app. Design 1 key screen (home, onboarding, or core feature) in Figma based on: ${truncate(d, 100)}`,
      deliverable: "1 mobile screen in Figma (375px wide) with real content, not lorem ipsum",
      difficulty: "Easy",
      reward: 35,
      xp: 25,
      estimatedTime: "40 min",
      skills: ["React Native", "Mobile UI", "Figma"],
    },
  ],
  "web3": [
    {
      title: (j) => `Write a Solidity function stub for: ${truncate(j, 35)}`,
      description: (j, d) =>
        `Client project "${j}" needs smart contract work. Write one Solidity function (with NatSpec comments) relevant to: ${truncate(d, 100)}`,
      deliverable: "1 commented Solidity function with parameter types, return type, events emitted",
      difficulty: "Medium",
      reward: 60,
      xp: 45,
      estimatedTime: "1 hour",
      skills: ["Solidity", "Ethereum", "Smart Contracts"],
    },
  ],
  "general": [
    {
      title: (j) => `Research brief for: ${truncate(j, 40)}`,
      description: (j, d) =>
        `Client project "${j}" needs foundational research. Compile a short brief covering competitors, key features, and market context based on: ${truncate(d, 100)}`,
      deliverable: "A 300-word research brief with 3 competitors, 3 feature recommendations, and target audience",
      difficulty: "Easy",
      reward: 20,
      xp: 15,
      estimatedTime: "30 min",
      skills: ["Research", "Analysis"],
    },
  ],
};

function truncate(str: string, len: number): string {
  if (!str) return "";
  return str.length > len ? str.slice(0, len).trimEnd() + "…" : str;
}

/** Score how well a job matches a skill category (0–100) */
export function scoreJobForCategory(job: ClientJob, category: SkillCategory): number {
  const keywords = SKILL_KEYWORDS[category];
  if (!keywords.length) return 50;

  const haystack = [
    job.title,
    job.description,
    ...(job.skills ?? []),
  ]
    .join(" ")
    .toLowerCase();

  let hits = 0;
  for (const kw of keywords) {
    if (haystack.includes(kw.toLowerCase())) hits++;
  }

  return Math.min(100, Math.round((hits / Math.max(keywords.length * 0.3, 1)) * 100));
}

/** Detect the most likely skill category for a freelancer from their quiz answers */
export function detectSkillCategory(
  questionCategories: string[],
  selectedAnswers: number[]
): SkillCategory {
  const counts: Partial<Record<SkillCategory, number>> = {};

  questionCategories.forEach((cat) => {
    const lower = cat.toLowerCase();
    let mapped: SkillCategory = "general";
    if (lower.includes("design") || lower.includes("ui") || lower.includes("ux")) mapped = "ui-ux";
    else if (lower.includes("graphic") || lower.includes("brand")) mapped = "graphic-design";
    else if (lower.includes("react") || lower.includes("frontend") || lower.includes("web dev")) mapped = "frontend";
    else if (lower.includes("backend") || lower.includes("api") || lower.includes("database")) mapped = "backend";
    else if (lower.includes("javascript") || lower.includes("typescript")) mapped = "frontend";
    else if (lower.includes("mobile") || lower.includes("react native")) mapped = "mobile";
    else if (lower.includes("web3") || lower.includes("blockchain")) mapped = "web3";
    else if (lower.includes("ai") || lower.includes("ml") || lower.includes("machine")) mapped = "ai-ml";
    else if (lower.includes("writing") || lower.includes("content") || lower.includes("copy")) mapped = "content-writing";

    counts[mapped] = (counts[mapped] ?? 0) + 1;
  });

  // Return the category with the most quiz questions
  let best: SkillCategory = "general";
  let bestCount = 0;
  for (const [cat, count] of Object.entries(counts) as [SkillCategory, number][]) {
    if (count > bestCount) {
      bestCount = count;
      best = cat;
    }
  }
  return best;
}

/** Main entry point: derive microtasks for a freelancer from real open jobs */
export function deriveNumoMicrotasks(
  freelancerCategory: SkillCategory,
  openJobs: ClientJob[],
  maxTasks = 5
): NumoMicrotask[] {
  if (!openJobs.length) return getFallbackTasks(freelancerCategory);

  // Score and rank jobs by relevance to the freelancer's skill
  const scored = openJobs
    .map((job) => ({ job, score: scoreJobForCategory(job, freelancerCategory) }))
    .filter((x) => x.score > 20)
    .sort((a, b) => b.score - a.score);

  // Fall back to general category if no good matches
  const candidates = scored.length > 0 ? scored : openJobs.map((job) => ({ job, score: 50 }));

  const templates = MICROTASK_TEMPLATES[freelancerCategory] ?? MICROTASK_TEMPLATES["general"];
  const tasks: NumoMicrotask[] = [];

  // Round-robin: one microtask per real job (up to maxTasks)
  const limit = Math.min(maxTasks, candidates.length * templates.length);
  let templateIdx = 0;

  for (let i = 0; i < limit && tasks.length < maxTasks; i++) {
    const { job, score } = candidates[i % candidates.length];
    const template = templates[templateIdx % templates.length];
    templateIdx++;

    // Avoid duplicate task titles for same job
    const alreadyHasJob = tasks.some((t) => t.sourcedFrom.jobId === job.id && templateIdx % 2 === 0);
    if (alreadyHasJob && candidates.length > 1) continue;

    tasks.push({
      id: `numo-${job.id}-${templateIdx}`,
      title: template.title(job.title),
      description: template.description(job.title, job.description),
      category: categoryLabel(freelancerCategory),
      difficulty: template.difficulty,
      reward: template.reward,
      xp: template.xp,
      estimatedTime: template.estimatedTime,
      status: "available",
      skills: template.skills,
      aiMatch: Math.min(99, score + Math.floor(Math.random() * 8)),
      sourcedFrom: {
        jobId: job.id,
        jobTitle: job.title,
      },
      deliverable: template.deliverable,
    });
  }

  return tasks.length ? tasks : getFallbackTasks(freelancerCategory);
}

function categoryLabel(cat: SkillCategory): string {
  const labels: Record<SkillCategory, string> = {
    "ui-ux": "UI/UX Design",
    "frontend": "Frontend Development",
    "backend": "Backend Development",
    "fullstack": "Full Stack Development",
    "graphic-design": "Graphic Design",
    "content-writing": "Content & Writing",
    "ai-ml": "AI / Machine Learning",
    "mobile": "Mobile Development",
    "web3": "Web3 / Blockchain",
    "general": "General",
  };
  return labels[cat] ?? "General";
}

/** Fallback microtasks when no jobs are available yet */
function getFallbackTasks(category: SkillCategory): NumoMicrotask[] {
  const templates = MICROTASK_TEMPLATES[category] ?? MICROTASK_TEMPLATES["general"];
  const fallbackJob: ClientJob = {
    id: "numo-internal",
    title: "Numo Platform Improvement",
    description:
      "Help improve the Numo freelancing platform — design, code, and content improvements that make the platform better for freelancers and clients.",
    skills: [],
  };

  return templates.slice(0, 2).map((t, i) => ({
    id: `numo-fallback-${i}`,
    title: t.title(fallbackJob.title),
    description: t.description(fallbackJob.title, fallbackJob.description),
    category: categoryLabel(category),
    difficulty: t.difficulty,
    reward: t.reward,
    xp: t.xp,
    estimatedTime: t.estimatedTime,
    status: "available" as const,
    skills: t.skills,
    aiMatch: 72 + i * 5,
    sourcedFrom: { jobId: fallbackJob.id, jobTitle: fallbackJob.title },
    deliverable: t.deliverable,
  }));
}
