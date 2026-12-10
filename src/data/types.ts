/**
 * Shared content types for the portfolio.
 * All site content lives in `src/data` and `src/content` — components only read it.
 */

export type ProjectStatus = "live" | "in-progress" | "private" | "archived";
export type ProjectVisibility = "published" | "draft";
export type ProjectCategory = "business-systems" | "education" | "web" | "tools";

export interface ProjectImage {
  /** Path under /public, e.g. "/images/projects/eduzah-crm/cover.jpg" */
  src: string;
  /** Describe what the screenshot shows. Required for accessibility. */
  alt: string;
}

export interface CaseStudySection {
  heading: string;
  /** Short paragraphs. Keep each one focused on a single idea. */
  body?: string[];
  /** Optional bullet list rendered after the paragraphs. */
  points?: string[];
}

export interface CaseStudy {
  /** One or two sentences: what the product is and who it serves. */
  overview: string;
  /** The business problem the product solves. */
  problem: string;
  /** What Hazem personally did on the project. */
  role: string;
  /** Free-form sections: architecture, decisions, security, challenges… */
  sections: CaseStudySection[];
}

export interface Project {
  /** Stable unique id. Never reuse an id. */
  id: string;
  name: string;
  /** URL segment: /projects/<slug>. Lowercase, hyphen-separated. */
  slug: string;
  /** One sentence for cards (max ~140 characters). */
  summary: string;
  /** Two to four sentences for the project page intro. */
  description: string;
  category: ProjectCategory;
  /** Main technologies, most important first. Cards show the first four. */
  technologies: string[];
  /** Verified, implemented capabilities only. */
  features: string[];
  /** Omit when there is no safe, real screenshot — a designed placeholder is shown. */
  cover?: ProjectImage;
  gallery?: ProjectImage[];
  githubUrl?: string;
  /** Only set after checking the URL actually loads. */
  liveUrl?: string;
  status: ProjectStatus;
  /** Optional clarification shown next to the status, e.g. "Applications closed". */
  statusNote?: string;
  visibility: ProjectVisibility;
  featured: boolean;
  /** Lower numbers appear first. */
  order: number;
  /** ISO date (YYYY-MM-DD) of the last meaningful update. */
  updatedAt: string;
  caseStudy?: CaseStudy;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  /** e.g. "Sohag, Egypt" or "Remote · Qatar" */
  location?: string;
  current?: boolean;
  summary: string;
  highlights: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}

export interface Highlight {
  /** Short figure, e.g. "750+" */
  value: string;
  label: string;
}

export interface EducationItem {
  qualification: string;
  institution?: string;
  period?: string;
  note?: string;
}
