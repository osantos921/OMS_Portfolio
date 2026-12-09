// Site-wide facts. Edit here; every page reads from this file.

export const site = {
  name: "Oscar Santos",
  legalName: "Oscar Musa Santos Jr.",
  nickname: "JayR",
  jobTitle: "Senior Software Engineer II",
  title: "Senior .NET engineer and full-stack TypeScript developer",
  description:
    "Senior .NET engineer, 11+ years in hedge-fund administration, banking and telecom. On the side, full-stack TypeScript products for Philippine businesses.",
  // TODO: replace with your real public contact address before launch.
  email: "you@example.com",
  links: {
    // TODO: replace with your LinkedIn profile URL.
    linkedin: "https://www.linkedin.com/in/your-handle",
    // TODO: replace with your GitHub profile URL.
    github: "https://github.com/your-handle",
    // TODO: replace with this portfolio's public repository URL.
    source: "https://github.com/your-handle/portfolio",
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
