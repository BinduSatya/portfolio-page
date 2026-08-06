import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileCode, Globe, Shield, Terminal, ArrowRight, Play, ExternalLink, X, BookOpen, Layers, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { projects } from '../data/portfolio';
import SectionTitle from './SectionTitle';

// Animated SVG Diagram Components for System Design Highlights
const RAGDiagram = () => (
  <svg viewBox="0 0 800 240" className="w-full h-auto font-mono text-xs select-none">
    <defs>
      <linearGradient id="primary-glow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.2"/>
        <stop offset="50%" stopColor="var(--color-primary)" stopOpacity="1"/>
        <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0.2"/>
      </linearGradient>
      <linearGradient id="secondary-glow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="var(--color-secondary)" stopOpacity="0.2"/>
        <stop offset="50%" stopColor="var(--color-secondary)" stopOpacity="1"/>
        <stop offset="100%" stopColor="var(--color-secondary)" stopOpacity="0.2"/>
      </linearGradient>
    </defs>

    {/* Nodes */}
    <g transform="translate(40, 90)">
      <rect width="90" height="60" rx="8" fill="#161B22" stroke="var(--color-text-secondary)" strokeWidth="1.5"/>
      <text x="45" y="35" textAnchor="middle" fill="var(--color-text-primary)" fontWeight="bold">User</text>
    </g>

    <g transform="translate(180, 20)">
      <rect width="110" height="60" rx="8" fill="#161B22" stroke="var(--color-accent)" strokeWidth="1.5"/>
      <text x="55" y="35" textAnchor="middle" fill="var(--color-text-primary)" fontWeight="bold">Cognito</text>
      <text x="55" y="48" textAnchor="middle" fill="var(--color-text-muted)" fontSize="9">JWT Auth & RBAC</text>
    </g>

    <g transform="translate(340, 90)">
      <rect width="100" height="60" rx="8" fill="#161B22" stroke="var(--color-primary)" strokeWidth="2"/>
      <text x="50" y="35" textAnchor="middle" fill="var(--color-text-primary)" fontWeight="bold">FastAPI</text>
      <text x="50" y="48" textAnchor="middle" fill="var(--color-primary)" fontSize="9">API Gateway</text>
    </g>

    <g transform="translate(500, 20)">
      <rect width="110" height="60" rx="8" fill="#161B22" stroke="var(--color-secondary)" strokeWidth="1.5"/>
      <text x="55" y="35" textAnchor="middle" fill="var(--color-text-primary)" fontWeight="bold">PostgreSQL</text>
      <text x="55" y="48" textAnchor="middle" fill="var(--color-text-muted)" fontSize="9">Schema Isolation</text>
    </g>

    <g transform="translate(660, 90)">
      <rect width="100" height="60" rx="8" fill="#161B22" stroke="var(--color-accent)" strokeWidth="1.5"/>
      <text x="50" y="30" textAnchor="middle" fill="var(--color-text-primary)" fontWeight="bold">Bedrock</text>
      <text x="50" y="45" textAnchor="middle" fill="var(--color-accent)" fontSize="9">Knowledge Base</text>
      <text x="50" y="54" textAnchor="middle" fill="var(--color-text-muted)" fontSize="8">RAG Pipeline</text>
    </g>

    {/* Connection Lines & Animated Glow Paths */}
    {/* User -> FastAPI */}
    <path d="M 130 120 L 340 120" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" strokeDasharray="4"/>
    <path d="M 130 120 L 340 120" stroke="url(#primary-glow)" strokeWidth="2" strokeDasharray="30 150">
      <animate attributeName="stroke-dashoffset" values="180;0" dur="2s" repeatCount="indefinity"/>
    </path>
    <polygon points="340,120 332,116 332,124" fill="var(--color-primary)"/>

    {/* User -> Cognito Auth Check */}
    <path d="M 85 90 C 85 50, 180 50, 180 50" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" strokeDasharray="4"/>
    <polygon points="180,50 172,46 174,54" fill="var(--color-accent)"/>

    {/* Cognito token check back to User */}
    <path d="M 180 50 C 130 50, 100 70, 90 90" stroke="var(--color-accent)" strokeWidth="1" strokeOpacity="0.4"/>

    {/* FastAPI -> PostgreSQL */}
    <path d="M 390 90 L 390 50 C 390 50, 500 50, 500 50" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" strokeDasharray="4"/>
    <polygon points="500,50 492,46 492,54" fill="var(--color-secondary)"/>

    {/* FastAPI -> Bedrock */}
    <path d="M 440 120 L 660 120" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" strokeDasharray="4"/>
    <path d="M 440 120 L 660 120" stroke="url(#primary-glow)" strokeWidth="2" strokeDasharray="30 150">
      <animate attributeName="stroke-dashoffset" values="220;0" dur="2.5s" repeatCount="indefinity"/>
    </path>
    <polygon points="660,120 652,116 652,124" fill="var(--color-accent)"/>

    {/* Bedrock RAG response back to FastAPI */}
    <path d="M 660 135 L 440 135" stroke="var(--color-primary)" strokeWidth="1.5" strokeDasharray="5 5"/>
    <polygon points="440,135 448,131 448,139" fill="var(--color-primary)"/>

    {/* Labeling flows */}
    <text x="235" y="115" fill="var(--color-text-muted)" fontSize="9" textAnchor="middle">1. Request</text>
    <text x="550" y="115" fill="var(--color-text-muted)" fontSize="9" textAnchor="middle">2. Context Query</text>
    <text x="550" y="150" fill="var(--color-primary)" fontSize="9" textAnchor="middle">3. Synthesized Answer</text>
  </svg>
);

