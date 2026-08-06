import React from 'react';

export const personalInfo = {
  name: "Bindu Satya Amarnadh Bellamkonda",
  title: "Software Engineer",
  subtitle: "Software Engineer building scalable backend systems, multi-tenant SaaS platforms, and AI-powered applications on AWS. Experienced in PostgreSQL, FastAPI, distributed systems, and cloud-native architectures.",
  roles: [
    "Backend Engineer",
    "AI Engineer",
    "Software Engineer",
    "Building Scalable Backend & AI Systems"
  ],
  email: "bsamarnadh@gmail.com",
  github: "https://github.com/BinduSatya",
  linkedin: "https://linkedin.com/in/bindu-satya-amarnadh",
  leetcode: "https://leetcode.com/u/BinduSatya",
  photo: "/profile.jpg",
  web3FormsKey: import.meta.env.VITE_WEB3FORMS_KEY
};

export const about = {
  summary: "Software Engineer currently building enterprise SaaS products at BizAcuity Solutions. I specialize in backend engineering, multi-tenant architectures, PostgreSQL optimization, distributed systems, and AI-powered applications. My work focuses on designing scalable cloud-native systems that support secure tenant isolation, asynchronous processing, and large-scale document intelligence workflows. Previously worked as a Data Engineer Intern at Axis Bank, where I developed reusable ETL components and optimized enterprise data pipelines.",
  yearsExperience: "1+",
  projectsCompleted: "15+",
  technologiesUsed: "25+"
};

export const whyHireMe = [
  "Reduced customer onboarding effort by 60%",
  "Reduced document retrieval latency by 70%",
  "Built enterprise multi-tenant SaaS platforms on AWS",
  "700+ LeetCode problems solved (Peak Rating: 1658)",
  "NIT Warangal Graduate"
];

export const productionSystems = [
  { name: "Multi-Tenant SaaS", scale: "Enterprise Grade", tech: "FastAPI + PostgreSQL" },
  { name: "RAG Platform", scale: "Production", tech: "Bedrock + AWS" },
  { name: "ETL Pipeline", scale: "Enterprise Data", tech: "SQL + Python" },
  { name: "AI Video Pipeline", scale: "100% Automated", tech: "Gemini + Groq + Actions" }
];

export const statsMetrics = [
  {
    label: "GitHub Contributions",
    value: "1200",
    suffix: "+",
    sub: "Commits & PRs this year",
    iconKey: "github"
  },
  {
    label: "LeetCode Solved",
    value: "700",
    suffix: "+",
    sub: "Data Structures & Algorithms",
    iconKey: "code"
  },
  {
    label: "Peak Rating",
    value: "1658",
    suffix: "",
    sub: "Competitive rating (Top 17%)",
    iconKey: "flame"
  },
  {
    label: "Projects Completed",
    value: "15",
    suffix: "+",
    sub: "WebApps & System builds",
    iconKey: "award"
  },
  {
    label: "Industry Experience",
    value: "1",
    suffix: "+ Years",
    sub: "SaaS & AI Backend builds",
    iconKey: "briefcase"
  }
];

export const currentlyBuilding = [
  "Multi-Tenant AI SaaS Platform",
  "Amazon Bedrock Knowledge Base Integration",
  "Distributed Document Ingestion Pipeline",
  "AI-103 Certification Preparation"
];

export const technicalDepth = [
  { title: "Multi-Tenant SaaS Platforms", desc: "Designing isolated client data schemas, tenant authorization policies, and automated client onboarding pipelines." },
  { title: "Distributed Systems", desc: "Building scalable backend microservices running asynchronous jobs and inter-service coordination." },
  { title: "ETL Pipelines", desc: "Optimizing relational data pipelines, cleaning logs, and processing structured/unstructured datasets with high reliability." },
  { title: "AI Agents", desc: "Constructing stateful automation agents executing complex tool calls and reasoning over documents." },
  { title: "RAG Systems", desc: "Integrating vector search indices with generative LLMs to extract contextual facts from private document vaults." },
  { title: "Cloud Infrastructure", desc: "Scaling systems on AWS with focus on containerized pods, identity pools, and serverless compute." },
  { title: "Backend APIs", desc: "Designing performant REST APIs with secure JWT token handshakes and robust role-based routing (RBAC)." }
];

