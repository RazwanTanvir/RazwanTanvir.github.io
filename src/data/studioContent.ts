export type ShelfCategory = 'Data & Healthcare' | 'Web & Tools' | 'Games & Research';
export type WardrobeCompartment = 'hanging' | 'shoes' | 'drawers' | 'hats';

export interface StudioProfile {
  name: string;
  shortName: string;
  greeting: string;
  role: string;
  company: string;
  location: string;
  availability: string;
  email: string;
  bio: string;
  links: {
    github: string;
    linkedin: string;
    scholar: string;
  };
}

export interface ProjectSlot {
  id: string;
  title: string;
  shelfCategory: ShelfCategory;
  artifactShape: 'server' | 'globe' | 'easel' | 'cube' | 'crystal' | 'press';
  year: string;
  tagline: string;
  summary: string;
  tools: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface SkillWardrobeItem {
  id: string;
  name: string;
  compartment: WardrobeCompartment;
  tier: 'Core' | 'Proficient' | 'Tooling' | 'Credential';
  experience: string;
  accentColor: string;
  relatedProjectIds: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  kind: 'frame' | 'trophy' | 'sticky';
  year: string;
  issuer: string;
  note: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  project: string;
}

export interface StudioContent {
  profile: StudioProfile;
  projects: ProjectSlot[];
  skills: SkillWardrobeItem[];
  achievements: AchievementItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
}

/**
 * Single typed data source driving BOTH the interactive Home Studio and Plain View.
 * Project descriptions & showcase order remain modular for easy curation in Phase 4.
 */
export const STUDIO_CONTENT: StudioContent = {
  profile: {
    name: 'Razwan Ahmed Tanvir',
    shortName: 'Razwan',
    greeting: "Hi, I'm Razwan. Welcome to my workspace. Look around.",
    role: 'Data QA Engineer & Software Builder',
    company: 'Abacus Insights',
    location: 'Texas, USA',
    availability: 'Open to thoughtful engineering conversations & collaborations',
    email: 'contact@razwantanvir.com',
    bio: 'Data engineer and software builder specializing in healthcare interoperability, reliable ETL & validation pipelines, and playful interactive web experiences.',
    links: {
      github: 'https://github.com/RazwanTanvir',
      linkedin: 'https://www.linkedin.com/in/raz1tanvir/',
      scholar: 'https://scholar.google.com/citations?user=rlowx24AAAAJ&hl=en',
    },
  },
  projects: [
    {
      id: 'fhir-synthetic-server',
      title: 'FHIR Synthetic Server',
      shelfCategory: 'Data & Healthcare',
      artifactShape: 'server',
      year: '2026',
      tagline: 'End-to-end local HL7 FHIR R4 healthcare platform',
      summary:
        'Docker Compose orchestration of a HAPI FHIR JPA v7 server backed by PostgreSQL 14, ingesting longitudinal Synthea patient records with a React/TypeScript management dashboard.',
      tools: ['TypeScript', 'React', 'HAPI FHIR', 'PostgreSQL', 'Docker'],
      repoUrl: 'https://github.com/RazwanTanvir/fhir-synthetic-server',
    },
    {
      id: 'visa-bulletin-tracker',
      title: 'U.S. Visa Alert Engine',
      shelfCategory: 'Web & Tools',
      artifactShape: 'press',
      year: '2026',
      tagline: 'Automated .gov immigration rule tracker & AI digest',
      summary:
        'Polls the Federal Register API and USCIS Newsroom RSS every 30 minutes, classifies updates by visa category, and summarizes policy changes in plain English.',
      tools: ['JavaScript', 'Federal Register API', 'RSS', 'AI Summarization'],
      repoUrl: 'https://github.com/RazwanTanvir/visa-bulletin-tracker',
    },
    {
      id: 'tour-map-app',
      title: 'Tour Map Playback',
      shelfCategory: 'Web & Tools',
      artifactShape: 'globe',
      year: '2026',
      tagline: 'Interactive road route planner & animated journey recap',
      summary:
        'Vanilla ES-module & Leaflet trip planner with OpenStreetMap geocoding, drag-to-reorder stops, real road routing, and variable-speed animated vehicle playback.',
      tools: ['JavaScript', 'Leaflet', 'Vite', 'OSM'],
      repoUrl: 'https://github.com/RazwanTanvir/tour-map-app',
    },
    {
      id: 'inkposter-game',
      title: 'Inkposter',
      shelfCategory: 'Games & Research',
      artifactShape: 'easel',
      year: '2026',
      tagline: 'Zero-trust multiplayer browser drawing game',
      summary:
        'Mobile-first social deduction drawing game running on the Firebase Spark free tier with anti-cheat enforced via RTDB security rules and salted SHA-256 word commitments.',
      tools: ['React 19', 'TypeScript', 'Tailwind v4', 'Firebase RTDB', 'Canvas'],
      repoUrl: 'https://github.com/RazwanTanvir/inkposter-game',
    },
    {
      id: '3d-tic-tac-toe',
      title: 'QUBIC 3D',
      shelfCategory: 'Games & Research',
      artifactShape: 'cube',
      year: '2026',
      tagline: 'Spatial 3x3x3 Tic-Tac-Toe web game',
      summary:
        'Interactive 3D spatial strategy game built with vanilla HTML, CSS, and JavaScript, deployed live on GitHub Pages.',
      tools: ['JavaScript', 'HTML', 'CSS'],
      repoUrl: 'https://github.com/RazwanTanvir/3d-tic-tac-toe',
      liveUrl: 'https://RazwanTanvir.github.io/3d-tic-tac-toe/',
    },
    {
      id: 'forktree-repo-platform',
      title: 'BlockchainForkTree',
      shelfCategory: 'Data & Healthcare',
      artifactShape: 'crystal',
      year: '2026',
      tagline: 'Multi-chain healthcare governance & BFS/DFS traversal',
      summary:
        'Cross-platform 7-chain EVM implementation with a zero-dependency multi-chain JSON-RPC 2.0 engine and on-chain BFS/DFS fork-tree traversal.',
      tools: ['Node.js', 'Solidity', 'EVM JSON-RPC'],
      repoUrl: 'https://github.com/RazwanTanvir/forktree-repo-platform',
    },
  ],
  skills: [
    {
      id: 'python-pyspark',
      name: 'Python & PySpark',
      compartment: 'hanging',
      tier: 'Core',
      experience: '5+ yrs',
      accentColor: '#1f7a7a',
      relatedProjectIds: ['fhir-synthetic-server'],
    },
    {
      id: 'sql-data-qa',
      name: 'SQL & Data Modeling',
      compartment: 'hanging',
      tier: 'Core',
      experience: '5+ yrs',
      accentColor: '#c86d51',
      relatedProjectIds: ['fhir-synthetic-server'],
    },
    {
      id: 'ts-react',
      name: 'TypeScript & React',
      compartment: 'hanging',
      tier: 'Core',
      experience: '4+ yrs',
      accentColor: '#6e8b6b',
      relatedProjectIds: ['inkposter-game', 'fhir-synthetic-server'],
    },
    {
      id: 'java-spring',
      name: 'Java & Spring Boot',
      compartment: 'hanging',
      tier: 'Proficient',
      experience: '3+ yrs',
      accentColor: '#8c5a3c',
      relatedProjectIds: [],
    },
    {
      id: 'databricks-airflow',
      name: 'Databricks & Airflow',
      compartment: 'shoes',
      tier: 'Tooling',
      experience: '2+ yrs',
      accentColor: '#c86d51',
      relatedProjectIds: [],
    },
    {
      id: 'docker-postgres',
      name: 'Docker & PostgreSQL',
      compartment: 'shoes',
      tier: 'Tooling',
      experience: '4+ yrs',
      accentColor: '#1f7a7a',
      relatedProjectIds: ['fhir-synthetic-server'],
    },
    {
      id: 'firebase-git',
      name: 'Firebase, Git & AWS',
      compartment: 'shoes',
      tier: 'Tooling',
      experience: '4+ yrs',
      accentColor: '#d4a359',
      relatedProjectIds: ['inkposter-game'],
    },
    {
      id: 'healthcare-compliance',
      name: 'HL7 / FHIR, HIPAA & CMS Compliance',
      compartment: 'drawers',
      tier: 'Core',
      experience: '2+ yrs',
      accentColor: '#1f7a7a',
      relatedProjectIds: ['fhir-synthetic-server'],
    },
    {
      id: 'mentorship-teaching',
      name: 'Mentorship & Technical Teaching',
      compartment: 'drawers',
      tier: 'Core',
      experience: '5+ yrs',
      accentColor: '#6e8b6b',
      relatedProjectIds: [],
    },
    {
      id: 'ms-cs-baylor',
      name: 'M.S. Computer Science — Baylor University',
      compartment: 'hats',
      tier: 'Credential',
      experience: '2024',
      accentColor: '#d4a359',
      relatedProjectIds: ['forktree-repo-platform'],
    },
  ],
  achievements: [
    {
      id: 'djournal-paper',
      title: 'DJournal: Blockchain Scientific Paper Review System',
      kind: 'frame',
      year: '2021',
      issuer: 'Published Research Paper',
      note: 'Designed a blockchain-based peer-review platform with a self-adaptive reviewer selection subsystem.',
    },
    {
      id: 'all-detection-paper',
      title: 'Automatic Acute Lymphoblastic Leukemia Detection',
      kind: 'frame',
      year: '2019',
      issuer: 'Published Research Paper',
      note: 'Comparative computer vision analysis for automated leukemia cell detection from blood smear imagery.',
    },
    {
      id: 'icpc-dhaka',
      title: 'ICPC Dhaka Regional — Honorable Mention',
      kind: 'trophy',
      year: '2018',
      issuer: 'ICPC Regional Contest',
      note: 'Placed 69th competing against top collegiate algorithmic programming teams across the region.',
    },
    {
      id: 'ftfl-award',
      title: 'Fast Track Future Leader (FTFL)',
      kind: 'trophy',
      year: '2019',
      issuer: 'ICT Ministry Bangladesh',
      note: 'Selected for leadership and software engineering excellence.',
    },
    {
      id: 'sticky-teaching',
      title: 'Mentored 160+ CS Students',
      kind: 'sticky',
      year: '2017–2024',
      issuer: 'Baylor & East West University',
      note: 'Taught C/C++, Systems Programming, Data Structures, OOP, and Database Systems labs.',
    },
    {
      id: 'sticky-spark',
      title: 'Shipped Multiplayer Game on $0/mo',
      kind: 'sticky',
      year: '2026',
      issuer: 'Inkposter Milestone',
      note: 'Engineered zero-trust anti-cheat strictly inside Firebase Spark RTDB security rules.',
    },
  ],
  experience: [
    {
      id: 'abacus',
      role: 'Data QA Engineer',
      organization: 'Abacus Insights Inc.',
      period: 'Nov 2024 – Present',
      location: 'Boston, MA (Remote, TX)',
      highlights: [
        'Developed ETL & automated data validation pipelines for T-MSIS and health-plan datasets using Airflow, Databricks, PySpark, and SQL.',
        'Maintained 99.5% accuracy on Medicaid datasets while validating HIPAA, CMS-0057, CMS-9115, and HL7 interoperability standards.',
      ],
    },
    {
      id: 'baylor-ta',
      role: 'Teaching Assistant',
      organization: 'Baylor University',
      period: 'Aug 2021 – May 2024',
      location: 'Waco, TX',
      highlights: [
        'Facilitated 10+ weekly lab hours for 60+ students across Intro to Programming (C/C++), Systems Programming, and Data Structures.',
      ],
    },
    {
      id: 'southtech',
      role: 'Software Engineer',
      organization: 'Southtech Group Ltd.',
      period: 'May 2019 – Jul 2021',
      location: 'Dhaka, Bangladesh',
      highlights: [
        'Implemented micro-finance modules, PL/SQL stored procedures, and UiPath migration automations cutting audit time by 80% and migration effort by 70%.',
      ],
    },
  ],
  education: [
    {
      id: 'baylor-ms',
      degree: "Master's in Computer Science",
      institution: 'Baylor University',
      period: '2021 – 2024',
      location: 'Waco, TX',
      project: 'Repository Blockchain for Collaborative Blockchain Ecosystem',
    },
    {
      id: 'ewu-bsc',
      degree: 'B.Sc. in Computer Science',
      institution: 'East West University',
      period: '2015 – 2018',
      location: 'Dhaka, Bangladesh',
      project: 'Scientific Paper Peer-Reviewing System with Blockchain, IPFS, and Smart Contracts',
    },
  ],
};
