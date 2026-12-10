import type { CaseStudy } from "@/data/types";

const caseStudy: CaseStudy = {
  overview:
    "EDUZAH LMS is a learning management system for running EDUZAH training programs: courses, sessions, materials, assignments, attendance and grading, plus a public application flow for new trainees.",
  problem:
    "Training programs were coordinated through scattered files and messaging groups. Instructors needed one place to publish sessions and grade work, students needed a clear view of their progress, and administrators needed reports across courses.",
  role:
    "Built the application end to end: database schema and access policies, server actions, dashboards for each role, and the public application form.",
  sections: [
    {
      heading: "Architecture",
      body: [
        "Next.js App Router with TypeScript and Tailwind CSS. Data and authentication run on Supabase (PostgreSQL). Mutations go through typed server actions grouped by domain — applications, attendance, courses, sessions, submissions and users.",
        "The schema covers profiles, courses, course instructors, enrollments, sessions, materials, submissions, attendance and notifications.",
      ],
    },
    {
      heading: "Security",
      body: [
        "Row Level Security is enabled on every table, with policies that scope what students, instructors and admins can read and change at the database level.",
      ],
    },
    {
      heading: "Product details",
      points: [
        "A nine-step application form with validation, followed by an admin review screen.",
        "Role-based dashboards and reports across courses, students and instructors, with CSV export.",
        "Arabic and English interface, light and dark themes, and a full password-reset flow.",
      ],
    },
  ],
};

export default caseStudy;
