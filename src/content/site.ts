export type RoomId =
  | "essays"
  | "about"
  | "project-bard"
  | "project-worldwatch"
  | "project-materials"
  | "project-solana";

export interface RoomMeta {
  id: RoomId;
  roomNumber: string;
  floor: number;
  title: string;
  subtitle: string;
  category: "essays" | "project" | "about";
  accentHex: string;
  windowColor: string;
  /** Position in 3D facade space [x, y, z] */
  windowPos: [number, number, number];
  /** Camera target when zoomed into this window */
  cameraPos: [number, number, number];
  /** Short one-liner shown on hover */
  hoverHint: string;
}

export interface ProjectDetail {
  roomId: RoomId;
  name: string;
  tagline: string;
  year: string;
  status: string;
  repoUrl: string;
  isPrivate?: boolean;
  stack: string[];
  summary: string;
  highlights: string[];
  architectureNote: string;
}

export const SITE_PROFILE = {
  name: "Om Suchak",
  monogram: "OS",
  location: "London",
  tagline: "Building AI systems, scientific tools, and occasional strange hardware.",
  bio: [
    "I build at the intersection of machine learning, creative software, and scientific discovery — from fine-tuned AI poets and live webcam vision pipelines to materials-discovery frameworks.",
    "This house by the water is where I keep my work and writing. Each lit window opens into a room; step inside to read an essay or explore a project. And yes, that is a Segway parked outside.",
  ],
  links: {
    github: "https://github.com/omsuchak",
    linkedin: "https://www.linkedin.com/in/omsuchak",
    x: "https://x.com/omsuchak",
    segwayVideo: "https://youtu.be/xG2rgAUvdvY?si=G0LUAXlmf6mzerL8",
    segwayEmbedId: "xG2rgAUvdvY",
  },
  earlierRepos: [
    {
      name: "crypto_orderbook",
      description: "Orderbook microstructure experiments and market data tooling in Python.",
      url: "https://github.com/omsuchak/crypto_orderbook",
      year: "2023",
    },
    {
      name: "LOB_Trading",
      description: "Limit order book modeling and quantitative trading notebooks.",
      url: "https://github.com/omsuchak/LOB_Trading",
      year: "2019",
    },
    {
      name: "UNC_PHARMA",
      description: "Machine learning for pharmaceutical research with Prof. Isayev.",
      url: "https://github.com/omsuchak/UNC_PHARMA",
      year: "2018",
    },
    {
      name: "KineticNN",
      description: "Experimental neural network architectures and training studies.",
      url: "https://github.com/omsuchak/KineticNN",
      year: "2018",
    },
  ],
};

export const ROOMS: RoomMeta[] = [
  {
    id: "essays",
    roomNumber: "101",
    floor: 1,
    title: "The Reading Lounge",
    subtitle: "Essays & Notes",
    category: "essays",
    accentHex: "#F48A1D",
    windowColor: "#FF9F38",
    windowPos: [-2.15, 2.35, 1.56],
    cameraPos: [-2.15, 2.35, 5.2],
    hoverHint: "Long-form writing & essays",
  },
  {
    id: "about",
    roomNumber: "102",
    floor: 1,
    title: "The Bar",
    subtitle: "About & Links",
    category: "about",
    accentHex: "#E87624",
    windowColor: "#FFB25B",
    windowPos: [2.15, 2.35, 1.56],
    cameraPos: [2.15, 2.35, 5.2],
    hoverHint: "Bio, GitHub, LinkedIn & X",
  },
  {
    id: "project-bard",
    roomNumber: "201",
    floor: 2,
    title: "Bard",
    subtitle: "AI Poet · LoRA Blending",
    category: "project",
    accentHex: "#FF9E44",
    windowColor: "#FFA54C",
    windowPos: [-2.15, 4.75, 1.56],
    cameraPos: [-2.15, 4.75, 5.2],
    hoverHint: "Per-poet LoRA blending & prosodic refinement",
  },
  {
    id: "project-worldwatch",
    roomNumber: "202",
    floor: 2,
    title: "Worldwatch",
    subtitle: "Live Webcam Vision Feed",
    category: "project",
    accentHex: "#F08C3A",
    windowColor: "#FF9A42",
    windowPos: [2.15, 4.75, 1.56],
    cameraPos: [2.15, 4.75, 5.2],
    hoverHint: "AI watching public webcams for live events",
  },
  {
    id: "project-materials",
    roomNumber: "301",
    floor: 3,
    title: "Materials Discovery",
    subtitle: "ML & Agentic Research",
    category: "project",
    accentHex: "#E6822E",
    windowColor: "#FFAE57",
    windowPos: [-2.15, 7.15, 1.56],
    cameraPos: [-2.15, 7.15, 5.2],
    hoverHint: "Scanning & prioritizing materials-discovery avenues",
  },
  {
    id: "project-solana",
    roomNumber: "302",
    floor: 3,
    title: "Solana Swipe",
    subtitle: "On-Chain Merchant Pay",
    category: "project",
    accentHex: "#D97524",
    windowColor: "#FF9B40",
    windowPos: [2.15, 7.15, 1.56],
    cameraPos: [2.15, 7.15, 5.2],
    hoverHint: "Bills to Solana Pay links with devnet confirmation",
  },
];

