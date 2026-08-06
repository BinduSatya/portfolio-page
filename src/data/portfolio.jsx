import React from 'react';
import { 
  Terminal, FileCode, Database, Server, 
  Cloud, Cpu, GitBranch, Code, Shield, Key
} from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';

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

export const skills = [
  {
    category: "Languages & Frameworks",
    items: [
      { name: "Python", icon: <Terminal size={20} /> },
      { name: "FastAPI", icon: <Server size={20} /> },
      { name: "SQL", icon: <Database size={20} /> },
      { name: "C++", icon: <Code size={20} /> },
      { name: "JavaScript", icon: <FileCode size={20} /> }
    ]
  },
  {
    category: "Backend & Systems",
    items: [
      { name: "REST APIs", icon: <Server size={20} /> },
      { name: "JWT Authentication", icon: <Key size={20} /> },
      { name: "RBAC", icon: <Shield size={20} /> },
      { name: "Microservices", icon: <Cpu size={20} /> },
      { name: "Distributed Systems", icon: <GitBranch size={20} /> }
    ]
  },
  {
    category: "Databases & AI",
    items: [
      { name: "PostgreSQL", icon: <Database size={20} /> },
      { name: "SQLAlchemy", icon: <Database size={20} /> },
      { name: "Redis", icon: <Database size={20} /> },
      { name: "Vector Databases", icon: <Database size={20} /> },
      { name: "RAG", icon: <Cpu size={20} /> },
      { name: "LLMs", icon: <Cpu size={20} /> }
    ]
  },
  {
    category: "Cloud & DevOps",
    items: [
      { name: "AWS", icon: <Cloud size={20} /> },
      { name: "Azure", icon: <Cloud size={20} /> },
      { name: "Docker", icon: <Cloud size={20} /> },
      { name: "Kubernetes", icon: <Cloud size={20} /> },
      { name: "Terraform", icon: <GitBranch size={20} /> },
      { name: "GitHub Actions", icon: <GitBranch size={20} /> }
    ]
  },
  {
    category: "Data Engineering & ETL",
    items: [
      { name: "ETL", icon: <Server size={20} /> },
      { name: "Data Engineering", icon: <Database size={20} /> }
    ]
  }
];

export const experience = [
  {
    role: "Software Engineer",
    company: "BizAcuity Solutions",
    location: "Hyderabad, India",
    duration: "July 2025 - Present",
    description: "Architecting multi-tenant SaaS products and high-volume pipeline components.",
    achievements: [
      "Designed and implemented a multi-tenant SaaS platform supporting RBAC, Cognito authentication, and tenant isolation, reducing customer onboarding effort by 60%.",
      "Developed asynchronous document ingestion pipelines processing thousands of enterprise documents with real-time status tracking and automated knowledge-base indexing.",
      "Optimized PostgreSQL schemas and indexing strategies, reducing document retrieval latency by 70%."
    ]
  },
  {
    role: "Data Engineer Intern",
    company: "Axis Bank, BIU",
    location: "Mumbai, India",
    duration: "May 2024 - July 2024",
    description: "Engineered scalable data processing modules and corporate analytics pipelines.",
    achievements: [
      "Developed reusable ETL components for data validation, normalization, and de-duplication, improving reliability and consistency across enterprise data pipelines.",
      "Optimized SQL-driven data processing workflows, reducing execution time by 30% and supporting scalable processing of large business datasets."
    ]
  }
];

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
