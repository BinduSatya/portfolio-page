import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileCode, Globe, Shield, Terminal, ArrowRight, Play, ExternalLink, X, BookOpen, Layers, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { projects, featuredProject } from '../data/portfolio';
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
      <animate attributeName="stroke-dashoffset" values="180;0" dur="2s" repeatCount="indefinite"/>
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
      <animate attributeName="stroke-dashoffset" values="220;0" dur="2.5s" repeatCount="indefinite"/>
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

// ============================================================
// UNIFY - INTEGRATION PLATFORM DIAGRAMS
// ============================================================

const IntegrationArchitectureDiagram = () => (
  <svg
    viewBox="0 0 800 300"
    className="w-full h-auto font-mono text-xs select-none"
  >
    <defs>
      <linearGradient id="unify-primary-glow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.15" />
        <stop offset="50%" stopColor="var(--color-primary)" stopOpacity="1" />
        <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0.15" />
      </linearGradient>

      <linearGradient id="unify-secondary-glow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="var(--color-secondary)" stopOpacity="0.15" />
        <stop offset="50%" stopColor="var(--color-secondary)" stopOpacity="1" />
        <stop offset="100%" stopColor="var(--color-secondary)" stopOpacity="0.15" />
      </linearGradient>
    </defs>

    {/* User */}
    <g transform="translate(25, 115)">
      <rect
        width="95"
        height="65"
        rx="8"
        fill="#161B22"
        stroke="var(--color-text-secondary)"
        strokeWidth="1.5"
      />
      <text
        x="47"
        y="30"
        textAnchor="middle"
        fill="var(--color-text-primary)"
        fontWeight="bold"
      >
        User
      </text>
      <text
        x="47"
        y="46"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="9"
      >
        Dashboard
      </text>
    </g>

    {/* Integration API */}
    <g transform="translate(175, 100)">
      <rect
        width="125"
        height="95"
        rx="8"
        fill="#161B22"
        stroke="var(--color-primary)"
        strokeWidth="2"
      />
      <text
        x="62"
        y="32"
        textAnchor="middle"
        fill="var(--color-text-primary)"
        fontWeight="bold"
      >
        Integration API
      </text>
      <text
        x="62"
        y="50"
        textAnchor="middle"
        fill="var(--color-primary)"
        fontSize="9"
      >
        REST API
      </text>
      <text
        x="62"
        y="66"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        Auth + Validation
      </text>
      <text
        x="62"
        y="80"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        Job Management
      </text>
    </g>

    {/* Adapter Layer */}
    <g transform="translate(355, 75)">
      <rect
        width="145"
        height="145"
        rx="8"
        fill="#161B22"
        stroke="var(--color-accent)"
        strokeWidth="2"
      />

      <text
        x="72"
        y="28"
        textAnchor="middle"
        fill="var(--color-text-primary)"
        fontWeight="bold"
      >
        Adapter Layer
      </text>

      <rect
        x="18"
        y="45"
        width="108"
        height="22"
        rx="4"
        fill="rgba(255,255,255,0.03)"
        stroke="var(--color-text-secondary)"
        strokeWidth="0.7"
      />
      <text
        x="72"
        y="60"
        textAnchor="middle"
        fill="var(--color-text-secondary)"
        fontSize="8"
      >
        HubSpot Adapter
      </text>

      <rect
        x="18"
        y="73"
        width="108"
        height="22"
        rx="4"
        fill="rgba(255,255,255,0.03)"
        stroke="var(--color-text-secondary)"
        strokeWidth="0.7"
      />
      <text
        x="72"
        y="88"
        textAnchor="middle"
        fill="var(--color-text-secondary)"
        fontSize="8"
      >
        Notion Adapter
      </text>

      <rect
        x="18"
        y="101"
        width="108"
        height="22"
        rx="4"
        fill="rgba(255,255,255,0.03)"
        stroke="var(--color-text-secondary)"
        strokeWidth="0.7"
      />
      <text
        x="72"
        y="116"
        textAnchor="middle"
        fill="var(--color-text-secondary)"
        fontSize="8"
      >
        REST Adapter
      </text>
    </g>

    {/* Sync Engine */}
    <g transform="translate(555, 100)">
      <rect
        width="115"
        height="95"
        rx="8"
        fill="#161B22"
        stroke="var(--color-secondary)"
        strokeWidth="1.5"
      />
      <text
        x="57"
        y="32"
        textAnchor="middle"
        fill="var(--color-text-primary)"
        fontWeight="bold"
      >
        Sync Engine
      </text>
      <text
        x="57"
        y="50"
        textAnchor="middle"
        fill="var(--color-secondary)"
        fontSize="9"
      >
        Normalize
      </text>
      <text
        x="57"
        y="66"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        Transform
      </text>
      <text
        x="57"
        y="82"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        Persist
      </text>
    </g>

    {/* PostgreSQL */}
    <g transform="translate(710, 115)">
      <rect
        width="75"
        height="65"
        rx="8"
        fill="#161B22"
        stroke="var(--color-primary)"
        strokeWidth="1.5"
      />
      <text
        x="37"
        y="30"
        textAnchor="middle"
        fill="var(--color-text-primary)"
        fontWeight="bold"
        fontSize="10"
      >
        PostgreSQL
      </text>
      <text
        x="37"
        y="47"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        Data + Jobs
      </text>
    </g>

    {/* User -> API */}
    <path
      d="M 120 147 L 175 147"
      stroke="rgba(255,255,255,0.15)"
      strokeWidth="1.5"
      strokeDasharray="4"
    />
    <polygon
      points="175,147 167,143 167,151"
      fill="var(--color-primary)"
    />

    {/* API -> Adapter */}
    <path
      d="M 300 147 L 355 147"
      stroke="url(#unify-primary-glow)"
      strokeWidth="2"
      strokeDasharray="25 100"
    >
      <animate
        attributeName="stroke-dashoffset"
        values="125;0"
        dur="2s"
        repeatCount="indefinite"
      />
    </path>

    <polygon
      points="355,147 347,143 347,151"
      fill="var(--color-accent)"
    />

    {/* Adapter -> Sync */}
    <path
      d="M 500 147 L 555 147"
      stroke="url(#unify-secondary-glow)"
      strokeWidth="2"
      strokeDasharray="25 100"
    >
      <animate
        attributeName="stroke-dashoffset"
        values="125;0"
        dur="2.3s"
        repeatCount="indefinite"
      />
    </path>

    <polygon
      points="555,147 547,143 547,151"
      fill="var(--color-secondary)"
    />

    {/* Sync -> DB */}
    <path
      d="M 670 147 L 710 147"
      stroke="rgba(255,255,255,0.15)"
      strokeWidth="1.5"
      strokeDasharray="4"
    />

    <polygon
      points="710,147 702,143 702,151"
      fill="var(--color-primary)"
    />

    {/* Labels */}
    <text
      x="147"
      y="137"
      fill="var(--color-text-muted)"
      fontSize="8"
      textAnchor="middle"
    >
      Request
    </text>

    <text
      x="327"
      y="137"
      fill="var(--color-primary)"
      fontSize="8"
      textAnchor="middle"
    >
      Route
    </text>

    <text
      x="527"
      y="137"
      fill="var(--color-secondary)"
      fontSize="8"
      textAnchor="middle"
    >
      Normalize
    </text>

    <text
      x="690"
      y="137"
      fill="var(--color-text-muted)"
      fontSize="8"
      textAnchor="middle"
    >
      Persist
    </text>

    {/* Bottom architecture note */}
    <text
      x="400"
      y="260"
      fill="var(--color-text-muted)"
      fontSize="9"
      textAnchor="middle"
    >
      Provider-specific logic remains isolated behind a common integration interface
    </text>
  </svg>
);