const MultiTenantDiagram = () => (
  <svg viewBox="0 0 800 240" className="w-full h-auto font-mono text-xs select-none">
    <defs>
      <linearGradient id="glow-tA" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0"/>
        <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="1"/>
      </linearGradient>
      <linearGradient id="glow-tB" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="var(--color-secondary)" stopOpacity="0"/>
        <stop offset="100%" stopColor="var(--color-secondary)" stopOpacity="1"/>
      </linearGradient>
    </defs>

    {/* Nodes */}
    <g transform="translate(40, 90)">
      <rect width="90" height="60" rx="8" fill="#161B22" stroke="var(--color-text-secondary)" strokeWidth="1.5"/>
      <text x="45" y="35" textAnchor="middle" fill="var(--color-text-primary)" fontWeight="bold">Requests</text>
    </g>

    <g transform="translate(220, 75)">
      <rect width="140" height="90" rx="8" fill="#161B22" stroke="var(--color-primary)" strokeWidth="2"/>
      <text x="70" y="30" textAnchor="middle" fill="var(--color-text-primary)" fontWeight="bold">Router Middleware</text>
      <text x="70" y="52" textAnchor="middle" fill="var(--color-primary)" fontSize="9">JWT Tenant Resolve</text>
      <text x="70" y="70" textAnchor="middle" fill="var(--color-text-muted)" fontSize="8">Dynamic Context Hook</text>
    </g>

    {/* Databases */}
    <g transform="translate(540, 15)">
      <rect width="180" height="55" rx="6" fill="#161B22" stroke="var(--color-primary)" strokeWidth="1.5"/>
      <text x="90" y="33" textAnchor="middle" fill="var(--color-text-primary)" fontWeight="bold">Schema: Tenant_A</text>
    </g>

    <g transform="translate(540, 92)">
      <rect width="180" height="55" rx="6" fill="#161B22" stroke="var(--color-secondary)" strokeWidth="1.5"/>
      <text x="90" y="33" textAnchor="middle" fill="var(--color-text-primary)" fontWeight="bold">Schema: Tenant_B</text>
    </g>

    <g transform="translate(540, 170)">
      <rect width="180" height="55" rx="6" fill="#161B22" stroke="var(--color-text-muted)" strokeWidth="1" strokeDasharray="3"/>
      <text x="90" y="33" textAnchor="middle" fill="var(--color-text-muted)">Schema: Tenant_N (Isolated)</text>
    </g>

    {/* Routing Paths */}
    <path d="M 130 120 L 220 120" stroke="rgba(255,255,255,0.15)" strokeWidth="2"/>
    <polygon points="220,120 212,116 212,124" fill="var(--color-primary)"/>

    {/* Tenant A path */}
    <path d="M 360 110 C 450 110, 430 45, 540 45" stroke="var(--color-primary)" strokeWidth="2" strokeDasharray="4"/>
    <polygon points="540,45 532,41 532,49" fill="var(--color-primary)"/>

    {/* Tenant B path */}
    <path d="M 360 120 C 450 120, 430 120, 540 120" stroke="var(--color-secondary)" strokeWidth="2" strokeDasharray="4"/>
    <polygon points="540,120 532,116 532,124" fill="var(--color-secondary)"/>

    <text x="450" y="35" fill="var(--color-primary)" fontSize="9" textAnchor="middle">TenantContext = 'tenant_a'</text>
    <text x="450" y="140" fill="var(--color-secondary)" fontSize="9" textAnchor="middle">TenantContext = 'tenant_b'</text>
  </svg>
);

