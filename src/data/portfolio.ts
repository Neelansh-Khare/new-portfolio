import type { StaticImageData } from "next/image";
import compilerTinyCfg from "../../public/images/projects/compiler-tiny.png";
import quorumOverview from "../../public/images/projects/quorum-overview.png";

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string[];
}

export interface Project {
  title: string;
  tech: string;
  description: string[];
  link?: string;
  image?: StaticImageData;
  imageAlt?: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  label: string;
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  location: string;
}

export interface Leadership {
  role: string;
  organization: string;
  period: string;
  description: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    title: string;
    description: string;
  };
  about: string[];
  education: Education[];
  leadership: Leadership[];
  experience: Experience[];
  projects: Project[];
  skills: SkillCategory[];
  contact: {
    email: string;
    phone: string;
    socials: SocialLink[];
  };
}

export const portfolioData: PortfolioData = {
  profile: {
    name: "Neelansh Khare",
    title: "Software Engineer & Backend Specialist",
    description:
      "Software Engineer specializing in backend systems, distributed infrastructure, and product engineering. Experienced in building production-grade automation systems, scalable APIs, and data pipelines.",
  },
  about: [
    "I am a Software Engineer at Campfire (YC S23), where I work as a fullstack engineer on the core application team, specializing in product and distributed systems engineering. Previously, I built backend systems and distributed infrastructure at Polaris Wireless, and worked as a Software Engineer (Co-op) at the University of California, Irvine, where I developed automation systems and full-stack applications.",
    "My technical expertise spans Python, Java, and C++, with a strong focus on building scalable APIs, data pipelines, and orchestration tooling. I have experience with technologies like Hadoop, Spark, Kafka, and Kubernetes in enterprise environments.",
    "I am also passionate about AI and Machine Learning. As an Undergraduate Researcher at the He Lab, I architected deep learning pipelines for scientific applications. I enjoy working on projects that bridge the gap between complex infrastructure and intelligent systems.",
    "I contribute to open source, with pull requests to PyTorch and Ray, and I volunteer with SF Civic Tech on SafeHome (datasci-earthquake), where I have shipped ETL parallelization, shared test utilities, and error handling for its hazard-lookup backend.",
    "Beyond coding, I am an active community leader, having served as President of the Indian Subcontinental Club and contributed to organizations like ICSSC and Legacy Robotics.",
  ],
  education: [
    {
      school: "University of California, Irvine",
      degree: "B.S. Computer Science",
      period: "2021 - 2025",
      location: "Irvine, CA",
    },
  ],
  leadership: [
    {
      role: "President",
      organization: "Indian Subcontinental Club",
      period: "2023 - 2024",
      description: "Led the largest cultural organization on campus, managing a board of 30 members and organizing events for 500+ attendees.",
    },
    {
      role: "Software Developer",
      organization: "ICSSC",
      period: "2022 - 2024",
      description: "Contributed to the development of student-focused applications and tools.",
    },
    {
      role: "Software Developer",
      organization: "Legacy Robotics",
      period: "2021 - 2023",
      description: "Computer Vision developer on a competitive robotics team",
    },
    {
      role: "Data & Analytics",
      organization: "Sigma Pi",
      period: "2023 - 2025",
      description: "Analyzed fraternity data to optimize recruitment, event planning, and finances.",
    },
    {
      role: "Volunteer",
      organization: "SF Civic Tech",
      period: "2025 - Present",
      description: "Helped with the SF Safehome project website and backend.",
    }
  ],
  experience: [
    {
      title: "Software Engineer",
      company: "Campfire (YC S23)",
      period: "June 2026 - Present",
      description: [
        "Fullstack Engineer on the core application team.",
      ],
    },
    {
      title: "Software Engineer",
      company: "Polaris Wireless",
      period: "Sept 2025 - June 2026",
      description: [
        "Built Python/Bash CLI orchestration tooling to deploy Hadoop, HBase, Spark, ZK, and ClickHouse across multi-VM RHEL clusters, reducing setup time by 97% from 7 days to 4 hours.",
        "Designed topology-aware configuration generation and automated bootstrap/validation pipelines enabling reproducible cluster bring-up across client environments.",
        "Implemented fault-tolerant, role-aware health checks and SSH-based orchestration to detect and recover from partial cluster failures.",
      ],
    },
    {
      title: "Founding Engineer",
      company: "Neuracities",
      period: "Aug 2025 - Nov 2025",
      description: [
        "Took ownership of infrastructure in a 2-person engineering team, driving core product development.",
        "Constructed Python-based scraping pipeline, collecting data from 100+ government sources daily.",
        "Integrated data into an LLM-powered RAG system, with ranking logic to surface high-relevance RFPs.",
        "Developed FastAPI + React fullstack dashboard, enabling real-time visualization of municipal datasets.",
      ],
    },
    {
      title: "Software Engineer Co-op",
      company: "University of California, Irvine",
      period: "Jun 2022 - Jun 2025",
      description: [
        "Implemented Java/Gradle automation system; Reduced manual reporting workload by 90% across 4 teams.",
        "Designed RESTful API endpoints in Java, enabling fullstack integration, supporting 500+ weekly users.",
        "Built a web scraping pipeline that centralized 10000+ documents, cutting developer onboarding time by 30%.",
        "Integrated React/Playwright test framework in CI/CD, lowering regression defects by 15%.",
        "Created SQL/Java data anonymization tool for FERPA compliance, securing 30,000+ student records.",
      ],
    },
    {
      title: "Undergraduate Researcher",
      company: "He Lab, UC Irvine",
      period: "Jan 2024 - Dec 2024",
      description: [
        "Architected an end-to-end deep learning pipeline for nanoparticle motion prediction, including dataset preparation and release.",
        "Trained CNN model for microscopic image analysis, achieving 91% accuracy (a 4% increase) on 9000+ samples.",
        "Developed synthetic data generation pipeline to create 10,000+ labeled images, enabling robust training.",
      ],
    },
  ],
  projects: [
    {
      title: "Harbor",
      tech: "Next.js, React, TypeScript, PostgreSQL, Prisma, Plaid, LLMs",
      description: [
        "Personal finance app (formerly Auto Budget) that syncs bank transactions via Plaid and imports CSVs or statement PDFs.",
        "Categorizes spending with rules or optional LLMs (OpenRouter, Gemini, or local Ollama).",
        "Presents budget, transaction, subscription, transfer, and net-worth views, tested with Vitest and Playwright.",
      ],
      link: "https://github.com/Neelansh-Khare/auto-budget",
    },
    {
      title: "Prism",
      tech: "Python, FastAPI, Next.js, TypeScript, PostgreSQL",
      description: [
        "Job search workspace (formerly JobSearchAI) to discover roles, tailor resumes, and track applications in one place.",
        "Multi-source job discovery, a drag-and-drop Kanban tracker, and AI resume tailoring with LaTeX PDF generation.",
        "Automated outreach email drafting, contact finding, and referral tracking behind JWT-based multi-tenant accounts.",
      ],
      link: "https://github.com/Neelansh-Khare/JobSearchAI",
    },
    {
      title: "Lattice",
      tech: "React, TypeScript, Vite, Supabase, AI Services",
      description: [
        "Professional network for research collaboration and discovery (formerly Academia Hub).",
        "AI lab assistant surfaces explainable match scores, drafts cold outreach emails, and ranks grant leads from Grants.gov.",
        "Lab postings, applications with CV uploads, ORCID and Semantic Scholar publication sync, and department analytics.",
      ],
      link: "https://github.com/Neelansh-Khare/academia-hub",
    },
    {
      title: "Quorum",
      tech: "Python, FastAPI, Next.js, SQLite, Gemini, Ollama",
      description: [
        "Personal control plane where a multi-agent AI council (Skeptic, Optimizer, Privacy) deliberates and you cast the deciding vote.",
        "Eight connectors (Gmail, Google Calendar, Notion, Obsidian, Slack, Linear, GitHub, Todoist) feed a SQLite-backed LifeGraph used for graph-augmented retrieval.",
        "Approval-gated writes with source provenance, per-operation audit, and rollback; runs fully local on Ollama.",
      ],
      link: "https://github.com/Neelansh-Khare/life-os",
      image: quorumOverview,
      imageAlt: "Quorum overview screen showing connectors and recent audited activity",
    },
    {
      title: "Fulcrum",
      tech: "React Native, Expo, TypeScript, SQLite",
      description: [
        "Local-first iOS and Android app (formerly Health) combining a training log and a nutrition diary, with SQLite as the source of truth.",
        "Kalman-filter energy model estimates trend weight and adaptive expenditure with uncertainty from intake and weigh-ins.",
        "USDA food ingestion pipeline builds a versioned full-text-search food database.",
      ],
      link: "https://github.com/Neelansh-Khare/personal-health-app",
    },
    {
      title: "Agentic DGG Conversion",
      tech: "Python, Multi-Agent LLMs, Chroma, Ollama",
      description: [
        "Proof of concept converting Dynamical Graph Grammar descriptions between mathematical formalisms and computational formats such as FoxFlow.",
        "Multi-agent pipeline with retrieval over research papers, a typed intermediate representation, and deterministic emission with validation and repair.",
      ],
      link: "https://github.com/Neelansh-Khare/agentic-dgg-conversion",
    },
    {
      title: "Concept-Guided RAG",
      tech: "Python, Information Retrieval, BM25, Embeddings",
      description: [
        "Reproducible retrieval evaluation of whether explicitly extracted concepts add a ranking signal beyond content similarity.",
        "Compares BM25, dense, multi-query, HyDE, concept-only, and content-concept fusion, with an oracle upper bound and paired significance tests.",
      ],
      link: "https://github.com/Neelansh-Khare/concept-rag",
    },
    {
      title: "Career OS",
      tech: "Python, FastAPI, React, SpoonOS, ElevenLabs",
      description: [
        "Hackathon project: AI-powered career discovery platform where six specialized agents analyze a user's profile.",
        "Voice onboarding interview, dynamic career matching, and gamified roadmaps with XP, levels, and streaks.",
      ],
      link: "https://github.com/Neelansh-Khare/career-compass-hackathon",
    },
    {
      title: "Nanoparticle Motion Prediction (He Lab)",
      tech: "Python, Jupyter, Deep Learning",
      description: [
        "Research notebooks from my work at the He Lab, UC Irvine, on microscopic image analysis of nanoparticles.",
        "Covers image loading, drift correction, dataset preparation, model training, inference, and particle area measurement.",
      ],
      link: "https://github.com/Neelansh-Khare/research-scripts-particle-prediction",
    },
    {
      title: "AI File Organizer",
      tech: "Python, sentence-transformers, scikit-learn",
      description: [
        "Clusters documents (PDF, DOCX, PPTX, TXT) by semantic similarity using sentence embeddings and sorts them into folders.",
        "Ships with a GUI, a command-line interface, and cluster visualizations.",
      ],
      link: "https://github.com/Neelansh-Khare/AI-File-Organizer",
    },
    {
      title: "Schwab-AI Portfolio Manager",
      tech: "Python, Schwab API, LLMs",
      description: [
        "Connects to a Charles Schwab account via schwab-py and uses LLMs (OpenAI, Claude, Gemini) to analyze holdings, news, and market data.",
        "Executes trades through a risk-averse strategy with a customizable risk profile, detailed logging, and performance reports.",
      ],
      link: "https://github.com/Neelansh-Khare/tradingScriptBardSchwab",
    },
    {
      title: "Compiler and Interpreter",
      tech: "Python, Graphviz",
      description: [
        "Created a compiler/interpreter for the Tiny language including lexer, parser, and an SSA-form intermediate representation.",
        "Emits a control-flow graph of basic blocks with phi nodes, rendered with Graphviz.",
      ],
      link: "https://github.com/Neelansh-Khare/compiler-tiny",
      image: compilerTinyCfg,
      imageAlt: "Control-flow graph of SSA basic blocks generated by the Tiny compiler",
    },
    {
      title: "Search Engine",
      tech: "Python",
      description: [
        "Implemented indexing, ranking, and query processing for large text corpora with sub-second response.",
        "Optimized for high performance retrieval on custom datasets.",
      ],
      link: "https://github.com/Neelansh-Khare/SearchEngine",
    },
    {
      title: "Fablix",
      tech: "Java, Servlets, JSP, MySQL/PostgreSQL, AWS",
      description: [
        "Full-stack e-commerce web application for browsing and purchasing movies, with TMDB posters and trailers.",
        "Features search and filtering, BCrypt authentication with reCAPTCHA, a server-side shopping cart, and an admin panel.",
      ],
      link: "https://github.com/Neelansh-Khare/Fablix",
    },
  ],
  skills: [
    {
      name: "Languages",
      skills: ["Python", "Java", "C++", "SQL", "JavaScript", "Scala", "Go", "TypeScript", "Shell", "C"],
    },
    {
      name: "Frameworks & Systems",
      skills: [
        "FastAPI",
        "Node.js",
        "Spring",
        "React",
        "Spark",
        "Hadoop",
        "HBase",
        "Kafka",
        "PyTorch",
        "TensorFlow",
        "Docker",
        "Kubernetes",
      ],
    },
    {
      name: "Infra & Tools",
      skills: ["Git", "GitHub Actions", "Jenkins", "AWS", "GCP", "Azure", "PostgreSQL", "MySQL", "MongoDB", "Linux"],
    },
    {
      name: "Areas of Expertise",
      skills: [
        "Backend Systems",
        "Distributed Infrastructure",
        "Machine Learning",
        "Data Pipelines",
        "API Design",
        "Automation",
      ],
    },
    {
      name: "Certifications",
      skills: [
        "AWS Certified Cloud Practitioner",
        "CodePath Technical Interview Prep Program (TIP)",
      ],
    },
    {
      name: "Interests",
      skills: [
        "HackNation Top 10",
        "MLH Hack Week x3",
        "Google Developer Student Club",
        "ACM",
        "Letta Open Source Contributor",
        "PyTorch Open Source Contributor",
        "Ray Open Source Contributor",
        "SF Civic Tech (SafeHome)",
        "MLCollective",
        "Nvidia Developer Program",
        "Guitarist",
      ],
    },
  ],
  contact: {
    email: "kharen@uci.edu",
    phone: "949-992-6803",
    socials: [
      {
        name: "LinkedIn",
        url: "https://linkedin.com/in/neelansh-khare",
        label: "linkedin.com/in/neelansh-khare",
      },
      {
        name: "GitHub",
        url: "https://github.com/Neelansh-Khare",
        label: "github.com/Neelansh-Khare",
      },
      {
        name: "X",
        url: "https://x.com/neelansh_khare",
        label: "x.com/neelansh_khare",
      },
    ],
  },
};
