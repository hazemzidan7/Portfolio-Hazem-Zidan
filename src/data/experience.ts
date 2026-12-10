import type { ExperienceItem } from "./types";

/**
 * Professional experience, most recent first.
 * Roles, organizations and periods come from the previous version of this site.
 * Add a start year to EDUZAH and confirm the other periods before publishing changes.
 */
export const experience: ExperienceItem[] = [
  {
    role: "Founder & CEO",
    organization: "EDUZAH",
    period: "Present",
    current: true,
    summary:
      "Founded an education and training company in Upper Egypt. Lead the company and build the software it runs on.",
    highlights: [
      "Designed and built the EDUZAH Platform, CRM, LMS and course landing pages",
      "Run technology training programs and teach courses",
      "Turn day-to-day operations — enrollment, sales, accounting — into internal systems",
    ],
  },
  {
    role: "IT Technical Support Specialist",
    organization: "Egyptian E-Learning University (EELU)",
    period: "2023 — Present",
    current: true,
    summary:
      "Technical support and IT operations for faculty, staff and students.",
    highlights: [
      "Resolve hardware, software and network issues across labs and offices",
      "Maintain the local network and lab equipment",
      "Built a maintenance-reporting platform for university centers",
    ],
  },
  {
    role: "Full-Stack Web Developer & Instructor",
    organization: "HZ Dot",
    period: "2021 — 2023",
    summary: "Built web applications for clients and taught full-stack web development.",
    highlights: [
      "Built applications with Node.js, SQL and modern frontend tools",
      "Designed REST APIs and database schemas",
      "Mentored students and junior developers",
    ],
  },
  {
    role: "Front-End Designer & Instructor",
    organization: "Altarik (remote, Qatar)",
    period: "2020 — 2023",
    summary: "Designed responsive interfaces and taught web design in online programs.",
    highlights: [
      "Built responsive interfaces with HTML, CSS, JavaScript and Bootstrap",
      "Prepared course material, exercises and assessments",
    ],
  },
];
