import type { Certification, Highlight } from "./types";

/** Headline figures shown in the About section. Confirmed by Hazem — only add verifiable numbers. */
export const highlights: Highlight[] = [
  { value: "750+", label: "Students trained in web development and networking" },
  { value: "50+", label: "Web projects delivered" },
  { value: "~4 yrs", label: "Frontend development experience" },
  { value: "1st", label: "Ranked first in faculty" },
];

/** Certificates and diplomas, most recent first. */
export const certifications: Certification[] = [
  { name: "Web Development Diploma", issuer: "National Telecommunication Institute (NTI)", year: "2022" },
  { name: "Networking Diploma", issuer: "National Telecommunication Institute (NTI)", year: "2022" },
  { name: "Cybersecurity Diploma", issuer: "National Telecommunication Institute (NTI)", year: "2022" },
  { name: "Full Stack Development Training", issuer: "Information Technology Institute (ITI)", year: "2021" },
  { name: "Network & Operating Systems", issuer: "Egyptian E-Learning University (EELU)", year: "2021" },
  { name: "Digital Markets Forum", issuer: "Digital Markets Egypt", year: "2021" },
  { name: "Digital Banking & Technology", issuer: "Banque Misr", year: "2020" },
];
