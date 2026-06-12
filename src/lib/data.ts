// ─────────────────────────────────────────────
// lib/data.ts — edit everything here, touch nothing else
// ─────────────────────────────────────────────

export const meta = {
  name: "Soumya Voorugonda", // TODO: add last name if you want
  title: "Software Engineer", // TODO: tweak — "Backend Engineer", "Full-Stack Engineer", etc.
  location: "New York, NY",
  email: "soumyavoorugonda@gmail.com",
  bio: "I'm a backend engineer who likes understanding how things actually work. Currently building backend infrastructure for a post-quantum secure file transfer platform. Getting into AI.", // e.g. "I build backend systems and data pipelines. Currently at Veritx and Veach AI. MS in Data Science from UB."
  resumeUrl: "/resume.pdf", // drop your PDF in /public
};

export const links = {
  github: "https://github.com/soumyavoorugonda",
  linkedin: "https://www.linkedin.com/in/soumya-voorugonda",
  // twitter: "https://twitter.com/TODO", // uncomment if you want
};

export const skills = [
  // Languages
  "Python", "TypeScript", "Java",
  // Frameworks
  "FastAPI", "Spring Boot", "React", "Next.js",
  // Data / DB
  "PostgreSQL", "MySQL", "Redis",
  // Cloud / Infra
  "AWS", "Docker"
  // CI / Tooling
  // "GitHub Actions", "Jenkins",
  // TODO: add or remove anything that doesn't belong
];

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
  repo?: string;
  highlight?: boolean; // true = show on homepage
};

export const projects: Project[] = [
  {
    slug: "sec-edgar-library",
    title: "SEC EDGAR Library", // TODO: rename if needed
    description:
      "A TypeScript library to fetch and parse XBRL financial data from SEC EDGAR, the foundation for a Quality of Earnings analysis tool. XBRL parsing was the hard part; the format is inconsistently implemented across filings.",
    tags: ["TypeScript", "SEC EDGAR", "XBRL", "Financial Data"],
    // repo: "https://github.com/TODO/sec-edgar", // TODO: add real URL or remove
    highlight: true,
  },
  {
    slug: "learn-rag",
    title: "LearnRAG",
    description:
      "A RAG system that answers questions about RAG itself. Built with LlamaIndex, ChromaDB, and Ollama, running fully local.",
    tags: ["Llama", "RAG", "LlamaIndex", "ChromDB", "Retrieval"],
    highlight: true,
  },
//   {
//     slug: "veritx-integrations",
//     title: "Customer Integrations — Veritx",
//     description:
//       "TODO: e.g. Built Python/FastAPI backend services and AWS Lambda workflows for named enterprise customers. Includes an Outlook add-in and file lineage graph using Neo4j.",
//     tags: ["Python", "FastAPI", "AWS Lambda", "Neo4j", "Redis"],
//     year: "2024",
//     highlight: true,
//   },
  // TODO: add more projects, or remove ones you don't want public
];

export type Job = {
  company: string;
  role: string;
  period: string;
  description: string;
};

export const experience: Job[] = [
  {
    company: "Veritx",
    role: "Software Engineer",
    period: "2024 – Present",
    description:
      "Building Python/FastAPI backend services and customer integrations. Working on enterprise security software, auth integrations, async pipelines, and customer-facing tooling.",
  },
  {
    company: "Veach AI",
    role: "Founding Engineer",
    period: "2025",
    description:
      "Building agentic workflows and financial data tooling for an early-stage AI startup. Owns the SEC EDGAR integration pipeline.",
  },
  {
    company: "Cognizant",
    role: "Software Engineer",
    period: "2021 – 2023", 
    description:
      "Backend and full-stack engineering on an insurance platform serving distributors, brokers, and direct customers.",
  },
];