export const techStack = [
  {
    category: "Frontend",
    techs: ["React", "JavaScript", "HTML5 / CSS3", "TailwindCSS"],
    iconKey: "globe"
  },
  {
    category: "Backend",
    techs: ["FastAPI", "Python", "REST APIs", "JWT Auth / RBAC"],
    iconKey: "server"
  },
  {
    category: "Database",
    techs: ["PostgreSQL", "SQLAlchemy", "Redis", "Vector Databases"],
    iconKey: "database"
  },
  {
    category: "Cloud",
    techs: ["AWS (S3, RDS, Lambda)", "Azure", "Terraform", "GitHub Actions"],
    iconKey: "cloud"
  },
  {
    category: "Container",
    techs: ["Kubernetes", "Docker"],
    iconKey: "box"
  },
  {
    category: "AI & LLM",
    techs: ["Amazon Bedrock", "Google Gemini", "OpenAI APIs", "RAG / LLMs"],
    iconKey: "brain"
  }
];

export const experienceTimeline = {
  '2024': {
    role: "Data Engineer Intern",
    company: "Axis Bank, BIU",
    location: "Mumbai, India",
    duration: "May 2024 - July 2024",
    tagline: "Engineered scalable data processing modules and corporate analytics pipelines.",
    highlights: [
      "Developed reusable ETL components for data validation, normalization, and de-duplication, improving reliability and consistency across enterprise data pipelines.",
      "Optimized SQL-driven data processing workflows, reducing execution time by 30% and supporting scalable processing of large business datasets."
    ],
    tech: ["Python", "SQL", "Informatica", "Data Engineering", "ETL"]
  },
  '2025': {
    role: "Software Engineer",
    company: "BizAcuity Solutions",
    location: "Hyderabad, India",
    duration: "July 2025 - Present",
    tagline: "Architecting multi-tenant SaaS products and high-volume AI pipeline components.",
    highlights: [
      "Designed and implemented a multi-tenant SaaS platform supporting RBAC, Cognito authentication, and tenant isolation, reducing customer onboarding effort by 60%.",
      "Developed asynchronous document ingestion pipelines processing thousands of enterprise documents with real-time status tracking and automated knowledge-base indexing.",
      "Optimized PostgreSQL schemas and indexing strategies, reducing document retrieval latency by 70%."
    ],
    tech: ["FastAPI", "PostgreSQL", "AWS Cognito", "Amazon Bedrock", "Kubernetes", "Redis", "JWT/RBAC"]
  },
  '2026': {
    role: "AI & SaaS Systems Engineer",
    company: "BizAcuity / Active Builds",
    location: "Remote / Hybrid",
    duration: "Current Focus",
    tagline: "Designing next-gen automated intelligence document parsers and scaling cloud resources.",
    highlights: [
      "Integrating advanced agentic workflows using Amazon Bedrock Knowledge Bases and RAG pipelines.",
      "Building distributed queue managers processing large enterprise PDF/Doc sets with zero queue bottlenecks.",
      "Preparing cloud certification credentials (AI-103 / AWS Specialty) to validate technical design standards."
    ],
    tech: ["Agentic RAG", "AWS EKS", "Vector Databases", "Bedrock Agents", "Distributed Queues", "Terraform"]
  }
};

export const featuredProject = {
  title: "Nova HR Assistant",
  subtitle: "Multi-Tenant SaaS + AI Platform",
  bullets: [
    "AWS Cognito User Pools & RBAC",
    "PostgreSQL dynamic schema isolation",
    "Amazon Bedrock GenAI integration",
    "Kubernetes (EKS) container deployments",
    "Optimized RAG data routing pipeline"
  ],
  stats: [
    { label: "Lines written", value: "3,000+ backend" },
    { label: "API Endpoints", value: "20+ REST APIs" },
    { label: "Security model", value: "RBAC Enabled" },
    { label: "Architecture", value: "Multi-Tenant" }
  ],
  github: "https://github.com/BinduSatya",
  liveDemo: "https://github.com/BinduSatya"
};

