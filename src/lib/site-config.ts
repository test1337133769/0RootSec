export const siteConfig = {
  name: "0RootSec",
  legalName: "0RootSec Security Consulting [Legal Entity Placeholder]",
  slogan: "Offensive Security. Measurable Resilience.",
  description:
    "0RootSec is an offensive security consultancy specializing in Vulnerability Assessment and Penetration Testing (VAPT) for web applications, APIs, cloud infrastructure, mobile apps, and enterprise networks.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://0rootsec.example",
  emails: {
    info: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "0rootsec@gmail.com",
    security: "0rootsec@gmail.com",
    disclosure: "0rootsec@gmail.com",
    careers: "0rootsec@gmail.com",
    reports: "0rootsec@gmail.com",
  },
  // Configure real social URLs via environment variables before launch.
  // Empty values are rendered as unconfigured placeholders or omitted cleanly.
  socials: {
    github: process.env.NEXT_PUBLIC_SOCIAL_GITHUB || "",
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "https://www.linkedin.com/company/0rootsec",
    x: process.env.NEXT_PUBLIC_SOCIAL_X || "",
  },
  locationPlaceholder: "[City, Country — Configure before launch]",
  registrationPlaceholder: "[Company Registration Number — Configure before launch]",
} as const;

export const mainNavLinks = [
  { label: "Services", href: "/services" },
  { label: "Methodology", href: "/methodology" },
  { label: "Industries", href: "/industries" },
  { label: "Research", href: "/research" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
