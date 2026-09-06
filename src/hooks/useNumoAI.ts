import { useMemo } from "react";
import { useJobs } from "@/hooks/useJobs";
import {
  deriveNumoMicrotasks,
  detectSkillCategory,
  type SkillCategory,
  type NumoMicrotask,
  type ClientJob,
} from "@/lib/numoAI";

const SKILL_STORAGE_KEY = "numo_skill_category";
const COMPLETED_TASKS_KEY = "numo_completed_tasks";

/** Persist the freelancer's detected skill category after assessment */
export function saveSkillCategory(category: SkillCategory) {
  sessionStorage.setItem(SKILL_STORAGE_KEY, category);
}

/** Read back the persisted skill category */
export function loadSkillCategory(): SkillCategory {
  return (sessionStorage.getItem(SKILL_STORAGE_KEY) as SkillCategory) ?? "general";
}

/** Persist a completed task id */
export function markTaskComplete(taskId: string) {
  const existing = loadCompletedTasks();
  const updated = Array.from(new Set([...existing, taskId]));
  sessionStorage.setItem(COMPLETED_TASKS_KEY, JSON.stringify(updated));
}

export function loadCompletedTasks(): string[] {
  try {
    return JSON.parse(sessionStorage.getItem(COMPLETED_TASKS_KEY) ?? "[]");
  } catch {
    return [];
  }
}

/**
 * Main hook — returns NUMO AI-derived microtasks for the current freelancer.
 * Tasks are sourced from real open client jobs on the platform.
 */
export function useNumoAI(overrideCategory?: SkillCategory) {
  const { data: dbJobs, isLoading } = useJobs();

  const category: SkillCategory = overrideCategory ?? loadSkillCategory();

  // Normalise DB jobs + FEATURED_JOBS fallback into ClientJob shape
  const openJobs: ClientJob[] = useMemo(() => {
    const FEATURED: ClientJob[] = [
      {
        id: "f1",
        title: "Senior AI Engineer for Generative Video Startup",
        description:
          "We are scaling our text-to-video model and need an expert in Python and PyTorch. You will be optimizing inference times and implementing new latent diffusion techniques.",
        skills: ["Python", "PyTorch", "AI/ML", "C++"],
      },
      {
        id: "f2",
        title: "Modern SaaS Dashboard Redesign (Figma to React)",
        description:
          "Looking for a UI/UX-focused developer to overhaul our B2B dashboard. We have the designs in Figma; implement them with pixel-perfection using Tailwind CSS and Framer Motion.",
        skills: ["React", "Tailwind CSS", "Figma", "Framer Motion"],
      },
      {
        id: "f3",
        title: "Full-stack Web3 Developer for NFT Marketplace",
        description:
          "Build a high-performance marketplace on Polygon. Must have deep experience with Solidity, Hardhat, and Wagmi. Leading smart contract development and frontend integration.",
        skills: ["Solidity", "TypeScript", "Ethers.js", "Web3"],
      },
      {
        id: "f4",
        title: "Mobile App Developer (React Native / Expo)",
        description:
          "Launching a fitness tracking app with real-time biometric integration. Need BLE connections and complex charting.",
        skills: ["React Native", "Expo", "BLE", "Node.js"],
      },
      {
        id: "f5",
        title: "Brand Identity & Design System for AI Brand",
        description:
          "Complete visual identity for a new AI-first company: logo, color palette, typography, and a comprehensive design system for web and mobile.",
        skills: ["Logo Design", "Branding", "Figma", "Design System"],
      },
    ];

    const db: ClientJob[] = (dbJobs ?? []).map((j: any) => ({
      id: j.id,
      title: j.title,
      description: j.description,
      skills: j.skills ?? [],
      budget_type: j.budget_type,
      budget_min: j.budget_min,
      budget_max: j.budget_max,
    }));

    return db.length > 0 ? [...db, ...FEATURED] : FEATURED;
  }, [dbJobs]);

  const tasks: NumoMicrotask[] = useMemo(
    () => deriveNumoMicrotasks(category, openJobs, 6),
    [category, openJobs]
  );

  // Overlay completed status from session storage
  const completedIds = loadCompletedTasks();
  const tasksWithStatus: NumoMicrotask[] = tasks.map((t) =>
    completedIds.includes(t.id) ? { ...t, status: "completed" } : t
  );

  return {
    tasks: tasksWithStatus,
    category,
    isLoading,
    completedCount: tasksWithStatus.filter((t) => t.status === "completed").length,
    availableCount: tasksWithStatus.filter((t) => t.status === "available").length,
    totalEarned: tasksWithStatus
      .filter((t) => t.status === "completed")
      .reduce((sum, t) => sum + t.reward, 0),
    totalXP: tasksWithStatus
      .filter((t) => t.status === "completed")
      .reduce((sum, t) => sum + t.xp, 0),
  };
}

/** Detect and save skill category from SkillAssessment quiz data */
export function useDetectAndSaveCategory(
  questionCategories: string[],
  selectedAnswers: number[]
): SkillCategory {
  const category = detectSkillCategory(questionCategories, selectedAnswers);
  saveSkillCategory(category);
  return category;
}