// ============================================================
// PROVIDER ADAPTER DIAGRAM
// ============================================================

const ProviderAdapterDiagram = () => (
  <svg
    viewBox="0 0 800 300"
    className="w-full h-auto font-mono text-xs select-none"
  >
    {/* Common Interface */}
    <g transform="translate(295, 20)">
      <rect
        width="210"
        height="65"
        rx="8"
        fill="#161B22"
        stroke="var(--color-primary)"
        strokeWidth="2"
      />

      <text
        x="105"
        y="27"
        textAnchor="middle"
        fill="var(--color-primary)"
        fontWeight="bold"
      >
        IntegrationAdapter
      </text>

      <text
        x="105"
        y="45"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        authenticate() • fetch() • normalize()
      </text>
    </g>

    {/* Connector line */}
    <path
      d="M 400 85 L 400 115"
      stroke="var(--color-primary)"
      strokeWidth="1.5"
    />

    {/* HubSpot */}
    <g transform="translate(40, 130)">
      <rect
        width="210"
        height="105"
        rx="8"
        fill="#161B22"
        stroke="var(--color-secondary)"
        strokeWidth="1.5"
      />

      <text
        x="105"
        y="28"
        textAnchor="middle"
        fill="var(--color-text-primary)"
        fontWeight="bold"
      >
        HubSpotAdapter
      </text>

      <text
        x="105"
        y="50"
        textAnchor="middle"
        fill="var(--color-secondary)"
        fontSize="8"
      >
        OAuth / API Key
      </text>

      <text
        x="105"
        y="66"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        Contacts / Companies
      </text>

      <text
        x="105"
        y="82"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        Pagination + Mapping
      </text>
    </g>

    {/* Notion */}
    <g transform="translate(295, 130)">
      <rect
        width="210"
        height="105"
        rx="8"
        fill="#161B22"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
      />

      <text
        x="105"
        y="28"
        textAnchor="middle"
        fill="var(--color-text-primary)"
        fontWeight="bold"
      >
        NotionAdapter
      </text>

      <text
        x="105"
        y="50"
        textAnchor="middle"
        fill="var(--color-accent)"
        fontSize="8"
      >
        OAuth / Token
      </text>

      <text
        x="105"
        y="66"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        Pages / Databases
      </text>

      <text
        x="105"
        y="82"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        Pagination + Mapping
      </text>
    </g>

    {/* REST */}
    <g transform="translate(550, 130)">
      <rect
        width="210"
        height="105"
        rx="8"
        fill="#161B22"
        stroke="var(--color-primary)"
        strokeWidth="1.5"
      />

      <text
        x="105"
        y="28"
        textAnchor="middle"
        fill="var(--color-text-primary)"
        fontWeight="bold"
      >
        RESTAdapter
      </text>

      <text
        x="105"
        y="50"
        textAnchor="middle"
        fill="var(--color-primary)"
        fontSize="8"
      >
        API Token / Headers
      </text>

      <text
        x="105"
        y="66"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        JSON Resources
      </text>

      <text
        x="105"
        y="82"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        Pagination + Mapping
      </text>
    </g>

    {/* Lines */}
    <path
      d="M 400 85 L 145 130"
      stroke="var(--color-secondary)"
      strokeWidth="1.5"
      strokeDasharray="4"
    />

    <path
      d="M 400 85 L 400 130"
      stroke="var(--color-accent)"
      strokeWidth="1.5"
      strokeDasharray="4"
    />

    <path
      d="M 400 85 L 655 130"
      stroke="var(--color-primary)"
      strokeWidth="1.5"
      strokeDasharray="4"
    />

    {/* Bottom note */}
    <text
      x="400"
      y="270"
      fill="var(--color-text-muted)"
      fontSize="9"
      textAnchor="middle"
    >
      Add a provider without changing the core synchronization engine
    </text>
  </svg>
);


