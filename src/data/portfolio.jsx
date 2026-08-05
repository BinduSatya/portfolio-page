import React from 'react';
import { 
  Terminal, FileCode, MonitorSmartphone, Database, Server, 
  Cloud, Code2, Globe, Cpu, Layout, GitBranch,
  Send, Briefcase, Award, GraduationCap, Code
} from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';

export const personalInfo = {
  name: "Bindu Satya Amarnadh Bellamkonda",
  title: "Software Engineer",
  subtitle: "Building PostgreSQL-backed multi-tenant systems, asynchronous data pipelines, and AI-powered applications.",
  roles: [
    "Software Engineer",
    "AI Engineer",
    "Backend Engineer",
    "Data Engineer"
  ],
  email: "bsamarnadh@gmail.com",
  github: "https://github.com/BinduSatya",
  linkedin: "https://linkedin.com/in/bindu-satya-amarnadh",
  leetcode: "https://leetcode.com/u/BinduSatya",
  photo: "/profile.jpg",
  web3FormsKey: import.meta.env.VITE_WEB3FORMS_KEY
};

export const about = {
  summary: "Software Engineer with experience building PostgreSQL-backed multi-tenant SaaS systems, asynchronous data ingestion pipelines, and AI-powered automation on AWS infrastructure. Experienced with distributed backend services, robust ETL workflows, and automation orchestration.",
  yearsExperience: "1+",
  projectsCompleted: "15+",
  technologiesUsed: "25+"
};

export const skills = [
  {
    category: "Languages",
    items: [
      { name: "Python", icon: <Terminal size={20} /> },
      { name: "SQL", icon: <Database size={20} /> },
      { name: "C++", icon: <Code size={20} /> },
      { name: "JavaScript", icon: <FileCode size={20} /> },
      { name: "Java", icon: <Code size={20} /> }
    ]
  },
  {
    category: "Backend & Systems",
    items: [
      { name: "FastAPI", icon: <Server size={20} /> },
      { name: "REST APIs", icon: <Server size={20} /> },
      { name: "Websockets", icon: <Globe size={20} /> },
      { name: "Microservices", icon: <Cpu size={20} /> },
      { name: "Distributed Systems", icon: <GitBranch size={20} /> }
    ]
  },
  {
    category: "Databases",
    items: [
      { name: "PostgreSQL", icon: <Database size={20} /> },
      { name: "Redis", icon: <Database size={20} /> },
      { name: "MongoDB", icon: <Database size={20} /> },
      { name: "Oracle", icon: <Database size={20} /> }
    ]
  },
  {
    category: "Cloud Services",
    items: [
      { name: "AWS", icon: <Cloud size={20} /> },
      { name: "Amazon RDS", icon: <Database size={20} /> },
      { name: "DynamoDB", icon: <Database size={20} /> },
      { name: "S3", icon: <Cloud size={20} /> },
      { name: "Lambda", icon: <Cpu size={20} /> },
      { name: "Kubernetes", icon: <Cloud size={20} /> }
    ]
  },
  {
    category: "Tools & ETL",
    items: [
      { name: "GitHub", icon: <GithubIcon size={20} /> },
      { name: "Git", icon: <GitBranch size={20} /> },
      { name: "Informatica", icon: <Server size={20} /> }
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
      "Designed and built a multi-tenant SaaS platform on AWS supporting tenant isolation, RBAC, and secure authentication, reducing onboarding effort by 60% across enterprise customers.",
      "Designed and maintained PostgreSQL data models, multi-tenant schemas, reducing document retrieval time by 70% while enabling semantic search across enterprise knowledge bases.",
      "Built asynchronous document ingestion pipelines using queues and event-driven workflows, enabling real-time processing visibility and reducing manual intervention during large-scale uploads."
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
    title: "DaileeCode",
    description: "An autonomous content production pipeline fetching LeetCode POTD, generating AI solutions, rendering video with narration and subtitles, and publishing to YouTube daily.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    techStack: ["Python", "Groq LLM", "YouTube API", "GitHub Actions"],
    github: "https://github.com/BinduSatya/DaileeCode",
    liveDemo: "https://github.com/BinduSatya/DaileeCode",
    overview: "A fully autonomous video content generation pipeline.",
    problem: "Content generation, scripting, voiceover, editing, and publishing is highly time-consuming.",
    architecture: "Python-based microservice orchestrating Groq LLM, Google TTS, MoviePy for rendering, and YouTube Data API with tenacity retry handling and GitHub Actions cron scheduling.",
    technologies: "Python, Groq LLM, Google TTS, MoviePy, YouTube API, GitHub Actions.",
    results: "Reduced manual creation effort by 95% and generated 20+ completely automated videos."
  },
  {
    title: "Real_Doc",
    description: "A real-time collaborative document editor featuring conflict-free replicated data types (CRDTs), session version history, and active multi-user presence.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    techStack: ["React", "Node.js", "WebSockets", "CRDTs"],
    github: "https://github.com/BinduSatya/Real_Doc",
    liveDemo: "https://github.com/BinduSatya/Real_Doc",
    overview: "Distributed text editor for conflict-free multi-user coordination.",
    problem: "Real-time editing conflicts and syncing delays in distributed text applications.",
    architecture: "React frontend communicating via WebSockets to a Node.js backend. Uses CRDT document models to ensure reliable concurrent updates.",
    technologies: "React, Node.js, WebSockets, Express.",
    results: "Enabled real-time writing coordination under 50ms latency."
  },
  {
    title: "QueazyLearn",
    description: "An AI-powered interview prep platform generating role-specific questions and progressive, beginner-friendly explanations.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    techStack: ["React", "Node.js", "Express", "Gemini AI", "MongoDB"],
    github: "https://github.com/BinduSatya/QueazyLearn",
    liveDemo: "https://github.com/BinduSatya/QueazyLearn",
    overview: "AI-assisted technical interview training utility.",
    problem: "Recruiting preparation tools rely on static questions and do not give dynamic hints or progress indicators.",
    architecture: "Express backend connected to Google Gemini API for custom prompts, Cloudinary for file asset uploads, and MongoDB database storage.",
    technologies: "React, Node.js, Express, MongoDB, Cloudinary, Google Gen AI.",
    results: "Helped simulate dynamic mock interviews for various technical categories."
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
    title: "GOPURAM",
    description: "A personalized full-stack social networking platform integrating real-time chat, P2P video calling (WebRTC), and encrypted memory sharing.",
    image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    techStack: ["React", "Node.js", "Express", "WebSockets", "WebRTC"],
    github: "https://github.com/BinduSatya/GOPURAM",
    liveDemo: "https://github.com/BinduSatya/GOPURAM",
    overview: "Real-time communication and social interface.",
    problem: "Existing platforms often lock media assets or impose tracking algorithms.",
    architecture: "React interface using WebRTC for serverless peer-to-peer media streams, WebSockets for message handshakes, and Express server routing.",
    technologies: "React, Node.js, Express, WebRTC, Socket.io.",
    results: "Supports seamless high-definition media channels and encrypted chats."
  }
];

export const certifications = [
  {
    title: "Runner-up – BizAcuity Hackathon",
    provider: "BizAcuity Solutions",
    year: "Dec 2025"
  },
  {
    title: "LeetCode: 1658 Rating (Top 17%)",
    provider: "LeetCode",
    year: "600+ Solved"
  }
];