export const PROJECTS: Record<string, ProjectDetail> = {
  "project-bard": {
    roomId: "project-bard",
    name: "Bard",
    tagline:
      "An AI poet with fine-tuned literary identities, weighted multi-poet LoRA blending, and a live editorial loop.",
    year: "2026",
    status: "Open Source",
    repoUrl: "https://github.com/omsuchak/Bard",
    stack: ["Python", "PyTorch", "Qwen 2.5", "LoRA Merging", "CMUdict Prosody", "FastAPI"],
    summary:
      "Bard treats poetry generation as an editorial craft rather than a single prompt. It extracts prosodic fingerprints from six canonical public-domain poets (Dickinson, Whitman, Poe, Blake, Keats, Rossetti), trains lightweight per-poet LoRA adapters, and linearly merges their weights at inference time so you can dial in blends like 60% Dickinson × 40% Whitman.",
    highlights: [
      "Quantitative prosodic fingerprinting across syllables/line, meter regularity, rhyme density, enjambment, and caesuras.",
      "Parameter-space LoRA weight blending with interpolated prosodic targets on open Qwen 2.5 weights.",
      "Iterative editorial studio loop: deterministic CMUdict & cliché diagnostics feed line-level critiques back across 2–4 rounds.",
      "Live streaming web studio showing round-by-round editorial notes, linebreak diffs, and composite Feels Good scores.",
    ],
    architectureNote:
      "Runs at $0 external API cost using public-domain PoetryDB corpora, open Hugging Face weights, and a free Colab T4 notebook.",
  },
  "project-worldwatch": {
    roomId: "project-worldwatch",
    name: "Worldwatch",
    tagline:
      "AI that watches public webcams and turns non-identifying events into a live, searchable feed.",
    year: "2026",
    status: "Open Source",
    repoUrl: "https://github.com/omsuchak/worldwatch",
    stack: ["Python", "TypeScript", "Computer Vision", "Live Stream Ingestion", "Search Index"],
    summary:
      "Thousands of public webcams silently stream beaches, mountain passes, rail crossings, and wildlife sanctuaries around the world. Worldwatch ingests open video feeds, applies vision models to detect PII-free natural and mechanical moments — wildlife, shifting weather, sunsets, passing trains — and indexes them into a real-time searchable feed.",
    highlights: [
      "Privacy-first design: strictly focuses on non-identifying environmental, biological, and mechanical events.",
      "Automated frame sampling and vision classification for wildlife, dramatic weather, sunsets, and rail transit.",
      "Structured event store powering a real-time filterable web feed alongside a standalone CLI watcher.",
    ],
    architectureNote:
      "Split into a Python watcher/API service on port 8000 and a TypeScript web frontend on port 3000.",
  },
  "project-materials": {
    roomId: "project-materials",
    name: "Materials Discovery Explorer",
    tagline:
      "A framework for scanning and prioritizing materials-discovery avenues across databases, ML models, and agentic workflows.",
    year: "2026",
    status: "Private Research",
    repoUrl: "https://github.com/omsuchak/materials-discovery-explorer",
    isPrivate: true,
    stack: ["ML Property Prediction", "Generative Models", "Synthesis Planning", "Agentic Workflows"],
    summary:
      "Built to systematically map the frontier of computational materials science. Combines open materials databases, machine-learned interatomic potentials, generative crystal design, and synthesis-feasibility heuristics inside a structured prioritization framework.",
    highlights: [
      "Cross-evaluates candidate discovery pipelines spanning screening databases, generative diffusion, and retrosynthesis.",
      "Agentic literature and benchmark synthesis to surface high-leverage experimental targets.",
      "Designed for rapid hypothesis triage across energy, catalysis, and functional solids.",
    ],
    architectureNote:
      "Private repository — reach out on X or LinkedIn if you're working on computational materials or AI for science.",
  },
  "project-solana": {
    roomId: "project-solana",
    name: "Solana Swipe",
    tagline:
      "Merchant-side backend turning bills into Solana Pay links with real-time on-chain devnet confirmation.",
    year: "2026",
    status: "Open Source",
    repoUrl: "https://github.com/omsuchak/solana-swipe-merchant",
    stack: ["TypeScript", "Solana Pay", "Web3.js", "Node.js"],
    summary:
      "A lightweight merchant checkout service for crypto point-of-sale flows. Generates structured Solana Pay payment requests from merchant bills and monitors Solana devnet for deterministic on-chain confirmation.",
    highlights: [
      "Clean bill-to-Solana-Pay URI generation with reference key tracking for each checkout session.",
      "Automated on-chain confirmation polling and settlement status updates.",
      "Minimal TypeScript backend engineered for fast mobile wallet handoffs.",
    ],
    architectureNote:
      "Built in TypeScript for low-latency merchant checkout flows on Solana devnet.",
  },
};
