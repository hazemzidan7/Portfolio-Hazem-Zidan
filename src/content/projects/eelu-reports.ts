import type { CaseStudy } from "@/data/types";

const caseStudy: CaseStudy = {
  overview:
    "Taqarir (Reports) is a maintenance-reporting platform for university centers. Engineers log daily maintenance items, submit a weekly report, and supervisors approve it in two stages.",
  problem:
    "Daily maintenance forms were filled and collected on paper, which made it hard to see which centers were up to date and slow to approve weekly reports.",
  role: "Designed and built the full product: interface, database, access rules and serverless user management.",
  sections: [
    {
      heading: "Architecture",
      body: [
        "A single-file web interface with no build step, backed by Supabase for authentication and data. User management runs in a Vercel serverless function so the service key never reaches the browser.",
      ],
    },
    {
      heading: "Rules enforced in the database",
      points: [
        "Row Level Security and database functions: an engineer can only see and edit their own center, and only while the report is open or returned.",
        "Two-stage approval — supervisor, then system administrator. Returning a report requires a written reason.",
        "Users cannot change their own role or center.",
        "A weekly compliance score per center, and PDF export that matches the official paper form.",
      ],
    },
  ],
};

export default caseStudy;
