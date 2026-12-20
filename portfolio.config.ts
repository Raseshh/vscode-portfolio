import type { IconType } from 'react-icons';
import {
  VscAccount,
  VscCode,
  VscEdit,
  VscGithubAlt,
  VscHome,
  VscMail,
  VscSettings,
  VscVscode,
} from 'react-icons/vsc';
import {
  SiAmazonwebservices,
  SiApachekafka,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithubactions,
  SiGo,
  SiGrafana,
  SiHtml5,
  SiIntellijidea,
  SiJavascript,
  SiJira,
  SiJunit5,
  SiMongodb,
  SiNodedotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiSpring,
  SiSpringboot,
  SiSpringsecurity,
  SiTerraform,
  SiTypescript,
} from 'react-icons/si';

import { Project } from '@/types';

// Everything personal about the portfolio lives here. Edit this file to make
// the template your own; pages and components read from it.

export const profile = {
  name: 'Rasesh Nagendra',
  role: 'Full Stack Developer. I fix both the stuff you see and the stuff you break but can’t see.',
  currentPosition: 'Ex Software Engineering Intern at Hindustan Aeronautics Limited (HAL)',
  location: 'Bengaluru, India',
  // TODO: update after Vercel deploy
  siteUrl: 'https://rasesh-portfolio.vercel.app',
  // TODO: point at your fork, not the template repo
  repository: 'https://github.com/Raseshh/vscode-portfolio',
  metaDescription:
    'Rasesh Nagendra is a full-stack engineer building Java/Spring Boot services and RAG-based tooling.',
  ogDescription:
    'Full-stack engineer. Java/Spring Boot by day, RAG pipelines by night.',
  keywords: [
    'rasesh nagendra',
    'rasesh',
    'nagendra',
    'full stack developer portfolio',
    'java developer',
    'spring boot developer',
    'rasesh nagendra portfolio',
    'vscode-portfolio',
  ],
  intro:
    'Full-stack engineer. Java/Spring Boot by day, RAG pipelines by night. I make APIs faster and codebases answer questions about themselves.',
  bio: [
    "I’m Rasesh, a full-stack engineer in Bengaluru. I enjoy the parts of engineering that don’t demo well — query optimization, edge cases, and test coverage. At HAL I built and improved Java/Spring Boot services for flight-plan and route validation. I also built devPilot, a RAG-based codebase assistant for asking questions about a repository. I write Java, dabble in Go, and like fast APIs and honest code reviews.",
  ],
  beyondCode:
    'Aside from programming and writing, I enjoy reading dystopian novels, listening to calm piano music, or just enjoying some downtime.',
};

export interface Social {
  id: string;
  handle: string;
  href: string;
}

export const socials: Social[] = [
  
  {
    id: 'email',
    handle: 'rasesh2k15@gmail.com',
    href: 'mailto:rasesh2k15@gmail.com',
  },
  {
    id: 'github',
    handle: 'Raseshh',
    href: 'https://github.com/Raseshh',
  },
  {
    id: 'linkedin',
    handle: 'raseshh',
    href: 'https://www.linkedin.com/in/raseshh',
  },
  {
    id: 'peerlist',
    handle: 'raseshh',
    href: 'https://peerlist.io/raseshh',
  },
  {
    id: 'devto',
    handle: '@rasesh',
    href: 'https://dev.to/rasesh',
  }
];

export const getSocial = (id: string) => socials.find(s => s.id === id);

export interface Experience {
  role: string;
  company?: string;
  period: string;
  highlights?: string[];
  description?: string;
}

export const experience: Experience[] = [
  {
    role: 'Software Engineering Intern',
    company: 'HAL (Hindustan Aeronautics Limited)',
    period: 'Jan 2026 - April 2026',
    highlights: [
      'Built and maintained 9 REST endpoints and integration logic in Java/ Spring Boot for flight-plan and route validation workflows in an enterprise environment, supporting operations engineers during a pilot rollout',
      'Reduced p95 API latency from about 1.8s to 450ms on a 15k-row flight-plan/route-validation table by refactoring Spring Data JPA queries and adding composite indexes, measured with JMeter before/after runs on the same staging environment and dataset.',
      'Collaborated with senior engineers on code reviews, debugging, and defect resolution across route validation, closing 6 tracked defects in Jira, and implemented a Spring Security + JWT role-based access layer for 4 roles',
      'Authored 30 JUnit 5 and Mockito tests covering valid submissions, invalid routes, duplicate submissions, and null/edge-case inputs, raising service-layer line coverage from 34% to 82% (JaCoCo).',
    ],
  },
];

