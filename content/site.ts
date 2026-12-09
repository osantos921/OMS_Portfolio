// Site-wide facts. Edit here; every page reads from this file.

export const site = {
  name: "Oscar Santos",
  legalName: "Oscar Musa Santos Jr.",
  nickname: "JayR",
  jobTitle: "Senior Software Engineer II",
  title: "Senior .NET engineer and full-stack TypeScript developer",
  description:
    "Senior .NET engineer with 11+ years across Opus Fund Services, banking and telecom. Independently, I design and ship full-stack products for Philippine businesses: logistics, schools, hiring and retail.",
  // TODO: replace with your real public contact address before launch.
  email: "you@example.com",
  links: {
    // TODO: replace with your LinkedIn profile URL.
    linkedin: "https://www.linkedin.com/in/your-handle",
    github: "https://github.com/osantos921",
    source: "https://github.com/osantos921/OMS_Portfolio",
  },
  // Drop the PDF at public/cv/oscar-santos-cv.pdf (see public/cv/README.txt).
  // Enhanced and cropped from the owner's photo; metadata stripped.
  photo: "/images/profile.jpg",
  cvPath: "/cv/oscar-santos-cv.pdf",
  location: "Caloocan City, Metro Manila, Philippines",
  availability: "Open to Tech Lead and senior full-stack roles, remote or Metro Manila.",
  knowsAbout: [
    "C#",
    ".NET",
    "VB.NET",
    "Entity Framework",
    "SQL Server",
    "PostgreSQL",
    "Row-level security",
    "TypeScript",
    "React",
    "Supabase",
    "Multi-tenant SaaS",
    "WPF",
  ],
  // Shown in the footer. Bump when content changes.
  lastUpdated: "2026-12-09",
} as const;

/** True while a URL is still one of the TODO placeholders above. */
export const isPlaceholderUrl = (url: string) => url.includes("your-handle");
