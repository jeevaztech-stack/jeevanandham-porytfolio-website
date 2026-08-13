export interface ExperienceItem {
  id: string;
  year: string;
  role: string;
  organization: string;
  location?: string;
  description: string;
  highlights: string[];
}

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "zenixoft-founder",
    year: "2025 – 2026",
    role: "FOUNDER & LEAD ENGINEER",
    organization: "ZENIXOFT",
    location: "Tamil Nadu, India",
    description: "Founded Zenixoft in 2025 as a modern software and AI technology studio, actively designing and building high-performance digital products, intelligent software systems, and premium digital experiences into 2026.",
    highlights: [
      "Leading software architecture and AI product design across web, cloud, and agentic systems.",
      "Engineered Zeni AI, Zenixserve platform concepts, and custom enterprise client applications.",
      "Establishing strict monochrome visual systems and high-throughput engineering standards."
    ]
  },
  {
    id: "btech-aids",
    year: "2023 – 2027",
    role: "B.TECH IN ARTIFICIAL INTELLIGENCE & DATA SCIENCE",
    organization: "MAHENDRA ENGINEERING COLLEGE",
    location: "Tamil Nadu, India",
    description: "Pursuing specialized degree in Artificial Intelligence and Data Science, building strong foundation in machine learning, neural networks, data structures, algorithm design, and software engineering.",
    highlights: [
      "Deep specialization in Artificial Intelligence, Deep Learning, and Autonomous Data Systems.",
      "Developing experimental WebGL visualization systems and AI multi-agent command setups.",
      "Collaborating on full-stack software initiatives, data engineering, and product development."
    ]
  }
];