// ============================================================
// SYNCHRONIZATION PIPELINE
// ============================================================

const SyncPipelineDiagram = () => (
  <svg
    viewBox="0 0 800 280"
    className="w-full h-auto font-mono text-xs select-none"
  >
    {/* Request */}
    <g transform="translate(20, 100)">
      <rect
        width="100"
        height="65"
        rx="8"
        fill="#161B22"
        stroke="var(--color-text-secondary)"
        strokeWidth="1.5"
      />

      <text
        x="50"
        y="30"
        textAnchor="middle"
        fill="var(--color-text-primary)"
        fontWeight="bold"
      >
        Sync Request
      </text>

      <text
        x="50"
        y="47"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        POST /sync
      </text>
    </g>

    {/* Job */}
    <g transform="translate(155, 100)">
      <rect
        width="105"
        height="65"
        rx="8"
        fill="#161B22"
        stroke="var(--color-primary)"
        strokeWidth="1.5"
      />

      <text
        x="52"
        y="30"
        textAnchor="middle"
        fill="var(--color-text-primary)"
        fontWeight="bold"
      >
        Sync Job
      </text>

      <text
        x="52"
        y="47"
        textAnchor="middle"
        fill="var(--color-primary)"
        fontSize="8"
      >
        PENDING
      </text>
    </g>

    {/* Queue */}
    <g transform="translate(295, 100)">
      <rect
        width="105"
        height="65"
        rx="8"
        fill="#161B22"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
      />

      <text
        x="52"
        y="30"
        textAnchor="middle"
        fill="var(--color-text-primary)"
        fontWeight="bold"
      >
        Job Queue
      </text>

      <text
        x="52"
        y="47"
        textAnchor="middle"
        fill="var(--color-accent)"
        fontSize="8"
      >
        ASYNC
      </text>
    </g>

    {/* Worker */}
    <g transform="translate(435, 100)">
      <rect
        width="110"
        height="65"
        rx="8"
        fill="#161B22"
        stroke="var(--color-secondary)"
        strokeWidth="1.5"
      />

      <text
        x="55"
        y="30"
        textAnchor="middle"
        fill="var(--color-text-primary)"
        fontWeight="bold"
      >
        Sync Worker
      </text>

      <text
        x="55"
        y="47"
        textAnchor="middle"
        fill="var(--color-secondary)"
        fontSize="8"
      >
        EXECUTE
      </text>
    </g>

    {/* Adapter */}
    <g transform="translate(580, 100)">
      <rect
        width="100"
        height="65"
        rx="8"
        fill="#161B22"
        stroke="var(--color-primary)"
        strokeWidth="1.5"
      />

      <text
        x="50"
        y="30"
        textAnchor="middle"
        fill="var(--color-text-primary)"
        fontWeight="bold"
      >
        Adapter
      </text>

      <text
        x="50"
        y="47"
        textAnchor="middle"
        fill="var(--color-primary)"
        fontSize="8"
      >
        FETCH
      </text>
    </g>

    {/* Database */}
    <g transform="translate(715, 100)">
      <rect
        width="70"
        height="65"
        rx="8"
        fill="#161B22"
        stroke="var(--color-secondary)"
        strokeWidth="1.5"
      />

      <text
        x="35"
        y="27"
        textAnchor="middle"
        fill="var(--color-text-primary)"
        fontWeight="bold"
        fontSize="9"
      >
        DB
      </text>

      <text
        x="35"
        y="44"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        Persist
      </text>
    </g>

    {/* Main flow */}
    <path
      d="M 120 132 L 155 132"
      stroke="rgba(255,255,255,0.2)"
      strokeWidth="1.5"
    />

    <path
      d="M 260 132 L 295 132"
      stroke="var(--color-primary)"
      strokeWidth="1.5"
      strokeDasharray="5 4"
    />

    <path
      d="M 400 132 L 435 132"
      stroke="var(--color-accent)"
      strokeWidth="1.5"
      strokeDasharray="5 4"
    />

    <path
      d="M 545 132 L 580 132"
      stroke="var(--color-secondary)"
      strokeWidth="1.5"
    />

    <path
      d="M 680 132 L 715 132"
      stroke="var(--color-primary)"
      strokeWidth="1.5"
    />

    {/* Arrows */}
    <polygon points="155,132 147,128 147,136" fill="var(--color-primary)" />
    <polygon points="295,132 287,128 287,136" fill="var(--color-accent)" />
    <polygon points="435,132 427,128 427,136" fill="var(--color-secondary)" />
    <polygon points="580,132 572,128 572,136" fill="var(--color-secondary)" />
    <polygon points="715,132 707,128 707,136" fill="var(--color-primary)" />

    {/* Status lifecycle */}
    <text
      x="400"
      y="45"
      fill="var(--color-text-muted)"
      fontSize="9"
      textAnchor="middle"
    >
      PENDING → RUNNING → COMPLETED / FAILED
    </text>

    {/* Retry path */}
    <path
      d="M 635 165 C 635 220, 360 220, 360 165"
      fill="none"
      stroke="var(--color-accent)"
      strokeWidth="1.2"
      strokeDasharray="4 4"
    />

    <polygon
      points="360,165 354,174 366,171"
      fill="var(--color-accent)"
    />

    <text
      x="500"
      y="220"
      fill="var(--color-accent)"
      fontSize="8"
      textAnchor="middle"
    >
      Retry failed operation
    </text>

    {/* Audit */}
    <text
      x="400"
      y="255"
      fill="var(--color-text-muted)"
      fontSize="9"
      textAnchor="middle"
    >
      Every synchronization operation produces persistent job and audit records
    </text>
  </svg>
);