export const projects = [
  {
    title: "Multi-Tenant AI HR Assistant",
    description: "Multi-tenant AI-powered HR assistant built using FastAPI, PostgreSQL, AWS Cognito, Amazon Bedrock, and Kubernetes.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    techStack: ["FastAPI", "PostgreSQL", "AWS Cognito", "Amazon Bedrock", "Kubernetes"],
    github: "https://github.com/BinduSatya",
    liveDemo: "https://github.com/BinduSatya",
    overview: "A multi-tenant, AI-powered HR assistant designed to streamline enterprise HR workflows, question answering, and document search.",
    problem: "Developing an enterprise-grade HR platform that enforces strict tenant isolation, role-based access control, and real-time document processing at scale.",
    architecture: "FastAPI REST API deployed on AWS EKS (Kubernetes) using PostgreSQL schema isolation, Cognito user pools for RBAC, and Bedrock LLM models for search.",
    technologies: "FastAPI, PostgreSQL, AWS Cognito, Amazon Bedrock, Kubernetes, PGVector, RAG.",
    results: "• Multi-tenant architecture\n• RBAC authorization\n• RAG document retrieval\n• AWS deployment\n• Real-time document ingestion"
  },
  {
    title: "DaileeCode",
    description: "Automated pipeline generating and publishing coding videos from LeetCode problems.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    techStack: ["Python", "Groq", "Gemini", "MoviePy", "YouTube API", "GitHub Actions"],
    github: "https://github.com/BinduSatya/DaileeCode",
    liveDemo: "https://github.com/BinduSatya/DaileeCode",
    overview: "An autonomous content production pipeline fetching LeetCode POTD, generating AI solutions, rendering video with narration/subtitles, and publishing to YouTube daily.",
    problem: "Manual scripting, video editing, voiceover recording, and publishing daily LeetCode solution videos is extremely tedious.",
    architecture: "Python orchestrator triggered by GitHub Actions cron. Queries LeetCode, passes prompts to Groq and Gemini for video scripts and solutions, synthesizes voice, edits using MoviePy, and uploads via YouTube API.",
    technologies: "Python, Groq LLM, Gemini, MoviePy, YouTube Data API, GitHub Actions.",
    results: "Achieved a 100% automated content generation workflow with zero manual intervention required."
  },
  {
    title: "ZeroTouch Reimbursement System",
    description: "An automated reimbursement platform parsing receipt images/PDFs using computer vision and OCR, managing secure storage, and routing approvals.",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    techStack: ["FastAPI", "React", "Tesseract OCR", "AWS S3"],
    github: "https://github.com/BinduSatya",
    liveDemo: "https://github.com/BinduSatya",
    overview: "Built an AI-powered OCR and CV expense management system which won Runner-up at the BizAcuity Hackathon.",
    problem: "Manual claim approvals and manual data entry are slow and error-prone.",
    architecture: "Full-stack RESTful dashboard leveraging React frontend and FastAPI backend with AWS S3 pre-signed URL storage. Receipts are processed through a pipeline using Tesseract and InsightFace to extract coordinates and text data.",
    technologies: "FastAPI, React, Tesseract, InsightFace, AWS S3, PostgreSQL.",
    results: "Reduced claim processing times from 15 minutes to under 1 minute."
  },
  {
    title: "Developer Portfolio Website",
    description: "A modern, highly interactive, and responsive developer portfolio featuring fluid animations and a code-editor workspace presentation.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    techStack: ["React", "Framer Motion", "Vite", "CSS Grid"],
    github: "https://github.com/BinduSatya/portfolio-page",
    liveDemo: "https://github.com/BinduSatya/portfolio-page",
    overview: "Premium developer portfolio showcasing active projects, skill matrix, and professional experience in an IDE-like interface.",
    problem: "Standard static resume portfolios fail to engage tech recruiters or show off frontend design capability.",
    architecture: "Vite React application leveraging Framer Motion for custom animations, Tailwind-like custom styling, Lucide icons, and interactive mock IDE workspace.",
    technologies: "React, Framer Motion, Vanilla CSS, Vite, HTML5.",
    results: "Creates a striking first impression for recruiters with a responsive, interactive, and modern layout."
  }
];

export const achievements = [
  {
    title: "Runner-up, BizAcuity Hackathon",
    provider: "BizAcuity Solutions",
    year: "Dec 2025"
  },
  {
    title: "700+ LeetCode Problems Solved",
    provider: "LeetCode",
    year: "Peak Rating: 1658"
  }
];

export const certifications = [
  {
    title: "AWS Certified Developer – Associate",
    provider: "Amazon Web Services (AWS)",
    year: "In Progress"
  },
  {
    title: "Microsoft Certified: Azure Fundamentals",
    provider: "Microsoft",
    year: "In Progress"
  }
];
