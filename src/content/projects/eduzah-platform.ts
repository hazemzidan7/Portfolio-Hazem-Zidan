import type { CaseStudy } from "@/data/types";

const caseStudy: CaseStudy = {
  overview:
    "The EDUZAH Platform is the company's main website and learning platform. It combines a bilingual public site with student, instructor, admin and accounting areas.",
  problem:
    "EDUZAH needed a single product that could market its programs, take enrollments, deliver course content, and give the team tools to manage students and finances — without stitching together many third-party services.",
  role:
    "Product design and full-stack development: public site, dashboards, data model, Firebase backend and integrations.",
  sections: [
    {
      heading: "Architecture",
      body: [
        "A React application built with Vite and React Router, backed by Firebase Authentication, Cloud Firestore and Cloud Functions. Google Apps Script web apps and a Cloud Function sync enrollments and new students to Google Sheets for the operations team.",
      ],
    },
    {
      heading: "What the platform includes",
      points: [
        "Public pages for courses, services, corporate training, hiring, consultations, news and the team, plus a learning-path quiz.",
        "Student area with a course viewer, exams and certificates, and a gamification layer with points, levels and streaks.",
        "Instructor and admin dashboards, and an accounting module with Excel import and export.",
        "Enrollment requests that flow into the CRM, with UTM attribution for marketing campaigns.",
      ],
    },
    {
      heading: "Security",
      body: [
        "Sensitive operations — creating admin accounts and password-reset codes — run in Cloud Functions with the Admin SDK instead of in the browser. Reset codes are hashed before storage.",
      ],
    },
  ],
};

export default caseStudy;