// Your skills, shown as installed extensions in the Extensions view. Each one
// gets a detail page at /extensions/<id>.
export interface Extension {
  id: string;
  name: string;
  publisher: string;
  category: string;
  icon: IconType;
  // Brand color for the icon
  color: string;
  // One-liner shown in the extensions list
  description: string;
  // Longer write-up shown on the extension's detail page
  details?: string;
  // Shown where VS Code shows the version, e.g. "4 years"
  experience?: string;
}

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * ICON PLACEHOLDER SWAP GUIDE
 * ─────────────────────────────────────────────────────────────────────────────
 * Every entry below currently uses an icon that's already imported in this
 * file (marked with `// TODO: replace with Si…`). When you're ready:
 *
 *   1. Add the new icons to the `react-icons/si` import at the top.
 *   2. Replace each placeholder icon with the suggested one.
 *
 * Suggested import for each extension:
 *   java              → SiOpenjdk
 *   python            → SiPython
 *   go                → SiGo
 *   spring-boot       → SiSpringboot
 *   spring-security   → SiSpringsecurity   (or SiSpring)
 *   spring-data-jpa   → SiSpring
 *   spring-ai         → SiSpring
 *   kafka             → SiApachekafka
 *   gin               → SiGo
 *   postgresql        → SiPostgresql
 *   pgvector          → SiPostgresql
 *   redis             → SiRedis
 *   docker            → SiDocker
 *   aws               → SiAmazonwebservices  (SiAmazonaws on older react-icons)
 *   github-actions    → SiGithubactions
 *   terraform         → SiTerraform
 *   grafana           → SiGrafana
 *   junit-mockito     → SiJunit5
 *   jira              → SiJira
 *   intellij          → SiIntellijidea
 *
 * Note: `SiSpringsecurity`, `SiAmazonwebservices`, and `SiIntellijidea` only
 * exist in recent react-icons versions (v5+). If `npm i` errors on them,
 * fall back to `SiSpring`, `SiAmazonaws`, and `SiJetbrains`.
 */
