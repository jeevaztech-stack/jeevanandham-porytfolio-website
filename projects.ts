export interface Project {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  overview: string;
  challenge: string;
  solution: string;
  technologies: string[];
  year: string;
}

export const PROJECTS: Project[] = [
  {
    id: "zeni-ai",
    slug: "zeni-ai",
    number: "01",
    title: "ZENI AI",
    category: "AI / INTELLIGENT SYSTEMS",
    tagline: "Autonomous multi-agent intelligence and computer automation platform.",
    description: "An intelligent AI environment focused on conversation, automation, research, computer interaction and AI-assisted workflows.",
    overview: "Zeni AI is built as an end-to-end intelligence suite that bridges high-level generative models with low-level computer automation. Designed for speed, context precision, and natural workflow orchestration.",
    challenge: "Traditional AI tooling relies on disconnected chat interfaces that lack action-taking capabilities and seamless environment integration.",
    solution: "Architected a unified agentic platform featuring zero-latency stream execution, context-aware memory banks, and direct computer interaction pipelines.",
    technologies: ["React", "TypeScript", "Python", "PyTorch", "LangChain", "Next.js", "WebGL"],
    year: "2025"
  },
  {
    id: "zenixoft",
    slug: "zenixoft",
    number: "02",
    title: "ZENIXOFT",
    category: "TECHNOLOGY / PRODUCT VENTURE",
    tagline: "Next-generation software studio engineering intelligent digital platforms.",
    description: "Jeevanandham's technology venture focused on software, AI-powered products and digital solutions.",
    overview: "Zenixoft serves as the core technology umbrella for engineering custom enterprise software, AI-driven platforms, and high-performance digital products for modern ventures.",
    challenge: "Scaling software delivery with top-tier aesthetic engineering, robust cloud backend architecture, and embedded AI intelligence.",
    solution: "Engineered a modular design and technology system enabling rapid product deployment with production-grade reliability and Cuberto-level user experiences.",
    technologies: ["Next.js", "Node.js", "TypeScript", "Cloud Architecture", "Tailwind CSS", "GSAP"],
    year: "2025"
  },
  {
    id: "zenixserve",
    slug: "zenixserve",
    number: "03",
    title: "ZENIXSERVE",
    category: "SERVICE TECHNOLOGY",
    tagline: "On-demand professional service ecosystem platform concept.",
    description: "A technology platform concept for connecting customers with home-service professionals.",
    overview: "Zenixserve reimagines local service booking with intelligent matchmaking, real-time dispatch tracking, and automated verification protocols.",
    challenge: "Fragmented service marketplaces suffer from high latency in matching qualified professionals with customer needs.",
    solution: "Designed a real-time reactive dispatch engine paired with an intuitive minimal mobile-first web interface.",
    technologies: ["Full-Stack Web", "Mobile Architecture", "Real-Time APIs", "PostgreSQL", "Node.js"],
    year: "2025"
  },
  {
    id: "ai-command-centre",
    slug: "ai-command-centre",
    number: "04",
    title: "AI COMMAND CENTRE",
    category: "AI / PRODUCTIVITY",
    tagline: "Real-time telemetry and control dashboard for autonomous agents.",
    description: "A unified control plane interface for orchestrating multi-agent AI workflows and system telemetry.",
    overview: "An experimental command station that visualizes running sub-agents, memory indexation, and execution graphs in a sleek monochrome WebGL environment.",
    challenge: "Monitoring parallel agent execution requires visual clarity without overwhelming system operators.",
    solution: "Developed an ultra-minimal high-contrast visual dashboard powered by WebGL data streams and canvas rendering.",
    technologies: ["WebGL", "Three.js", "Next.js", "WebSockets", "Python", "Agentic AI"],
    year: "2026"
  },
  {
    id: "ecommerce-analytics",
    slug: "ecommerce-analytics",
    number: "05",
    title: "ECOMMERCE ANALYTICS",
    category: "DATA / ANALYTICS",
    tagline: "High-throughput retail intelligence and data visualization suite.",
    description: "High-performance data visualization platform converting retail metrics into automated actionable insights.",
    overview: "Transforming raw transactional streams into live dynamic reports, customer cohort analysis, and revenue forecasting visualizers.",
    challenge: "Processing massive transaction logs while rendering 60fps responsive analytical charts.",
    solution: "Implemented WebAssembly graph calculations and custom vector visualization components with minimal DOM footprint.",
    technologies: ["React", "TypeScript", "D3 / Vector Canvas", "Data Pipelines", "Next.js", "PostgreSQL"],
    year: "2025"
  }
];
