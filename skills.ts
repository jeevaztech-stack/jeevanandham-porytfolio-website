export interface SkillCategory {
  id: string;
  number: string;
  title: string;
  description: string;
  skills: string[];
}

export interface InteractiveTechWord {
  word: string;
  category: string;
  tagline: string;
  detail: string;
}

export const INTERACTIVE_TECH_WORDS: InteractiveTechWord[] = [
  {
    word: "AI",
    category: "ARTIFICIAL INTELLIGENCE",
    tagline: "Autonomous Agentic Systems & Neural Architectures",
    detail: "Building context-aware AI assistants, LLM multi-agent orchestrations, and PyTorch deep learning pipelines."
  },
  {
    word: "SOFTWARE",
    category: "FULL-STACK ENGINEERING",
    tagline: "High-Performance Modular Systems",
    detail: "Crafting scalable REST APIs, microservices, cloud deployments, and resilient TypeScript/Node.js backend architectures."
  },
  {
    word: "DATA",
    category: "DATA SCIENCE & ANALYTICS",
    tagline: "Vector Visualizations & Data Processing",
    detail: "Engineering real-time telemetry streams, predictive models, PostgreSQL databases, and dynamic analytics dashboards."
  },
  {
    word: "PRODUCT",
    category: "DIGITAL PRODUCT DEVELOPMENT",
    tagline: "End-to-End Product Lifecycle",
    detail: "Transforming ambitious ideas into market-ready SaaS solutions with intuitive flows and solid technical foundation."
  },
  {
    word: "DESIGN",
    category: "EDITORIAL UI / UX",
    tagline: "Minimal Monochrome Interactive Aesthetics",
    detail: "Designing Cuberto-grade visual systems, fluid motion graphics, responsive clamp typography, and micro-interactions."
  }
];

export const EXPERTISE_CATEGORIES: SkillCategory[] = [
  {
    id: "ai",
    number: "01",
    title: "ARTIFICIAL INTELLIGENCE",
    description: "Architecting autonomous agents, neural model integration, LLM fine-tuning, and low-latency AI automation workflows.",
    skills: ["PyTorch", "Python", "LangChain", "OpenAI APIs", "Vector Indexing", "Computer Vision", "Agentic Workflows"]
  },
  {
    id: "fullstack",
    number: "02",
    title: "FULL-STACK DEVELOPMENT",
    description: "Engineering end-to-end web applications with modern Next.js App Router, TypeScript, custom APIs, and scalable backend infrastructure.",
    skills: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL", "REST / GraphQL"]
  },
  {
    id: "ml",
    number: "03",
    title: "MACHINE LEARNING",
    description: "Developing custom predictive models, data pre-processing pipelines, classification engines, and neural network training routines.",
    skills: ["Supervised Learning", "Deep Neural Networks", "Scikit-Learn", "TensorFlow", "Feature Engineering", "Model Optimization"]
  },
  {
    id: "datascience",
    number: "04",
    title: "DATA SCIENCE",
    description: "Transforming complex multi-source raw datasets into structured vector embeddings, statistical insights, and real-time dashboards.",
    skills: ["Data Pipelines", "Exploratory Data Analysis", "Pandas / NumPy", "D3 / Canvas API", "PostgreSQL", "Data Visualization"]
  },
  {
    id: "uiux",
    number: "05",
    title: "UI / UX & INTERACTION",
    description: "Crafting editorial monochrome interface layouts, fluid custom cursor interactions, GSAP motion design, and responsive clamp typography.",
    skills: ["Figma Design Systems", "Cuberto-Grade Motion", "GSAP ScrollTrigger", "Lenis Smooth Scroll", "Responsive Clamping", "Micro-Interactions"]
  },
  {
    id: "product",
    number: "06",
    title: "PRODUCT DEVELOPMENT",
    description: "Guiding digital products from initial architectural blueprint through wireframing, frontend engineering, and production deployment.",
    skills: ["Product Strategy", "Technical Architecture", "MVP Engineering", "Performance Optimization", "User Experience Flow", "Zenixoft Venture"]
  }
];
