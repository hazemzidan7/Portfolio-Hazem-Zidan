import type { SkillGroup } from "./types";

/**
 * Only list technologies backed by real work or projects in this portfolio.
 * No levels or percentages — the projects are the evidence.
 */
export const skills: SkillGroup[] = [
  {
    label: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Vite"],
  },
  {
    label: "Backend",
    items: ["Node.js", "REST APIs", "Firebase Cloud Functions", "Serverless functions", "Google Apps Script"],
  },
  {
    label: "Data",
    items: ["PostgreSQL", "Supabase", "Cloud Firestore", "Row Level Security", "Firestore Security Rules"],
  },
  {
    label: "Design",
    items: ["UI/UX design", "Figma", "Responsive design", "Bilingual (RTL) interfaces"],
  },
  {
    label: "Engineering",
    items: ["Git & GitHub", "Vercel", "Role-based access control", "Data import pipelines"],
  },
  {
    label: "AI-assisted development",
    items: ["Claude", "ChatGPT", "Gemini", "AI-assisted workflows"],
  },
];
