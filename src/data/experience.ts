import type { ExperienceItem } from "./types";

/** Professional experience, most recent first. Confirmed by Hazem. */
export const experience: ExperienceItem[] = [
  {
    role: "Head of Technology",
    organization: "EDUZAH",
    period: "Present",
    location: "Upper Egypt",
    current: true,
    summary:
      "Responsible for the technical side of an education and training company in Upper Egypt: I design, build and run the software the company operates on.",
    highlights: [
      "Designed and built the EDUZAH Platform, CRM, LMS, internship system and course landing pages",
      "Turned day-to-day operations — enrollment, sales, accounting, training — into internal systems",
      "Run technology training programs and teach courses",
    ],
  },
  {
    role: "IT Technical Support Specialist",
    organization: "Egyptian E-Learning University (EELU)",
    period: "2023 — Present",
    location: "Sohag, Egypt",
    current: true,
    summary: "Technical support, network and IT operations for faculty, staff and students.",
    highlights: [
      "Diagnose and resolve technical, network and software issues for faculty, staff and 10,000+ students",
      "Manage and maintain the university LAN, including switches, routers and access points",
      "Install, configure and maintain hardware and software across university labs and offices",
      "Document technical solutions, system configurations and improvement proposals",
      "Lead IT onboarding for new staff, reducing setup time by 40%",
      "Built the Taqarir maintenance-reporting platform used by university centers",
    ],
  },
  {
    role: "Full-Stack Web Developer & Instructor",
    organization: "HZ Dot",
    period: "2021 — 2023",
    location: "Egypt",
    summary: "Built web applications for clients and taught full-stack web development.",
    highlights: [
      "Built full-stack web applications with Node.js, SQL and modern frontend technologies",
      "Designed RESTful APIs and database schemas for client projects",
      "Worked with UI/UX designers and stakeholders in agile development cycles",
      "Trained 250+ students in full-stack web development",
      "Mentored junior developers, ran code reviews and set technical standards",
    ],
  },
  {
    role: "Front-End Designer & Instructor",
    organization: "Altarik",
    period: "2020 — 2023",
    location: "Remote · Qatar",
    summary: "Designed responsive interfaces and taught web design in structured online programs.",
    highlights: [
      "Taught web design and development to 500+ students",
      "Delivered 50+ production-ready web projects within 18 months",
      "Built fully responsive interfaces with HTML, CSS, JavaScript and Bootstrap",
      "Ensured cross-browser compatibility and performance for every delivery",
      "Wrote curriculum materials, exercises and assessments",
    ],
  },
];