// ============================================================
// DATA NORMALIZATION FLOW
// ============================================================

const DataNormalizationDiagram = () => (
  <svg
    viewBox="0 0 800 300"
    className="w-full h-auto font-mono text-xs select-none"
  >
    {/* External APIs */}
    <g transform="translate(30, 55)">
      <rect
        width="150"
        height="190"
        rx="8"
        fill="#161B22"
        stroke="var(--color-text-secondary)"
        strokeWidth="1.5"
      />

      <text
        x="75"
        y="28"
        textAnchor="middle"
        fill="var(--color-text-primary)"
        fontWeight="bold"
      >
        External APIs
      </text>

      <rect
        x="18"
        y="50"
        width="114"
        height="32"
        rx="4"
        fill="rgba(255,255,255,0.03)"
      />
      <text
        x="75"
        y="70"
        textAnchor="middle"
        fill="var(--color-secondary)"
        fontSize="8"
      >
        HubSpot Contact
      </text>

      <rect
        x="18"
        y="92"
        width="114"
        height="32"
        rx="4"
        fill="rgba(255,255,255,0.03)"
      />
      <text
        x="75"
        y="112"
        textAnchor="middle"
        fill="var(--color-accent)"
        fontSize="8"
      >
        Notion Page
      </text>

      <rect
        x="18"
        y="134"
        width="114"
        height="32"
        rx="4"
        fill="rgba(255,255,255,0.03)"
      />
      <text
        x="75"
        y="154"
        textAnchor="middle"
        fill="var(--color-primary)"
        fontSize="8"
      >
        REST Resource
      </text>
    </g>

    {/* Adapter */}
    <g transform="translate(260, 85)">
      <rect
        width="150"
        height="130"
        rx="8"
        fill="#161B22"
        stroke="var(--color-primary)"
        strokeWidth="2"
      />

      <text
        x="75"
        y="30"
        textAnchor="middle"
        fill="var(--color-primary)"
        fontWeight="bold"
      >
        Adapter
      </text>

      <text
        x="75"
        y="55"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        Authenticate
      </text>

      <text
        x="75"
        y="72"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        Fetch
      </text>

      <text
        x="75"
        y="89"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        Paginate
      </text>

      <text
        x="75"
        y="106"
        textAnchor="middle"
        fill="var(--color-primary)"
        fontSize="8"
      >
        Normalize
      </text>
    </g>

    {/* Common model */}
    <g transform="translate(490, 75)">
      <rect
        width="150"
        height="150"
        rx="8"
        fill="#161B22"
        stroke="var(--color-secondary)"
        strokeWidth="2"
      />

      <text
        x="75"
        y="30"
        textAnchor="middle"
        fill="var(--color-secondary)"
        fontWeight="bold"
      >
        Common Model
      </text>

      <text
        x="75"
        y="58"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        id
      </text>

      <text
        x="75"
        y="76"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        name
      </text>

      <text
        x="75"
        y="94"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        external_id
      </text>

      <text
        x="75"
        y="112"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        provider
      </text>

      <text
        x="75"
        y="130"
        textAnchor="middle"
        fill="var(--color-secondary)"
        fontSize="8"
      >
        normalized_data
      </text>
    </g>

    {/* Storage */}
    <g transform="translate(700, 105)">
      <rect
        width="75"
        height="90"
        rx="8"
        fill="#161B22"
        stroke="var(--color-primary)"
        strokeWidth="1.5"
      />

      <text
        x="37"
        y="32"
        textAnchor="middle"
        fill="var(--color-text-primary)"
        fontWeight="bold"
        fontSize="9"
      >
        PostgreSQL
      </text>

      <text
        x="37"
        y="52"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        Unified
      </text>

      <text
        x="37"
        y="67"
        textAnchor="middle"
        fill="var(--color-text-muted)"
        fontSize="8"
      >
        Records
      </text>
    </g>

    {/* Arrows */}
    <path
      d="M 180 150 L 260 150"
      stroke="var(--color-primary)"
      strokeWidth="1.5"
      strokeDasharray="5 4"
    />

    <polygon
      points="260,150 252,146 252,154"
      fill="var(--color-primary)"
    />

    <path
      d="M 410 150 L 490 150"
      stroke="var(--color-secondary)"
      strokeWidth="1.5"
      strokeDasharray="5 4"
    />

    <polygon
      points="490,150 482,146 482,154"
      fill="var(--color-secondary)"
    />

    <path
      d="M 640 150 L 700 150"
      stroke="var(--color-primary)"
      strokeWidth="1.5"
    />

    <polygon
      points="700,150 692,146 692,154"
      fill="var(--color-primary)"
    />

    {/* Labels */}
    <text
      x="220"
      y="140"
      fill="var(--color-text-muted)"
      fontSize="8"
      textAnchor="middle"
    >
      Provider Format
    </text>

    <text
      x="450"
      y="140"
      fill="var(--color-secondary)"
      fontSize="8"
      textAnchor="middle"
    >
      Transform
    </text>

    <text
      x="670"
      y="140"
      fill="var(--color-text-muted)"
      fontSize="8"
      textAnchor="middle"
    >
      Persist
    </text>

    <text
      x="400"
      y="275"
      fill="var(--color-text-muted)"
      fontSize="9"
      textAnchor="middle"
    >
      Provider-specific schemas are converted into a consistent internal model
    </text>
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
  <div className="space-y-8">

  {/* Problem Statement */}
  <div>
    <h4 className="text-xs uppercase tracking-wider font-bold text-[var(--color-primary)] code-text">
      // Problem Statement
    </h4>

    <p className="mt-2 leading-relaxed">
      Modern applications depend on data spread across multiple SaaS
      platforms and external APIs. Each provider exposes different
      authentication mechanisms, schemas, pagination models, and API
      behaviors, making reliable data synchronization difficult to build
      and maintain.
    </p>
  </div>

  {/* Solution */}
  <div>
    <h4 className="text-xs uppercase tracking-wider font-bold text-[var(--color-secondary)] code-text">
      // The Solution
    </h4>

    <p className="mt-2 leading-relaxed">
      Built Unify, a data integration platform that connects external
      services through a provider-based adapter architecture. Provider-specific
      API logic is isolated behind a common interface, while a synchronization
      engine handles normalization, persistence, job tracking, and failure
      recovery.
    </p>

    <div className="mt-5 p-4 rounded-xl bg-[var(--color-bg-card)] border border-[rgba(255,255,255,0.05)]">
      <IntegrationArchitectureDiagram />
    </div>
  </div>

  {/* Adapter Architecture */}
  <div>
    <h4 className="text-xs uppercase tracking-wider font-bold text-[var(--color-accent)] code-text">
      // Adapter Architecture
    </h4>

    <p className="mt-2 leading-relaxed">
      Each integration implements a common adapter contract while encapsulating
      provider-specific authentication, API calls, pagination, and response
      mapping. Adding a new provider therefore does not require rewriting the
      core synchronization engine.
    </p>

    <div className="mt-5 p-4 rounded-xl bg-[var(--color-bg-card)] border border-[rgba(255,255,255,0.05)]">
      <ProviderAdapterDiagram />
    </div>
  </div>

  {/* Synchronization */}
  <div>
    <h4 className="text-xs uppercase tracking-wider font-bold text-[var(--color-primary)] code-text">
      // Synchronization Pipeline
    </h4>

    <p className="mt-2 leading-relaxed">
      Synchronization requests are represented as persistent jobs and processed
      asynchronously. Each job moves through explicit lifecycle states,
      allowing the system to track progress, recover from failures, and safely
      retry operations.
    </p>

    <div className="mt-5 p-4 rounded-xl bg-[var(--color-bg-card)] border border-[rgba(255,255,255,0.05)]">
      <SyncPipelineDiagram />
    </div>
  </div>

  {/* Data Normalization */}
  <div>
    <h4 className="text-xs uppercase tracking-wider font-bold text-[var(--color-secondary)] code-text">
      // Data Normalization
    </h4>

    <p className="mt-2 leading-relaxed">
      Different providers return different resource structures. Unify converts
      those provider-specific responses into consistent internal models before
      persisting them, allowing downstream application logic to remain
      provider-independent.
    </p>

    <div className="mt-5 p-4 rounded-xl bg-[var(--color-bg-card)] border border-[rgba(255,255,255,0.05)]">
      <DataNormalizationDiagram />
    </div>
  </div>

  {/* Challenges */}
  <div>
    <h4 className="text-xs uppercase tracking-wider font-bold text-[var(--color-accent)] code-text">
      // Key Challenges Resolved
    </h4>

    <ul className="list-disc pl-5 mt-3 space-y-3">
      <li>
        <strong className="text-[var(--color-text-primary)]">
          Provider Abstraction:
        </strong>{' '}
        Isolated provider-specific API behavior behind a common adapter
        interface.
      </li>

      <li>
        <strong className="text-[var(--color-text-primary)]">
          Data Normalization:
        </strong>{' '}
        Converted heterogeneous API responses into consistent internal
        representations.
      </li>

      <li>
        <strong className="text-[var(--color-text-primary)]">
          Reliable Synchronization:
        </strong>{' '}
        Used persistent synchronization jobs with explicit states,
        asynchronous execution, and failure handling.
      </li>

      <li>
        <strong className="text-[var(--color-text-primary)]">
          Idempotent Re-sync:
        </strong>{' '}
        Designed synchronization operations so retries and manual re-syncs
        can be performed without unnecessarily duplicating data.
      </li>

      <li>
        <strong className="text-[var(--color-text-primary)]">
          Observability:
        </strong>{' '}
        Persisted job and audit information so integration activity can be
        inspected and diagnosed.
      </li>
    </ul>
  </div>

  {/* Architecture Summary */}
  <div className="bg-[var(--color-bg-card)] border border-[rgba(255,255,255,0.05)] p-5 rounded-xl">
    <h4 className="text-xs uppercase tracking-wider font-bold text-[var(--color-primary)] code-text mb-4">
      // Architecture Summary
    </h4>

    <div className="grid grid-cols-2 gap-5">
      <div>
        <span className="text-[10px] code-text text-[var(--color-text-muted)] block uppercase">
          Integration Pattern
        </span>
        <span className="text-lg font-heading font-bold text-[var(--color-text-primary)]">
          Adapter Pattern
        </span>
      </div>

      <div>
        <span className="text-[10px] code-text text-[var(--color-text-muted)] block uppercase">
          API Layer
        </span>
        <span className="text-lg font-heading font-bold text-[var(--color-text-primary)]">
          REST APIs
        </span>
      </div>

      <div>
        <span className="text-[10px] code-text text-[var(--color-text-muted)] block uppercase">
          Synchronization
        </span>
        <span className="text-lg font-heading font-bold text-[var(--color-text-primary)]">
          Async Jobs
        </span>
      </div>

      <div>
        <span className="text-[10px] code-text text-[var(--color-text-muted)] block uppercase">
          Persistence
        </span>
        <span className="text-lg font-heading font-bold text-[var(--color-text-primary)]">
          PostgreSQL
        </span>
      </div>
    </div>
  </div>

</div>
);

const Projects = () => {
  const [modalType, setModalType] = useState(null); // null | 'novarag' | 'multitenant' | 'pipeline' | 'auth' | 'casestudy'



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
                onClick={() => setModalType('casestudy')}
                className="btn-secondary px-5 py-3.5 code-text text-xs   flex items-center gap-2 hover:bg-[var(--color-primary)]/10"
              >
                <BookOpen size={14} />
                <span>Case Study</span>
              </button>
              <a
                href={featuredProject.github}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary px-5 py-3.5 code-text text-xs   flex items-center gap-2"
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
              className="project-card p-6 text-left   hover:scale-105 hover:border-[var(--color-primary)] transition-all flex flex-col justify-between min-h-[160px] w-full"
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
                    className="btn-secondary px-3 py-1.5 code-text text-[10px]   flex items-center gap-1.5"
                  >
                    <GithubIcon size={12} />
                    <span>Source</span>
                  </a>
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary px-3 py-1.5 code-text text-[10px]   flex items-center gap-1.5"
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
              className="absolute inset-0 bg-black/90 backdrop-blur-sm  "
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
                className="absolute top-6 right-6 text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors   p-1.5 rounded-lg bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.05)]"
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
