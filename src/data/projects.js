// Single source of truth for project content in the Projects section.
export const projects = [
  {
    id: "tailor-that-resume",
    categories: ["engineering"],
    date: "Jun 2026 – Present",
    title: "Tailor That Resume",
    description:
      "An AI-powered platform that helps job seekers tailor resumes, discover opportunities, and track applications.",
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
    projectType: "Private project · active development",
  },
  {
    id: "running-start-support-portal",
    categories: ["engineering"],
    date: "Jun 2026",
    title: "Running Start Support Portal",
    description:
      "A full-stack student support platform developed with a four-person engineering team and college stakeholders.",
    tags: [
      "React",
      "Vite",
      "Material UI",
      "React Router",
      "Node.js",
      "Express",
      "MySQL",
      "JWT",
    ],
    github: "https://github.com/alstondsouza1/Running-start-digital-support",
    project_site: "https://running-start-portal.vercel.app/",
    projectType: "Four-person capstone team",
    image: {
      src: "/images/projects/running-start-support-portal.webp",
      alt: "Screenshot of the Running Start Digital Portal homepage with current and future student FAQ entry points",
      width: 1425,
      height: 1095,
      caption:
        "Screenshot from the student team’s public demo. The project documentation states this is not an official Green River College website.",
    },
  },
  {
    id: "salamander-tracker",
    categories: ["engineering"],
    date: "Jun 2024",
    title: "Salamander Tracker",
    description:
      "A computer vision application that analyzes video frames and tracks salamander movement.",
    tags: [
      "Next.js",
      "Node.js",
      "Express",
      "Java",
      "JavaCV",
      "Docker",
      "REST API",
    ],
    github: "https://github.com/alstondsouza1/salamander-project",
    project_site: "",
    projectType: "Computer vision project",
    image: {
      src: "/images/projects/salamander-tracker-preview.webp",
      alt: "Existing project screenshot comparing an original frame and a thresholded frame with centroid markers; the depicted footage is not identified as a salamander",
      width: 1462,
      height: 822,
      caption:
        "Existing screenshot from the public project repository. The displayed footage is not identified as a salamander.",
    },
  },
  {
    id: "ticket-assistant-rag",
    categories: ["engineering", "operations"],
    experienceId: "paccar-it-operations-intern",
    title: "Ticket Assistant RAG App",
    description:
      "An internal AI-powered retrieval assistant for ticket and workflow information, developed with Python, REST APIs, and Azure OpenAI during my PACCAR Parts internship.",
    tags: ["Python", "REST APIs", "Azure OpenAI", "RAG"],
    github: "",
    project_site: "",
    note: "Employer project; source and internal interfaces are not public. The 700+ figure refers to enterprise systems supported during the internship, not verified chatbot users.",
    projectType: "Employer project · confidential",
  },
  {
    id: "rate-my-course",
    categories: ["engineering"],
    title: "RateMyCourse",
    description:
      "A golf-course discovery and review app with state-based browsing, course pages, and moderated reviews.",
    tags: ["React", "Vite", "Tailwind", "Firebase", "Vercel"],
    github: "https://github.com/alstondsouza1/rate-my-course",
    project_site: "https://rate-my-course1.vercel.app/",
    image: {
      src: "/images/projects/rate-my-course.webp",
      alt: "Screenshot of the RateMyCourse homepage with course search and U.S. state browsing",
      width: 1425,
      height: 1050,
    },
  },
  {
    id: "green-or-not",
    categories: ["engineering"],
    title: "Green or Not",
    description:
      "A product-page checker that extracts sustainability-related keywords and labels, then applies a simple point-based score.",
    tags: ["Next.js", "Tailwind", "Axios", "Cheerio"],
    github: "https://github.com/alstondsouza1/green-or-not",
    project_site: "https://green-or-not2.vercel.app/",
    image: {
      src: "/images/projects/green-or-not.webp",
      alt: "Screenshot of Green or Not showing its product URL analysis form",
      width: 1440,
      height: 1050,
    },
  },
];

export const featuredProjectIds = [
  "tailor-that-resume",
  "running-start-support-portal",
  "salamander-tracker",
];
export const featuredProjects = featuredProjectIds
  .map((id) => projects.find((project) => project.id === id))
  .filter(Boolean);
export const additionalProjects = projects.filter(
  (project) => !featuredProjectIds.includes(project.id)
);