export const extensions: Extension[] = [
  // ───────────────────────────── Languages ─────────────────────────────
  {
    id: 'java',
    name: 'Java',
    publisher: 'Oracle',
    category: 'Languages',
    icon: SiOpenjdk, // TODO: replace with SiOpenjdk
    color: '#f89820',
    description: 'My primary language for backend services and enterprise work.',
    details:
      'Java is where I do my heaviest lifting — Spring Boot services at HAL, the four-service Patient Management System, and the Spring AI pipeline behind devPilot. Comfortable with Java 17+, streams, and the JVM ecosystem.',
    experience: '3 years',
  },
  {
    id: 'python',
    name: 'Python',
    publisher: 'Python Software Foundation',
    category: 'Languages',
    icon: SiPython, // TODO: replace with SiPython
    color: '#3776ab',
    description: 'Scripting, automation, and quick experiments.',
    experience: '2 years',
  },
  {
    id: 'go',
    name: 'Go',
    publisher: 'Google',
    category: 'Languages',
    icon: SiGo, // TODO: replace with SiGo
    color: '#00add8',
    description: 'Small, fast HTTP services with the Gin framework.',
    details:
      'I have built lightweight HTTP services with Go and Gin — handy when a Spring Boot service is overkill and startup time matters.',
    experience: '1 year',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    publisher: 'Ecma International',
    category: 'Languages',
    icon: SiJavascript,
    color: '#f7df1e',
    description: 'The language of every frontend I have shipped.',
    experience: '2 years',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    publisher: 'Microsoft',
    category: 'Languages',
    icon: SiTypescript,
    color: '#3178c6',
    description: 'My default for anything beyond a quick script.',
    details:
      'Strict mode on, types as documentation. I use TypeScript on React frontends — including the devPilot UI and this portfolio.',
    experience: '2 years',
  },
  {
    id: 'html-css',
    name: 'HTML/CSS',
    publisher: 'W3C',
    category: 'Languages',
    icon: SiHtml5,
    color: '#e34f26',
    description: 'Semantic markup and layouts that hold up on every screen.',
    experience: '3 years',
  },

  // ───────────────────────────── Backend ─────────────────────────────
  {
    id: 'spring-boot',
    name: 'Spring Boot',
    publisher: 'VMware Tanzu',
    category: 'Backend',
    icon: SiSpringboot, // TODO: replace with SiSpringboot
    color: '#6db33f',
    description: 'The framework I reach for when building production-grade services.',
    details:
      "Spring Boot is at the center of everything I have shipped — the HAL flight-plan and route-validation services, the four-service Patient Management System, and the devPilot API. Comfortable with auto-configuration, dependency injection, and Spring's opinionated defaults.",
    experience: '2 years',
  },
  {
    id: 'spring-security',
    name: 'Spring Security + JWT',
    publisher: 'VMware Tanzu',
    category: 'Backend',
    icon: SiSpringsecurity, // TODO: replace with SiSpringsecurity
    color: '#6db33f',
    description: 'Role-based auth layers and JWT-protected APIs.',
    details:
      'At HAL, I implemented a Spring Security + JWT role-based access layer for 4 roles. In the Patient Management System, I built JWT-protected APIs at the gateway.',
    experience: '1 year',
  },
  {
    id: 'spring-data-jpa',
    name: 'Spring Data JPA',
    publisher: 'VMware Tanzu',
    category: 'Backend',
    icon: SiSpring, // TODO: replace with SiSpring
    color: '#6db33f',
    description: 'Refactoring queries and adding composite indexes to cut latency.',
    details:
      'At HAL I refactored Spring Data JPA queries and added composite indexes on a 15k-row flight-plan/route-validation table, bringing p95 latency down from ~1.8s to ~450ms (measured with JMeter).',
    experience: '1 year',
  },
  {
    id: 'spring-ai',
    name: 'Spring AI',
    publisher: 'VMware Tanzu',
    category: 'Backend',
    icon: SiSpring, // TODO: replace with SiSpring
    color: '#6db33f',
    description: 'Building RAG pipelines and AI-backed services in the Spring ecosystem.',
    details:
      'devPilot is built on Spring AI — GitHub OAuth2 sync, token-aware chunking, batched pgvector writes, repository-scoped semantic retrieval, and SSE-streamed responses with source-file citations.',
    experience: '6 months',
  },
  {
    id: 'kafka',
    name: 'Apache Kafka',
    publisher: 'Apache Software Foundation',
    category: 'Backend',
    icon: SiApachekafka, // TODO: replace with SiApachekafka
    color: '#ffffff',
    description: 'Event-driven pipelines between microservices.',
    details:
      'In the Patient Management System, the Patient service publishes patient events to Kafka and the Analytics service consumes them — backed by PostgreSQL for patient and auth data.',
    experience: '1 year',
  },
  {
    id: 'gin',
    name: 'Gin',
    publisher: 'Go community',
    category: 'Backend',
    icon: SiGo, // TODO: replace with SiGo
    color: '#00add8',
    description: 'Minimal Go web framework for lightweight HTTP services.',
    experience: '1 year',
  },

  // ───────────────────────────── Frontend ─────────────────────────────
  {
    id: 'react',
    name: 'React',
    publisher: 'Meta',
    category: 'Frontend',
    icon: SiReact,
    color: '#61dafb',
    description:
      'Building interactive UIs — the devPilot dashboard, this portfolio, and other projects.',
    details:
      'React powers the devPilot frontend: GitHub OAuth2 login, repository selection, live indexing progress, and SSE-streamed chat answers with source-file citations.',
    experience: '2 years',
  },

  // ───────────────────────────── Databases ─────────────────────────────
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    publisher: 'PostgreSQL Global Development Group',
    category: 'Databases',
    icon: SiPostgresql, // TODO: replace with SiPostgresql
    color: '#4169e1',
    description: 'Relational backbone for every backend I have built.',
    details:
      'Used across HAL services, the Patient Management System, and devPilot — including query refactoring and index tuning to cut p95 latency.',
    experience: '2 years',
  },
  {
    id: 'pgvector',
    name: 'pgvector',
    publisher: 'pgvector project',
    category: 'Databases',
    icon: SiPostgresql, // TODO: replace with SiPostgresql
    color: '#4169e1',
    description: 'Vector embeddings inside PostgreSQL for semantic retrieval.',
    details:
      'devPilot stores chunk embeddings in pgvector and performs repository-scoped semantic retrieval — batched writes, filtered queries, and citation-aware responses.',
    experience: '6 months',
  },
  {
    id: 'redis',
    name: 'Redis',
    publisher: 'Redis Ltd.',
    category: 'Databases',
    icon: SiRedis, // TODO: replace with SiRedis
    color: '#dc382d',
    description: 'Caching and lightweight in-memory data needs.',
    experience: '1 year',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    publisher: 'MongoDB Inc.',
    category: 'Databases',
    icon: SiMongodb,
    color: '#47a248',
    description: 'Document storage for side projects.',
    experience: '1 year',
  },

  // ───────────────────────────── DevOps ─────────────────────────────
  {
    id: 'docker',
    name: 'Docker',
    publisher: 'Docker Inc.',
    category: 'DevOps',
    icon: SiDocker, // TODO: replace with SiDocker
    color: '#2496ed',
    description: 'Containerizing services for environment-agnostic deployments.',
    details:
      'All four microservices in the Patient Management System are containerized with Docker, plus integration tests to keep the deployment story clean.',
    experience: '2 years',
  },
  {
    id: 'aws',
    name: 'AWS',
    publisher: 'Amazon',
    category: 'DevOps',
    icon: SiAmazonwebservices, // TODO: replace with SiAmazonwebservices
    color: '#ff9900',
    description: 'EC2, S3, RDS, and CloudWatch for deploying services.',
    experience: '1 year',
  },
  {
    id: 'github-actions',
    name: 'GitHub Actions',
    publisher: 'GitHub',
    category: 'DevOps',
    icon: SiGithubactions, // TODO: replace with SiGithubactions
    color: '#2088ff',
    description: 'CI/CD pipelines for builds, tests, and deployments.',
    experience: '1 year',
  },
  {
    id: 'terraform',
    name: 'Terraform',
    publisher: 'HashiCorp',
    category: 'DevOps',
    icon: SiTerraform, // TODO: replace with SiTerraform
    color: '#7b42bc',
    description: 'Infrastructure as code for repeatable cloud setups.',
    experience: '1 year',
  },
  {
    id: 'grafana',
    name: 'Grafana',
    publisher: 'Grafana Labs',
    category: 'DevOps',
    icon: SiGrafana, // TODO: replace with SiGrafana
    color: '#f46800',
    description: 'Dashboards for observing services in production.',
    experience: '1 year',
  },

  // ───────────────────────────── Tools ─────────────────────────────
  {
    id: 'git',
    name: 'Git',
    publisher: 'Software Freedom Conservancy',
    category: 'Tools',
    icon: SiGit,
    color: '#f05032',
    description: 'Version control, rebases and all.',
    experience: '3 years',
  },
  {
    id: 'junit-mockito',
    name: 'JUnit & Mockito',
    publisher: 'JUnit / Mockito',
    category: 'Tools',
    icon: SiJunit5, // TODO: replace with SiJunit5
    color: '#25a162',
    description: 'Unit tests that actually catch bugs — not just cover lines.',
    details:
      'At HAL I authored 30 JUnit 5 + Mockito tests covering valid submissions, invalid routes, duplicate submissions, and null/edge-case inputs — raising service-layer line coverage from 34% to 82% (JaCoCo).',
    experience: '1 year',
  },
  {
    id: 'jira',
    name: 'Jira',
    publisher: 'Atlassian',
    category: 'Tools',
    icon: SiJira, // TODO: replace with SiJira
    color: '#0052cc',
    description: 'Tracked defects and sprint work during the HAL internship.',
    experience: '6 months',
  },
  {
    id: 'intellij',
    name: 'IntelliJ IDEA',
    publisher: 'JetBrains',
    category: 'Tools',
    icon: SiIntellijidea, // TODO: replace with SiIntellijidea
    color: '#fe315d',
    description: 'My IDE for Java and Spring Boot work.',
    experience: '2 years',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    publisher: 'Microsoft',
    category: 'Tools',
    icon: VscVscode,
    color: '#0098ff',
    description: 'Where I spend my days, hence this portfolio.',
    experience: '3 years',
  },
];