const PipelineDiagram = () => (
  <svg viewBox="0 0 800 240" className="w-full h-auto font-mono text-xs select-none">
    {/* Nodes */}
    <g transform="translate(30, 90)">
      <rect width="90" height="60" rx="8" fill="#161B22" stroke="var(--color-text-secondary)" strokeWidth="1.5"/>
      <text x="45" y="35" textAnchor="middle" fill="var(--color-text-primary)" fontWeight="bold">PDFs / Docs</text>
    </g>

    <g transform="translate(170, 90)">
      <rect width="100" height="60" rx="8" fill="#161B22" stroke="var(--color-secondary)" strokeWidth="1.5"/>
      <text x="50" y="35" textAnchor="middle" fill="var(--color-text-primary)" fontWeight="bold">S3 Bucket</text>
    </g>

    <g transform="translate(320, 90)">
      <rect width="110" height="60" rx="8" fill="#161B22" stroke="var(--color-accent)" strokeWidth="1.5"/>
      <text x="55" y="35" textAnchor="middle" fill="var(--color-text-primary)" fontWeight="bold">SQS Queue</text>
    </g>

    <g transform="translate(480, 90)">
      <rect width="120" height="60" rx="8" fill="#161B22" stroke="var(--color-primary)" strokeWidth="2"/>
      <text x="60" y="35" textAnchor="middle" fill="var(--color-text-primary)" fontWeight="bold">Celery Workers</text>
      <text x="60" y="48" textAnchor="middle" fill="var(--color-primary)" fontSize="9">Tesseract / Parse</text>
    </g>

    <g transform="translate(650, 90)">
      <rect width="120" height="60" rx="8" fill="#161B22" stroke="var(--color-secondary)" strokeWidth="1.5"/>
      <text x="60" y="35" textAnchor="middle" fill="var(--color-text-primary)" fontWeight="bold">PGVector</text>
      <text x="60" y="48" textAnchor="middle" fill="var(--color-text-muted)" fontSize="9">Knowledge Base</text>
    </g>

    {/* Arrows */}
    <path d="M 120 120 L 170 120" stroke="white" strokeWidth="1.5" strokeDasharray="3"/>
    <path d="M 270 120 L 320 120" stroke="white" strokeWidth="1.5"/>
    <path d="M 430 120 L 480 120" stroke="white" strokeWidth="1.5"/>
    <path d="M 600 120 L 650 120" stroke="white" strokeWidth="1.5"/>

    <text x="295" y="110" fill="var(--color-primary)" fontSize="8" textAnchor="middle">S3 Event</text>
    <text x="455" y="110" fill="var(--color-secondary)" fontSize="8" textAnchor="middle">Poll Msg</text>
  </svg>
);