// Case-study details contain only information already verified for public use.
export const caseStudyDetails = {
  "tailor-that-resume": {
    purpose:
      "Bring resume tailoring, job discovery, and application tracking together in one platform.",
    workflowLabel: "Workflow",
    workflowTitle: "Job to application",
    workflow: ["Job discovery", "Resume tailoring", "Application tracking"],
    sections: [
      {
        title: "Platform scope",
        paragraphs: [
          "The platform brings LLM-powered resume tailoring, automated job discovery, and application tracking into one workflow.",
          "Apify integration supports job extraction, skill identification, analytics, filtering, and bulk management.",
        ],
      },
      {
        title: "Account and data handling",
        paragraphs: [
          "The platform supports Google and GitHub OAuth, encrypted API-key storage, and PostgreSQL managed through Prisma.",
          "The repository is private and the project is in active development. This page describes the current scope; it does not imply a public release or measured outcomes.",
        ],
      },
    ],
  },
  "running-start-support-portal": {
    purpose:
      "Make program information easier to find through a responsive portal with searchable FAQs and category navigation.",
    roleHeading: "My contribution",
    role: "I worked with a four-person engineering team and Running Start program stakeholders. My contributions included REST API and MySQL database development, JWT authentication, and leading deployment across Vercel, Render, and Aiven.",
    collaboration:
      "The team built the portal with direct input from program stakeholders.",
    sections: [
      {
        title: "Student and staff workflows",
        paragraphs: [
          "The student-facing portal organizes current- and prospective-student FAQs with search, category navigation, and resource links. The administrative interface supports content and category management.",
        ],
      },
      {
        title: "Application architecture",
        paragraphs: [
          "The application uses a React/Vite frontend, a Node.js/Express API, and a MySQL database. REST endpoints connect the application layers, while JWT authentication protects administrative workflows.",
          "I led deployment across Vercel for the frontend, Render for the API, and Aiven for the database.",
        ],
      },
      {
        title: "Testing footprint",
        paragraphs: [
          "The project includes backend tests for authentication middleware, authentication routes, and migrations, plus a frontend test for FAQ search.",
        ],
      },
    ],
    workflowLabel: "Architecture",
    workflowTitle: "Application layers",
    workflow: [
      "React + Vite portal",
      "Node.js + Express API",
      "MySQL data store",
    ],
  },
  "salamander-tracker": {
    purpose:
      "Support ecological video analysis with computer vision and backend video processing.",
    sections: [
      {
        title: "Video-analysis pipeline",
        paragraphs: [
          "The computer-vision pipeline includes frame analysis, grayscale conversion, thresholding, contour detection, and centroid tracking.",
          "A Next.js/React interface pairs with a Node.js/Express REST service that starts a Java video-processing JAR and returns centroid data as CSV. The processing service is Dockerized. The Java processor source is not included in the public repository, so the implementation details here stay at the documented interface and pipeline level.",
          "The REST API starts processing jobs, exposes job status, and provides a CSV results endpoint. The interface lets users choose a target color and threshold before submitting a video.",
        ],
      },
    ],
    workflow: [
      "Video frames",
      "Grayscale & thresholding",
      "Contour detection",
      "Centroid tracking",
    ],
    workflowLabel: "Computer-vision steps",
    workflowTitle: "Frame-to-centroid pipeline",
  },
  "rate-my-course": {
    purpose:
      "Help golfers discover courses and compare community reviews before visiting.",
    sections: [
      {
        title: "Course and review flows",
        paragraphs: [
          "The application supports browsing courses by U.S. state, course detail pages, and a multi-step review flow. Reviews cover greens, fairways, rough, and staff, and the public project documentation describes administrator approval before reviews appear.",
        ],
      },
      {
        title: "Implementation",
        paragraphs: [
          "The app uses React, Vite, Tailwind CSS, React Router, Firebase Authentication, and Firestore. Course lists and review queries filter for approved records.",
        ],
      },
    ],
  },
  "green-or-not": {
    purpose:
      "Show sustainability-related signals found in a product page through a simple, explainable score.",
    sections: [
      {
        title: "How the score is calculated",
        paragraphs: [
          "The API fetches product-page metadata, extracts a name and description, and checks the fetched page text for configured eco-label names. In the browser, each configured keyword found in the combined name and description adds its points once; recognized label names add their configured weights. The total is capped at 100.",
        ],
      },
      {
        title: "Scope and limitation",
        paragraphs: [
          "This is a heuristic based on words and label names present in product-page text. The implementation does not validate environmental claims or establish scientific accuracy, and missing or misleading source-page content can affect the result.",
        ],
      },
      {
        title: "Implementation",
        paragraphs: [
          "The Next.js API route uses Axios to fetch a supplied page and Cheerio to read its metadata; the client applies the scoring rules and presents the breakdown.",
        ],
      },
    ],
  },
};

export const caseStudyProjects = projects.filter(
  (project) => caseStudyDetails[project.id]
);
export function getCaseStudy(slug) {
  const project = caseStudyProjects.find((item) => item.id === slug);
  return project ? { ...project, caseStudy: caseStudyDetails[slug] } : null;
}
