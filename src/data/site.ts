/**
 * Identity, contact links and SEO defaults.
 * Only verified links belong here. Leave a value `undefined` instead of guessing.
 */
export const site = {
  name: "Hazem Zidan",
  role: "Software Developer & Product Engineer",
  url: "https://portfolio-hazem-zidan.vercel.app",
  description:
    "Hazem Zidan is a software developer and product engineer from Egypt. He builds web applications, business systems and education platforms, and leads technology at an education and training company.",
  intro:
    "I build digital products, web applications and business systems — with care for engineering quality, usability and real-world impact.",
  location: "Egypt",
  rotatingRoles: [
    "Software Developer",
    "Product Engineer",
    "Full-Stack Developer",
    "Frontend Engineer",
  ],
  email: "hazemzidan833@gmail.com",
  /** Shown in the contact section. Use international format. */
  phone: "+20 115 841 4114",
  github: "https://github.com/hazemzidan7",
  /**
   * LinkedIn is not shown until the profile URL is confirmed.
   * Set it to the full profile URL to show it everywhere automatically.
   */
  linkedin: "https://www.linkedin.com/in/hazem-ragab7" as string | undefined,
} as const;

export const navigation = [
  { label: "Home", href: "/#top", section: "top" },
  { label: "Projects", href: "/#projects", section: "projects" },
  { label: "About", href: "/#about", section: "about" },
  { label: "Experience", href: "/#experience", section: "experience" },
  { label: "Contact", href: "/#contact", section: "contact" },
] as const;