const AuthDiagram = () => (
  <svg viewBox="0 0 800 240" className="w-full h-auto font-mono text-xs select-none">
    {/* Nodes */}
    <g transform="translate(40, 90)">
      <rect width="90" height="60" rx="8" fill="#161B22" stroke="var(--color-text-secondary)" strokeWidth="1.5"/>
      <text x="45" y="35" textAnchor="middle" fill="var(--color-text-primary)" fontWeight="bold">User Login</text>
    </g>

    <g transform="translate(200, 20)">
      <rect width="130" height="60" rx="8" fill="#161B22" stroke="var(--color-accent)" strokeWidth="1.5"/>
      <text x="65" y="35" textAnchor="middle" fill="var(--color-text-primary)" fontWeight="bold">Cognito User Pool</text>
    </g>

    <g transform="translate(400, 90)">
      <rect width="130" height="60" rx="8" fill="#161B22" stroke="var(--color-primary)" strokeWidth="2"/>
      <text x="65" y="35" textAnchor="middle" fill="var(--color-text-primary)" fontWeight="bold">FastAPI Auth Dep</text>
      <text x="65" y="48" textAnchor="middle" fill="var(--color-primary)" fontSize="9">JWT Validator</text>
    </g>

    <g transform="translate(620, 90)">
      <rect width="120" height="60" rx="8" fill="#161B22" stroke="var(--color-secondary)" strokeWidth="1.5"/>
      <text x="60" y="35" textAnchor="middle" fill="var(--color-text-primary)" fontWeight="bold">Secure API Scope</text>
    </g>

    {/* Flows */}
    <path d="M 130 100 C 130 50, 200 50, 200 50" stroke="white" strokeWidth="1"/>
    <text x="165" y="40" fill="var(--color-text-muted)" fontSize="8">1. Credentials</text>
    
    <path d="M 265 80 L 265 120 L 400 120" stroke="var(--color-primary)" strokeWidth="1.5"/>
    <text x="330" y="115" fill="var(--color-primary)" fontSize="8">2. Issue ID Token (JWT)</text>

    <path d="M 530 120 L 620 120" stroke="var(--color-secondary)" strokeWidth="1.5"/>
    <text x="575" y="115" fill="var(--color-secondary)" fontSize="8">3. Validate RBAC</text>
  </svg>
);

