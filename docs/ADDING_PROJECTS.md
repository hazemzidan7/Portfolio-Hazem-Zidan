# Adding a project

Every project on the site comes from one file: **`src/data/projects.ts`**.
Add an object there and the home page, `/projects`, the project's own page
(`/projects/<slug>`), the filters and `sitemap.xml` all update automatically.
You never edit a component to add a project.

## The five steps

1. **Add images** (optional) to `public/images/projects/<slug>/`
2. **Add a project object** to the `projects` array in `src/data/projects.ts`
3. **Add the GitHub and live links** — only after you open them and see them work
4. **Write a short summary** (cards) and a description (project page)
5. **Set `visibility: "published"`** — while it is `"draft"`, the project is invisible everywhere

Then run `npm run check` (typecheck + lint + build). If it passes, the project is ready.

## Real example

Say you finish a project called **EDUZAH Attendance** at
`https://github.com/hazemzidan7/eduzah-attendance`, deployed at
`https://eduzah-attendance.vercel.app`.

### 1. Images

```
public/images/projects/eduzah-attendance/cover.jpg      ← required for a picture on the card
public/images/projects/eduzah-attendance/scan.jpg       ← optional gallery image
```

- Use **1440 × 900** (16:10) screenshots. JPG at ~80% quality is plenty — Next.js
  converts to AVIF/WebP and resizes automatically.
- **Only demo data.** No real names, phone numbers, emails, faces, grades or payments.
  If you can't get a clean screenshot, leave `cover` out: the card shows a designed
  "no screenshot yet" placeholder instead.

### 2–5. The project object

Open `src/data/projects.ts` and add this inside the `projects` array:

```ts
{
  id: "eduzah-attendance",               // unique, never reused
  name: "EDUZAH Attendance",
  slug: "eduzah-attendance",             // → /projects/eduzah-attendance
  summary:
    "QR-based attendance for training sessions, with per-course reports.",   // ≤ ~140 chars, shown on cards
  description:
    "Instructors open a session and show a QR code; students scan it to check in. Attendance is stored per course and exported as CSV for the operations team.",
  category: "education",                 // "business-systems" | "education" | "web" | "tools"
  technologies: ["Next.js", "TypeScript", "Supabase"],   // first four appear on cards
  features: [
    "QR check-in per session",
    "Per-course attendance reports",
    "CSV export",
  ],
  cover: {
    src: "/images/projects/eduzah-attendance/cover.jpg",
    alt: "Instructor view showing a session QR code and a list of checked-in students (demo data).",
  },
  gallery: [
    { src: "/images/projects/eduzah-attendance/scan.jpg", alt: "Student check-in screen after scanning." },
  ],
  githubUrl: "https://github.com/hazemzidan7/eduzah-attendance",
  liveUrl: "https://eduzah-attendance.vercel.app",
  status: "live",                        // "live" | "in-progress" | "private" | "archived"
  statusNote: "Sign-in required",        // optional short note next to the status
  visibility: "published",               // "draft" hides it everywhere
  featured: false,                       // true → eligible for the four home-page cards
  order: 9,                              // lower = earlier
  updatedAt: "2027-01-15",               // YYYY-MM-DD
},
```

That's it. Run `npm run dev`, open `http://localhost:3000/projects`, and the new card is there.

## Optional: a case study

Important projects can have a longer write-up. Create
`src/content/projects/eduzah-attendance.ts`:

```ts
import type { CaseStudy } from "@/data/types";

const caseStudy: CaseStudy = {
  overview: "What it is and who uses it, in one or two sentences.",
  problem: "The business problem it solves.",
  role: "What you personally did.",
  sections: [
    { heading: "Architecture", body: ["One paragraph per idea."] },
    { heading: "Key decisions", points: ["A decision and why", "Another one"] },
    { heading: "Security", body: ["How access is controlled."] },
  ],
};

export default caseStudy;
```

Then import it at the top of `src/data/projects.ts` and add `caseStudy` to the project:

```ts
import attendanceCaseStudy from "@/content/projects/eduzah-attendance";
// …
caseStudy: attendanceCaseStudy,
```

Cards with a case study say **"Read case study"** instead of **"View project"**.

## Home page selection

The home page shows the first **four** projects with `featured: true`, sorted by `order`.
To swap one out, set `featured: false` on the old one and `featured: true` on the new one,
and adjust `order`.

## Rules worth keeping

- **Verify before you link.** Open the live URL in a private window. If it doesn't load,
  leave `liveUrl` out.
- **Describe only what exists.** Every item in `features` should be something you can
  show in the running app or the code.
- **No invented numbers.** No user counts, revenue or performance figures unless you can
  prove them.
- **Private repos:** leave `githubUrl` out and use `status: "private"`.
- **Unsure? Use `visibility: "draft"`.** The project stays in the file but is not
  published, not in the sitemap, and its page returns 404.

## Other content

| What | File |
| --- | --- |
| Name, intro, email, GitHub, LinkedIn | `src/data/site.ts` |
| Experience | `src/data/experience.ts` |
| Skills | `src/data/skills.ts` |
| Education | `src/data/education.ts` |
| Headline numbers, certificates | `src/data/credentials.ts` |

To show LinkedIn, set `linkedin` in `src/data/site.ts` to the full profile URL — the hero
and contact section pick it up automatically.