export const getExtension = (id: string) => extensions.find(e => e.id === id);

// Extension names grouped by category, in the order they're listed above
export const skills = extensions.reduce<Record<string, string[]>>(
  (groups, { category, name }) => {
    (groups[category] ??= []).push(name);
    return groups;
  },
  {}
);

export const writing = [
  { name: 'DEV.to', href: 'https://dev.to/rasesh' },
];

export const projects: Project[] = [
  {
    title: 'devPilot',
    description:
      'Connect your GitHub account, sync repositories, index source code into vector embeddings, and chat with your codebase using AI-powered answers with file citations.',
    logo: '/logos/driwwwle.svg', // TODO: replace with your own logo file
    link: 'https://github.com/Raseshh/Retrieval-Augmented-Generation-codebase-assistant/tree/main',
    slug: 'driwwwle', // keep slug — the detail markdown lives at this path
  },
  {
    title: 'Patient Management System',
    description:
      'Event-driven microservices architecture for managing patient records, billing, and analytics — with a Kafka pipeline and gRPC inter-service contracts.',
    logo: '/logos/vsc.svg', // TODO: replace with your own logo file
    link: 'https://github.com/Raseshh/java-spring-microservices',
    slug: 'vscode-portfolio', // keep slug — the detail markdown lives at this path
  },
  {
  title: 'Distributed File System',
  description:
    'A distributed file system built from scratch in Go — chunked storage, replication, and node coordination.',
  logo: '/logos/distributed-fs.svg',
  link: 'https://github.com/Raseshh/distributed-file-system-go',
  slug: 'distributed-fs', // or keep an existing slug placeholder if detail markdown is needed
}
];

