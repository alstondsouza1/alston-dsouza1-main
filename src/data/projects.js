// Single source of truth for project content. Consumed by the Projects
// section on the home page and by the /projects/[slug] detail pages.
//
// `highlights` is intentionally empty for now — it renders as a bulleted
// "What I built" list on the detail page when filled in. Left blank rather
// than padded with invented specifics.
export const projects = [
  {
    slug: "tailor-that-resume",
    title: "Tailor That Resume",
    description:
      "An AI resume tailoring platform for managing resumes, job posts, applications, and tailored exports. Built with Next.js, TypeScript, PostgreSQL, Prisma, Tailwind CSS, Anthropic Claude, Apify, MCP, and Zod, with ATS keyword extraction, match scoring, authentication, secure API credentials, and application tracking.",
    tags: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Anthropic API",
      "Apify",
      "MCP",
      "Zod",
    ],
    github: "",
    project_site: "",
    note: "In active development — private repo. Happy to walk through the code or give a demo on request.",
    highlights: [],
  },
  {
    slug: "running-start-support-portal",
    title: "Running Start Support Portal",
    description:
      "A student support portal for searchable FAQs, category navigation, and admin content management. Built with React, Node.js, Express, MySQL, and JWT authentication to make Running Start resources easier to find and maintain.",
    tags: ["React", "Node.js", "Express", "MySQL", "JWT"],
    github: "https://github.com/alstondsouza1/Running-start-digital-support",
    project_site: "https://running-start-portal.vercel.app/",
    highlights: [],
  },
  {
    slug: "salamander-tracker",
    title: "Salamander Tracker",
    description:
      "An ecological video-processing pipeline for frame analysis and salamander centroid tracking. It connects a React frontend, Node.js backend, Java video processor, JavaCV, and Docker workflow to turn raw research footage into structured tracking data.",
    tags: ["React", "Node.js", "Java", "Docker", "JavaCV"],
    github: "https://github.com/alstondsouza1/salamander-project",
    project_site: "",
    highlights: [],
  },
  {
    slug: "ticket-assistant-rag-app",
    title: "Ticket Assistant RAG App",
    description:
      "A RAG chatbot for retrieving internal ticket and workflow information faster. Built with Python, REST APIs, Azure OpenAI, and structured retrieval logic to improve answer relevance and reduce repeated manual lookup.",
    tags: ["Python", "REST APIs", "Azure OpenAI", "RAG"],
    github: "",
    project_site: "",
    note: "Built during my PACCAR Parts internship — internal codebase, so the source is not public.",
    highlights: [],
  },
  {
    slug: "rate-my-course",
    title: "RateMyCourse",
    description:
      "A web app for browsing, reviewing, and discovering golf courses across the United States. Built with React, Vite, Tailwind CSS, Firebase authentication, Firebase data storage, and Vercel to help users compare courses before visiting.",
    tags: ["React", "Vite", "Tailwind", "Firebase", "Vercel"],
    github: "https://github.com/alstondsouza1/rate-my-course",
    project_site: "https://rate-my-course1.vercel.app/",
    highlights: [],
  },
  {
    slug: "green-or-not",
    title: "Green or Not",
    description:
      "A sustainability tool that analyzes Amazon products and generates a green score. Built with Next.js, Tailwind CSS, Axios, Cheerio, and product-detail parsing logic to help users quickly evaluate eco-friendly signals, keywords, and certifications.",
    tags: ["Next.js", "Tailwind", "Axios", "Cheerio"],
    github: "https://github.com/alstondsouza1/green-or-not",
    project_site: "https://green-or-not2.vercel.app/",
    highlights: [],
  },
];

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}
