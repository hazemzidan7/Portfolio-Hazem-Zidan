import type { Project, ProjectCategory, ProjectStatus } from "./types";
import crmCaseStudy from "@/content/projects/eduzah-crm";
import lmsCaseStudy from "@/content/projects/eduzah-lms";
import platformCaseStudy from "@/content/projects/eduzah-platform";
import eeluCaseStudy from "@/content/projects/eelu-reports";

/**
 * The single source of truth for projects.
 * Add a project by adding an object here — see docs/ADDING_PROJECTS.md.
 * Cards, the /projects page, detail pages and the sitemap update automatically.
 */
const projects: Project[] = [
  {
    id: "eduzah-crm",
    name: "EDUZAH CRM",
    slug: "eduzah-crm",
    summary:
      "Customer and sales system with lead import, assignment, follow-ups, payment tracking and role-based access.",
    description:
      "The internal CRM for EDUZAH. Sales staff import and clean leads, track each customer's engagements with programs, follow up and record payments. Management gets sales performance views and data export. Access for admin, sales and accounting roles is enforced in Firestore Security Rules.",
    category: "business-systems",
    technologies: ["React", "Firebase", "Cloud Firestore", "Vite", "SheetJS"],
    features: [
      "Customer and engagement management",
      "Spreadsheet import with Arabic normalization and duplicate detection",
      "Automatic lead distribution to sales staff",
      "Follow-ups and payment verification queue",
      "Management dashboard and sales performance views",
      "Data export",
      "Role-based access (admin, sales, accounting) enforced in Firestore rules",
      "Arabic and English interface; Google and SMS sign-in",
    ],
    githubUrl: "https://github.com/hazemzidan7/eduzah-crm",
    liveUrl: "https://eduzah-crm.vercel.app",
    status: "live",
    statusNote: "Sign-in required",
    visibility: "published",
    featured: true,
    order: 1,
    updatedAt: "2026-12-09",
    caseStudy: crmCaseStudy,
  },
  {
    id: "eduzah-lms",
    name: "EDUZAH LMS",
    slug: "eduzah-lms",
    summary:
      "Learning management system for courses, sessions, assignments, attendance and grading, with a public application flow.",
    description:
      "A learning management system for EDUZAH training programs. Instructors publish sessions and materials, review submissions and take attendance; students follow their progress; administrators manage courses, people and applications and see reports. Built on Next.js and Supabase with Row Level Security on every table.",
    category: "education",
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    features: [
      "Courses, sessions and downloadable materials",
      "Assignment submission, review and grading",
      "Attendance tracking and notifications",
      "Admin management of students, instructors and courses",
      "Reports with CSV export",
      "Nine-step public application form with admin review",
      "Row Level Security policies on all tables",
      "Arabic and English interface, light and dark themes",
    ],
    cover: {
      src: "/images/projects/eduzah-lms/cover.jpg",
      alt: "EDUZAH LMS public application form, step one of nine: personal information fields.",
    },
    githubUrl: "https://github.com/hazemzidan7/EDUZAH-LMS",
    liveUrl: "https://eduzah-lms.vercel.app",
    status: "live",
    statusNote: "Public application form",
    visibility: "published",
    featured: true,
    order: 2,
    updatedAt: "2026-06-28",
    caseStudy: lmsCaseStudy,
  },
  {
    id: "eduzah-platform",
    name: "EDUZAH Platform",
    slug: "eduzah-platform",
    summary:
      "EDUZAH's bilingual website and learning platform, with student, instructor, admin and accounting areas.",
    description:
      "The main EDUZAH product: a bilingual public website for programs and services, plus a learning platform with course viewer, exams, certificates and gamification. Staff use instructor, admin and accounting dashboards. Enrollments sync to Google Sheets and the CRM through Cloud Functions and Apps Script.",
    category: "education",
    technologies: ["React", "Firebase", "Cloud Functions", "Vite", "Google Apps Script"],
    features: [
      "Bilingual public site: courses, services, corporate training, hiring, news",
      "Student dashboard, course viewer, exams and certificates",
      "Points, levels and streaks",
      "Instructor, admin and accounting dashboards",
      "Excel import and export for accounting",
      "Enrollment sync to Google Sheets and the CRM",
      "UTM attribution for marketing campaigns",
    ],
    githubUrl: "https://github.com/hazemzidan7/Eduzah-Platform",
    liveUrl: "https://eduzah-platform.vercel.app",
    status: "live",
    visibility: "published",
    featured: true,
    order: 3,
    updatedAt: "2026-12-09",
    caseStudy: platformCaseStudy,
  },
  {
    id: "eduzah-internships",
    name: "EDUZAH Internships",
    slug: "eduzah-internships",
    summary:
      "Internship program management: applications, training sessions, submissions and attendance for interns.",
    description:
      "A deployment of the LMS codebase configured for EDUZAH's internship program. Candidates apply through a multi-step form; accepted interns follow sessions, submit work and are tracked by mentors. The application window is currently closed, so the public page shows a closed notice.",
    category: "education",
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    features: [
      "Multi-step internship application with admin review",
      "Sessions, materials and assignment submissions",
      "Attendance and progress tracking",
      "Open and closed application cycles",
    ],
    githubUrl: "https://github.com/hazemzidan7/eduzah_internships",
    liveUrl: "https://eduzah-internships.vercel.app",
    status: "live",
    statusNote: "Applications closed",
    visibility: "published",
    featured: true,
    order: 4,
    updatedAt: "2026-06-29",
  },
  {
    id: "eelu-reports",
    name: "EELU Maintenance Reports",
    slug: "eelu-reports",
    summary:
      "Maintenance-reporting platform with daily logs, weekly two-stage approval, compliance scoring and PDF export.",
    description:
      "A platform for university centers to log daily maintenance, submit weekly reports and approve them in two stages. Every permission rule lives in the database through Row Level Security, and user management runs in a serverless function.",
    category: "business-systems",
    technologies: ["JavaScript", "Supabase", "PostgreSQL", "Vercel Functions"],
    features: [
      "Daily maintenance logging per center",
      "Weekly submission with withdrawal window",
      "Two-stage approval with required return reasons",
      "Weekly compliance score per center",
      "PDF export matching the official form",
      "Role and center rules enforced with Row Level Security",
    ],
    cover: {
      src: "/images/projects/eelu-reports/cover.jpg",
      alt: "Sign-in screen of the EELU maintenance reports platform, in Arabic.",
    },
    githubUrl: "https://github.com/hazemzidan7/eelu-taqarir",
    liveUrl: "https://eelu-taqarir.vercel.app",
    status: "live",
    statusNote: "Sign-in required",
    visibility: "published",
    featured: false,
    order: 5,
    updatedAt: "2026-12-04",
    caseStudy: eeluCaseStudy,
  },
  {
    id: "course-landing-pages",
    name: "EDUZAH Course Landing Pages",
    slug: "course-landing-pages",
    summary:
      "Bilingual landing pages for EDUZAH programs with lead capture and payment-proof upload.",
    description:
      "Arabic and English landing pages for each EDUZAH program, built for paid-ad traffic. Each course page captures leads and accepts payment-proof uploads through server-side API routes. Includes a sitemap, robots rules and localized not-found pages.",
    category: "web",
    technologies: ["Next.js", "TypeScript", "Firebase Admin"],
    features: [
      "Arabic and English routes with correct language and direction",
      "Course catalog and per-course landing pages",
      "Lead capture through a server-side API route",
      "Payment-proof upload endpoint",
      "Sitemap and robots configuration",
    ],
    cover: {
      src: "/images/projects/course-landing-pages/cover.jpg",
      alt: "Arabic catalog page listing EDUZAH programs such as Back-End Web Development and Data Analysis.",
    },
    githubUrl: "https://github.com/hazemzidan7/course-landing-pages",
    liveUrl: "https://course-landing-pages.vercel.app",
    status: "live",
    visibility: "published",
    featured: false,
    order: 6,
    updatedAt: "2026-09-05",
  },
  {
    id: "programming-fundamentals-tasks",
    name: "Programming Fundamentals Tasks",
    slug: "programming-fundamentals-tasks",
    summary: "Timed online assessment used in programming fundamentals training.",
    description:
      "A lightweight timed quiz for students in programming fundamentals courses. Students enter their details and answer a fixed set of questions within a time limit. Built as static HTML, CSS and JavaScript.",
    category: "tools",
    technologies: ["HTML", "CSS", "JavaScript"],
    features: ["Timed assessment", "Student details before starting", "Static deployment"],
    cover: {
      src: "/images/projects/programming-fundamentals-tasks/cover.jpg",
      alt: "Start screen of the Programming Fundamentals timed assessment.",
    },
    githubUrl: "https://github.com/hazemzidan7/Programming-Fundamentals-Tasks",
    liveUrl: "https://programming-fundamentals-tasks.vercel.app",
    status: "live",
    visibility: "published",
    featured: false,
    order: 7,
    updatedAt: "2026-04-20",
  },
  {
    id: "hire-eduzah",
    name: "Hire EDUZAH",
    slug: "hire-eduzah",
    summary: "Hiring application form for EDUZAH with Supabase storage and admin review.",
    description:
      "A hiring form for EDUZAH positions with a separate admin page, Supabase storage and strict security headers. Draft: the Vercel URL redirects to hire.eduzah.com, which could not be verified during the review.",
    category: "business-systems",
    technologies: ["JavaScript", "Supabase", "Vercel Functions"],
    features: ["Multi-field hiring form", "Admin review page", "Security headers and CSP"],
    githubUrl: "https://github.com/hazemzidan7/Hire-Eduzah",
    status: "live",
    visibility: "draft",
    featured: false,
    order: 8,
    updatedAt: "2026-06-11",
  },
  {
    id: "training-coordinator",
    name: "Training Coordinator",
    slug: "training-coordinator",
    summary: "Day-by-day coordination tool for running several training programs.",
    description:
      "Draft: the live app shows real schedules and names, so it stays hidden until sanitized screenshots and a public description are ready. The repository is private.",
    category: "tools",
    technologies: ["JavaScript"],
    features: [],
    status: "private",
    visibility: "draft",
    featured: false,
    order: 9,
    updatedAt: "2026-12-10",
  },
];

export const categoryLabels: Record<ProjectCategory, string> = {
  "business-systems": "Business systems",
  education: "Education",
  web: "Web",
  tools: "Tools",
};

export const statusLabels: Record<ProjectStatus, string> = {
  live: "Live",
  "in-progress": "In progress",
  private: "Private",
  archived: "Archived",
};

/** Published projects, sorted by `order`. */
export function getProjects(): Project[] {
  return projects
    .filter((p) => p.visibility === "published")
    .sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(limit = 4): Project[] {
  return getProjects()
    .filter((p) => p.featured)
    .slice(0, limit);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

/** Categories that have at least one published project — drives the filter bar. */
export function getUsedCategories(): ProjectCategory[] {
  const used = new Set(getProjects().map((p) => p.category));
  return (Object.keys(categoryLabels) as ProjectCategory[]).filter((c) => used.has(c));
}

/** Development-time guard against duplicate ids or slugs. */
if (process.env.NODE_ENV !== "production") {
  const seen = new Set<string>();
  for (const p of projects) {
    for (const key of [`id:${p.id}`, `slug:${p.slug}`]) {
      if (seen.has(key)) throw new Error(`Duplicate project ${key}`);
      seen.add(key);
    }
  }
}