export interface Route {
  path: string;
  label: string;
  // Activity bar and command palette icon
  icon: IconType;
  // Where the route's icon sits in the activity bar, if at all. The Explorer,
  // Search and Extensions views always sit at the top.
  activityBar?: 'top' | 'bottom';
  // Second key of the "G <key>" navigation chord
  shortcut?: string;
  // Routes with a file appear in the explorer and tabs bar
  file?: {
    name: string;
    icon: string;
  };
}

export const routes: Route[] = [
  {
    path: '/',
    label: 'Home',
    icon: VscHome,
    shortcut: 'h',
    file: { name: 'home.tsx', icon: '/logos/react_icon.svg' },
  },
  {
    path: '/about',
    label: 'About',
    icon: VscAccount,
    activityBar: 'bottom',
    shortcut: 'a',
    file: { name: 'about.html', icon: '/logos/html_icon.svg' },
  },
  {
    path: '/contact',
    label: 'Contact',
    icon: VscMail,
    activityBar: 'top',
    shortcut: 'c',
    file: { name: 'contact.css', icon: '/logos/css_icon.svg' },
  },
  {
    path: '/projects',
    label: 'Projects',
    icon: VscCode,
    activityBar: 'top',
    shortcut: 'p',
    file: { name: 'projects.js', icon: '/logos/js_icon.svg' },
  },
  {
    path: '/articles',
    label: 'Articles',
    icon: VscEdit,
    activityBar: 'top',
    shortcut: 'r',
    file: { name: 'articles.json', icon: '/logos/json_icon.svg' },
  },
  {
    path: '/github',
    label: 'GitHub',
    icon: VscGithubAlt,
    activityBar: 'top',
    shortcut: 'g',
    file: { name: 'github.md', icon: '/logos/markdown_icon.svg' },
  },
  {
    path: '/settings',
    label: 'Settings',
    icon: VscSettings,
    activityBar: 'bottom',
    shortcut: 's',
  },
];

export const fileRoutes = routes.filter(
  (route): route is Route & { file: NonNullable<Route['file']> } =>
    route.file !== undefined
);
