
// Animated SVG diagrams, loaded only when a dialog that needs them opens.
// ============================================================
// UNIFY - INTEGRATION PLATFORM DIAGRAMS
// ============================================================

const IntegrationArchitectureDiagram = () => (
  <svg
    viewBox="0 0 800 300"
    className="w-full h-auto text-xs select-none"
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
        fill="var(--node)"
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
        fill="var(--node)"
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
        fill="var(--node)"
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
        fill="var(--node)"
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
        fill="var(--node)"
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
    className="w-full h-auto text-xs select-none"
  >
    {/* Common Interface */}
    <g transform="translate(295, 20)">
      <rect
        width="210"
        height="65"
        rx="8"
        fill="var(--node)"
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
        fill="var(--node)"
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
        fill="var(--node)"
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
        fill="var(--node)"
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
    className="w-full h-auto text-xs select-none"
  >
    {/* Request */}
    <g transform="translate(20, 100)">
      <rect
        width="100"
        height="65"
        rx="8"
        fill="var(--node)"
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
        fill="var(--node)"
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
        fill="var(--node)"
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
        fill="var(--node)"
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
        fill="var(--node)"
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
        fill="var(--node)"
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
    className="w-full h-auto text-xs select-none"
  >
    {/* External APIs */}
    <g transform="translate(30, 55)">
      <rect
        width="150"
        height="190"
        rx="8"
        fill="var(--node)"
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
        fill="var(--node)"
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
        fill="var(--node)"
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
        fill="var(--node)"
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

const CaseStudyView = () => (
  <div className="space-y-8">

  {/* Problem Statement */}
  <div>
    <h4>
      Problem Statement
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
    <h4>
      The Solution
    </h4>

    <p className="mt-2 leading-relaxed">
      Built Unify, a data integration platform that connects external
      services through a provider-based adapter architecture. Provider-specific
      API logic is isolated behind a common interface, while a synchronization
      engine handles normalization, persistence, job tracking, and failure
      recovery.
    </p>

    <div className="diagram">
      <IntegrationArchitectureDiagram />
    </div>
  </div>

  {/* Adapter Architecture */}
  <div>
    <h4>
      Adapter Architecture
    </h4>

    <p className="mt-2 leading-relaxed">
      Each integration implements a common adapter contract while encapsulating
      provider-specific authentication, API calls, pagination, and response
      mapping. Adding a new provider therefore does not require rewriting the
      core synchronization engine.
    </p>

    <div className="diagram">
      <ProviderAdapterDiagram />
    </div>
  </div>

  {/* Synchronization */}
  <div>
    <h4>
      Synchronization Pipeline
    </h4>

    <p className="mt-2 leading-relaxed">
      Synchronization requests are represented as persistent jobs and processed
      asynchronously. Each job moves through explicit lifecycle states,
      allowing the system to track progress, recover from failures, and safely
      retry operations.
    </p>

    <div className="diagram">
      <SyncPipelineDiagram />
    </div>
  </div>

  {/* Data Normalization */}
  <div>
    <h4>
      Data Normalization
    </h4>

    <p className="mt-2 leading-relaxed">
      Different providers return different resource structures. Unify converts
      those provider-specific responses into consistent internal models before
      persisting them, allowing downstream application logic to remain
      provider-independent.
    </p>

    <div className="diagram">
      <DataNormalizationDiagram />
    </div>
  </div>

  {/* Challenges */}
  <div>
    <h4>
      Key Challenges Resolved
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
  <div className="summary">
    <h4>
      Architecture Summary
    </h4>

    <div className="grid grid-cols-2 gap-5">
      <div>
        <span className="block text-sm">
          Integration Pattern
        </span>
        <span className="text-lg font-heading font-bold text-[var(--color-text-primary)]">
          Adapter Pattern
        </span>
      </div>

      <div>
        <span className="block text-sm">
          API Layer
        </span>
        <span className="text-lg font-heading font-bold text-[var(--color-text-primary)]">
          REST APIs
        </span>
      </div>

      <div>
        <span className="block text-sm">
          Synchronization
        </span>
        <span className="text-lg font-heading font-bold text-[var(--color-text-primary)]">
          Async Jobs
        </span>
      </div>

      <div>
        <span className="block text-sm">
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

export default CaseStudyView;