const CaseStudyView = ({ onClose }) => (
  <div className="space-y-6 text-sm text-[var(--color-text-secondary)] leading-relaxed select-text">
    <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.05)] pb-3">
      <h3 className="text-xl font-heading font-bold text-[var(--color-text-primary)]">
        Nova HR Assistant Case Study
      </h3>
      <button onClick={onClose} className="text-xs code-text text-[var(--color-primary)] cursor-none hover:underline">
        Close (esc)
      </button>
    </div>

    <div>
      <h4 className="text-xs uppercase tracking-wider font-bold text-[var(--color-primary)] code-text">
        // Problem Statement
      </h4>
      <p className="mt-1">
        HR departments in enterprise environments struggle with cataloging and searching hundreds of tenant-specific guidelines, contracts, and insurance PDFs. Standard search yields keywords, but not direct contextual synthesis, creating bottlenecks.
      </p>
    </div>

    <div>
      <h4 className="text-xs uppercase tracking-wider font-bold text-[var(--color-secondary)] code-text">
        // The Solution
      </h4>
      <p className="mt-1">
        Built a multi-tenant AI assistant utilizing dynamic Retrieval-Augmented Generation (RAG). By embedding user PDFs into isolated PostgreSQL schemas with pgvector extensions, the Bedrock LLM parses document slices securely matching the user's role-based clearance scope (RBAC).
      </p>
    </div>

    <div>
      <h4 className="text-xs uppercase tracking-wider font-bold text-[var(--color-accent)] code-text">
        // Key Challenges Resolved
      </h4>
      <ul className="list-disc pl-5 mt-2 space-y-1.5">
        <li>
          <strong className="text-[var(--color-text-primary)]">Strict Tenant Isolation:</strong> Resolved database connections at the routing layer dynamically mapping subdomains to isolated PostgreSQL schemas.
        </li>
        <li>
          <strong className="text-[var(--color-text-primary)]">Cognito RBAC:</strong> Implemented JWT verification hooks mapping groups to REST endpoints, restricting access to secure policy document pools.
        </li>
        <li>
          <strong className="text-[var(--color-text-primary)]">Document Latency:</strong> Handled long ingestion pipelines asynchronously using SQS queuing systems.
        </li>
      </ul>
    </div>

    <div className="bg-[var(--color-bg-card)] border border-[rgba(255,255,255,0.05)] p-4 rounded-xl">
      <h4 className="text-xs uppercase tracking-wider font-bold text-[var(--color-primary)] code-text mb-2">
        // Production Scale & Metrics
      </h4>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <span className="text-[10px] code-text text-[var(--color-text-muted)] block uppercase">Latency reduction</span>
          <span className="text-lg font-heading font-bold text-[var(--color-text-primary)]">70% Faster Searches</span>
        </div>
        <div>
          <span className="text-[10px] code-text text-[var(--color-text-muted)] block uppercase">Onboarding efficiency</span>
          <span className="text-lg font-heading font-bold text-[var(--color-text-primary)]">60% Less Setup Effort</span>
        </div>
      </div>
    </div>
  </div>
);

