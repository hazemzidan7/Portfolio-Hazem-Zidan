import type { CaseStudy } from "@/data/types";

const caseStudy: CaseStudy = {
  overview:
    "EDUZAH CRM is the internal customer and sales system for EDUZAH. It started as a module inside the EDUZAH Platform and was later split into its own product with its own Firebase project.",
  problem:
    "Leads came from many sources — spreadsheets, forms and campaigns — in mixed Arabic and English formats. The sales team needed one place to clean them, assign them, follow up, and record payments, while management needed a reliable view of performance.",
  role:
    "Designed and built the product end to end: data model, interface, access rules, import pipeline and deployment.",
  sections: [
    {
      heading: "Architecture",
      body: [
        "A React single-page application built with Vite, backed by Firebase Authentication and Cloud Firestore. Feature areas are isolated in React contexts (customers, catalog, lead statuses, follow-ups, imports, accounting) so each module owns its state and data access.",
        "The data model separates a Customer from their Engagements, so one person can be interested in several programs over time without duplicated records.",
      ],
    },
    {
      heading: "Key engineering decisions",
      points: [
        "Smart Import Engine: parses spreadsheet files, normalizes Arabic text, cleans phone numbers and uses similarity matching to detect duplicates before anything is written.",
        "Lead distribution logic assigns incoming leads to sales staff instead of relying on manual hand-off.",
        "A business-unit program catalog drives which programs a lead can be linked to, so reports stay consistent.",
        "Safe deletion flows for customers and tracks, so related records are handled together.",
      ],
    },
    {
      heading: "Security",
      body: [
        "Access is enforced in Firestore Security Rules, not only in the interface. Admin, sales and accounting staff each get a narrowly defined set of reads and writes — for example, sales can only update the payment fields of an engagement.",
        "The first admin account is created through a one-time bootstrap flow that is disabled after use.",
      ],
    },
  ],
};

export default caseStudy;