const Projects = () => {
  const [modalType, setModalType] = useState(null); // null | 'novarag' | 'multitenant' | 'pipeline' | 'auth' | 'casestudy'

  const featuredProject = {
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

  const otherProjects = projects.filter(p => p.title.toLowerCase() !== "multi-tenant ai hr assistant");

  return (
    <section id="projects" className="relative scroll-mt-24">
      <SectionTitle title="Featured Projects & Design" subtitle="Selected production deployments and system architecture specifications." />
      
      {/* 1. FEATURED PROJECT HERO CARD */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="w-full bg-[var(--color-bg-card)] border border-[rgba(255,255,255,0.08)] rounded-2xl overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.6)] flex flex-col md:flex-row min-h-[460px] mt-12 relative group hover:border-[var(--color-primary)]/40 transition-colors"
      >
        {/* Decorative Grid Layer */}
        <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none"></div>

        {/* Left Card Visual Spotlight */}
        <div className="w-full md:w-2/5 relative overflow-hidden flex flex-col justify-between p-8 bg-[rgba(0,255,156,0.02)] border-r border-[rgba(255,255,255,0.05)]">
          <div>
            <span className="px-2.5 py-1 text-[10px] code-text font-bold text-[var(--color-primary)] bg-[var(--color-primary)]/10 rounded-md border border-[var(--color-primary)]/15 uppercase tracking-wider">
              Featured Project
            </span>
            <h3 className="text-3xl font-heading font-bold text-[var(--color-text-primary)] mt-4">
              {featuredProject.title}
            </h3>
            <p className="code-text text-xs text-[var(--color-secondary)] mt-1.5 font-bold uppercase tracking-wider">
              {featuredProject.subtitle}
            </p>
          </div>

          <div className="mt-8 space-y-3.5">
            {featuredProject.bullets.map((bullet, idx) => (
              <div key={idx} className="flex items-center gap-3 text-sm text-[var(--color-text-secondary)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]"></span>
                <span>{bullet}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 text-xs code-text text-[var(--color-text-muted)]">
            // Built for high throughput & security clearance.
          </div>
        </div>

        {/* Right Card Spec / Actions Panel */}
        <div className="w-full md:w-3/5 p-8 flex flex-col justify-between">
          <div className="grid grid-cols-2 gap-4">
            {featuredProject.stats.map((stat, idx) => (
              <div 
                key={idx}
                className="bg-[rgba(255,255,255,0.01)] border border-[rgba(255,255,255,0.03)] rounded-xl p-4 font-mono text-center hover:bg-[rgba(255,255,255,0.03)] transition-colors"
              >
                <span className="text-[10px] text-[var(--color-text-muted)] uppercase block mb-1">
                  // {stat.label}
                </span>
                <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-4 mt-8 md:mt-0">
            <h4 className="text-xs uppercase tracking-wider font-bold text-[var(--color-text-muted)] code-text">
              // Operator Executions
            </h4>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setModalType('novarag')}
                className="btn-primary px-5 py-3.5 code-text text-xs cursor-none flex items-center gap-2"
              >
                <Layers size={14} />
                <span>Live Architecture</span>
              </button>
              <button
                onClick={() => setModalType('casestudy')}
                className="btn-secondary px-5 py-3.5 code-text text-xs cursor-none flex items-center gap-2 hover:bg-[var(--color-primary)]/10"
              >
                <BookOpen size={14} />
                <span>Case Study</span>
              </button>
              <a
                href={featuredProject.github}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary px-5 py-3.5 code-text text-xs cursor-none flex items-center gap-2"
              >
                <GithubIcon size={14} />
                <span>Source Code</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 2. SYSTEM DESIGN SNAPSHOTS */}
      <div className="mt-20">
        <SectionTitle title="System Design Highlights" subtitle="Click snapshots below to analyze dynamic system dataflows." />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {[
            { id: 'multitenant', title: "Multi-Tenant SaaS", desc: "Dynamic tenant schema resolution middleware flows.", icon: <Shield className="text-[var(--color-primary)]" size={24} /> },
            { id: 'pipeline', title: "Async Doc Ingestion", desc: "S3, SQS queues and Celery background workers routing.", icon: <Terminal className="text-[var(--color-secondary)]" size={24} /> },
            { id: 'novarag', title: "RAG Architecture", desc: "Bedrock context ingestion & PGVector lookup queries.", icon: <Layers className="text-[var(--color-accent)]" size={24} /> },
            { id: 'auth', title: "Authentication Flow", desc: "AWS Cognito JWT token generation and endpoint validation.", icon: <Globe className="text-[var(--color-success)]" size={24} /> }
          ].map((card, idx) => (
            <motion.button
              key={card.id}
              onClick={() => setModalType(card.id)}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="project-card p-6 text-left cursor-none hover:scale-105 hover:border-[var(--color-primary)] transition-all flex flex-col justify-between min-h-[160px] w-full"
            >
              <div className="w-10 h-10 rounded-lg bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)] flex items-center justify-center">
                {card.icon}
              </div>
              <div className="mt-4">
                <h4 className="font-heading font-bold text-base text-[var(--color-text-primary)] flex items-center justify-between">
                  <span>{card.title}</span>
                  <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </h4>
                <p className="text-xs text-[var(--color-text-secondary)] mt-1 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* 3. OTHER PROJECT BUILDS */}
      <div className="mt-20">
        <SectionTitle title="Other Workspace Builds" subtitle="Selected repositories and pipelines cataloged in the registry." />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {otherProjects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="project-card p-6 flex flex-col justify-between min-h-[260px] hover:border-[var(--color-secondary)]/40 transition-all"
            >
              <div>
                <span className="text-[10px] code-text font-bold text-[var(--color-secondary)] uppercase tracking-wider block mb-2">
                  // Repository Build
                </span>
                <h4 className="font-heading font-bold text-lg text-[var(--color-text-primary)]">
                  {project.title}
                </h4>
                <p className="body-text text-xs text-[var(--color-text-secondary)] mt-2 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-4 mt-4">
                  {project.techStack.map((tech, techIdx) => (
                    <span 
                      key={techIdx} 
                      className="px-2 py-0.5 text-[10px] code-text bg-[rgba(255,255,255,0.02)] text-[var(--color-text-secondary)] border border-[rgba(255,255,255,0.04)] rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-[rgba(255,255,255,0.03)]">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary px-3 py-1.5 code-text text-[10px] cursor-none flex items-center gap-1.5"
                  >
                    <GithubIcon size={12} />
                    <span>Source</span>
                  </a>
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary px-3 py-1.5 code-text text-[10px] cursor-none flex items-center gap-1.5"
                  >
                    <ExternalLink size={12} />
                    <span>Execute</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* SYSTEM DESIGN ARCHITECTURE DIAGRAM MODAL OVERLAY */}
      <AnimatePresence>
        {modalType && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center font-sans">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalType(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm cursor-none"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-w-4xl h-max max-h-[90vh] bg-[#111827] border border-[rgba(255,255,255,0.08)] shadow-[0_20px_50px_rgba(0,0,0,0.8)] rounded-2xl p-6 md:p-8 flex flex-col justify-between overflow-y-auto"
            >
              {/* Close button */}
              <button
                onClick={() => setModalType(null)}
                className="absolute top-6 right-6 text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors cursor-none p-1.5 rounded-lg bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)]"
              >
                <X size={20} />
              </button>

              {/* Modal Contents based on selected snapshot */}
              {modalType === 'casestudy' ? (
                <CaseStudyView onClose={() => setModalType(null)} />
              ) : (
                <div className="space-y-6">
                  <div>
                    <span className="px-2.5 py-1 text-[10px] code-text font-bold text-[var(--color-primary)] bg-[var(--color-primary)]/10 rounded-md border border-[var(--color-primary)]/15 uppercase tracking-wider">
                      Interactive Architecture Flow
                    </span>
                    <h3 className="text-2xl font-heading font-bold text-[var(--color-text-primary)] mt-3">
                      {modalType === 'novarag' ? "RAG Architecture Flow" : 
                       modalType === 'multitenant' ? "Multi-Tenant SaaS Schema Router" :
                       modalType === 'pipeline' ? "Asynchronous Document Ingestion Pipeline" : 
                       "Authentication & RBAC Logic"}
                    </h3>
                  </div>

                  <div className="bg-[var(--color-bg-card)]/50 border border-[rgba(255,255,255,0.05)] rounded-2xl p-6 overflow-x-auto flex items-center justify-center">
                    {modalType === 'novarag' && <RAGDiagram />}
                    {modalType === 'multitenant' && <MultiTenantDiagram />}
                    {modalType === 'pipeline' && <PipelineDiagram />}
                    {modalType === 'auth' && <AuthDiagram />}
                  </div>

                  <div className="space-y-3.5 text-sm text-[var(--color-text-secondary)] leading-relaxed select-text">
                    <h4 className="text-xs uppercase tracking-wider font-bold text-[var(--color-text-muted)] code-text">
                      // Implementation Insights
                    </h4>
                    {modalType === 'novarag' && (
                      <p>
                        This flow coordinates document embeddings and searches. User policies are chunked and embedded via pgvector database tools, and passed directly into the Bedrock LLM context when policies are queried by authorized users.
                      </p>
                    )}
                    {modalType === 'multitenant' && (
                      <p>
                        Tenant contexts are parsed dynamically from authorization header metadata tokens. The backend intercepts database transactions, swapping runtime configurations to select tenant-isolated PostgreSQL schemas safely.
                      </p>
                    )}
                    {modalType === 'pipeline' && (
                      <p>
                        Ingestion pipelines store document assets inside secure S3 buckets. Bucket updates publish events to SQS queues where asynchronous background workers execute Tesseract OCR extraction tasks without loading main server threads.
                      </p>
                    )}
                    {modalType === 'auth' && (
                      <p>
                        Secure client logins issue valid JWT payloads mapping client groups to specific security clear scopes. Middleware validations filter endpoint access controls matching specific role-based policies (RBAC).
                      </p>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
