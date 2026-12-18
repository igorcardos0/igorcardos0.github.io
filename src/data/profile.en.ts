// English copy. Structure, links, images and tech lists come from profile.ts; only the text changes here.
// Same tone rules as the Portuguese version: sober, concrete, past tense, no hype.
import * as pt from './profile.ts';
import type { Education, Experience, Language, Project, StackGroup } from './profile.ts';

export const person = {
  ...pt.person,
  role: 'Software Engineer · Back-end and Full Stack',
  tagline: 'Node.js, NestJS and TypeScript day to day; Java in Jenkins open source.',
  location: 'Indaiatuba, SP, Brazil',
  resume: '/resume-en.pdf',
};

const periods = {
  'jul/2026 – nov/2026': 'Jul 2026 – Nov 2026',
  'set/2025 – jun/2026': 'Sep 2025 – Jun 2026',
  'nov/2024 – set/2025': 'Nov 2024 – Sep 2025',
  'jan/2024 – ago/2024': 'Jan 2024 – Aug 2024',
  'dez/2022 – jan/2024': 'Dec 2022 – Jan 2024',
} as Record<string, string>;

const expText: Pick<Experience, 'role' | 'summary' | 'groups'>[] = [
  {
    role: 'Full Stack Software Engineer (Mid-level)',
    summary: 'Payments, tracking and apps for the donation campaigns of two NGOs, in an operation of about R$ 20 million per month.',
    groups: [
      {
        title: 'Payments',
        items: [
          'Handled technical onboarding, certification and integration of Stripe, Infopago, Woovi and PayPal, and contributed to automatic failover between providers.',
          'Built a TypeScript payment gateway package with typed errors, reused across the sites.',
          'Implemented payment confirmation through webhooks.',
          'Worked on iCharity, a donation platform with its own gateway, on the front end and Pix.',
        ],
      },
      {
        title: 'Sites and conversion',
        items: [
          'Migrated 10 NGO sites from WordPress to Next.js, keeping URLs and visual identity, with a focus on Core Web Vitals. The new pages contributed to a reported 16% increase in SOS Animal Help monthly revenue.',
          'Rebuilt the webhook panel that confirms donations and sends events to Meta Conversions API, Google Ads, GA4 and Utmify.',
        ],
      },
      {
        title: 'Product, apps and AI',
        items: [
          'Migrated the admin panel from Next.js to Angular because of performance problems when switching between projects.',
          'Extended features in Laravel and NestJS APIs and maintained the React Native/Expo app.',
          'Worked with agents, MCP and RAG (Supabase Vector/pgvector) for paid traffic intelligence.',
          'Built TaskFlow, the internal task system of the sites team.',
        ],
      },
      { title: 'Infrastructure', items: ['Took part in infrastructure and deployment decisions (AWS, DigitalOcean, Docker, GitHub Actions).'] },
    ],
  },
  {
    role: 'Full Stack Software Engineer (Mid-level)',
    summary: 'Atlas, an internal data and automation platform for the paid traffic operation, replacing data that lived in spreadsheets.',
    groups: [
      {
        title: 'Atlas',
        items: [
          'Built Atlas with one other developer, alongside a traffic manager: a single dashboard with Meta Ads, Google Ads, GA4 and Microsoft Clarity for about 30 ad accounts, used by about 15 people.',
          'The back end evolved from Laravel to services in Node.js, NestJS and Python.',
        ],
      },
      {
        title: 'Integrations and automation',
        items: [
          'Wrote integration APIs for Google Ads, Meta Ads and WhatsApp in Node.js and Python.',
          'Built the Python service (FastAPI, APScheduler, Gemini) that analyzed WhatsApp group conversations and sent a report to each coordinator.',
          'Created the ad account balance alert over WhatsApp and n8n automations in which an LLM interprets free-text messages.',
        ],
      },
      {
        title: 'Sites and infrastructure',
        items: [
          'Built React and Next.js pages with forms and conversion events (GA4 and GTM) wired to the sales systems.',
          'Took part in infrastructure and deployment decisions (Docker, GitHub Actions, AWS).',
        ],
      },
    ],
  },
  {
    role: 'Full Stack Software Engineer',
    summary: 'Websites, e-commerce and custom systems for about 15 clients, from restaurants to manufacturers.',
    groups: [
      {
        items: [
          'Ran each project from requirements gathering to deployment.',
          'Delivered institutional sites, landing pages, stores and internal systems that replaced paper and spreadsheet processes.',
          'Integrated Shopify and WordPress when the client needed it.',
          'Handled hosting, domains and maintenance after delivery.',
        ],
      },
    ],
  },
  {
    role: 'IT and Automation Technician',
    summary: 'IT support and infrastructure.',
    groups: [
      {
        items: [
          'Wrote Python scripts that updated games and applications when the machines started at night.',
          'Maintained computers, the local network and the access control system.',
        ],
      },
    ],
  },
  {
    role: 'Full Stack Software Engineer',
    summary: 'Websites and online stores for small businesses.',
    groups: [
      {
        items: [
          'Built websites and online stores with WordPress and PHP.',
          'Started using React and Node.js in client projects.',
          'Worked directly with business owners, from quote to launch and maintenance.',
        ],
      },
    ],
  },
];

export const experience: Experience[] = pt.experience.map((e, i) => ({
  ...e,
  ...expText[i],
  company: e.company === 'Autônomo' ? 'Freelance' : e.company,
  period: periods[e.period] ?? e.period,
}));

const stackTitles: Record<string, string> = {
  'Back-end e APIs': 'Back-end and APIs',
  'Front-end': 'Front-end',
  Dados: 'Data',
  'Pagamentos e integrações': 'Payments and integrations',
  'IA aplicada': 'Applied AI',
  'Cloud e DevOps': 'Cloud and DevOps',
  Testes: 'Testing',
};
export const stack: StackGroup[] = pt.stack.map((g) => ({ ...g, title: stackTitles[g.title] ?? g.title }));

export const academic: Education[] = [
  { title: 'Bachelor of Computer Science', org: 'UniMAX · Centro Universitário Max Planck', date: '2025 – 2029 · in progress' },
];

const certText: Pick<Education, 'title' | 'date' | 'learned'>[] = [
  {
    title: 'Full Stack Web Development (1,230 h)',
    date: 'Dec 2024',
    learned: [
      'Fundamentals: Unix and Shell, Git and GitHub, HTML, CSS and JavaScript, testing with Jest',
      'Front end: TypeScript, React, Redux, Context API and Hooks, automated tests',
      'Back end: Node.js and Express, TypeScript, MySQL with Sequelize, Docker, REST, JWT, layered architecture, unit and integration tests (Mocha, Chai, Sinon), OOP, SOLID and deployment',
      'Computer Science in Python and agile methodologies',
    ],
  },
  {
    title: 'Java with AI (45 h)',
    learned: [
      'Java and OOP: syntax, control flow, classes, inheritance, polymorphism, interfaces, lambdas, Collections, exceptions and debugging',
      'Good practices: SOLID, Clean Code and Design Patterns, from GoF to Spring',
      'Web and Spring: HTTP and APIs, REST APIs with Spring Boot, Spring Data, Spring Security and Spring Cloud OpenFeign',
      'Applied AI: LLM fundamentals, generative AI and agents, and prompt engineering',
      'Final project: a smart API with speech recognition and Spring Boot',
    ],
  },
  {
    title: 'AWS Cloud Practitioner',
    date: 'Apr 2026',
    learned: ['Cloud computing concepts and the main AWS services', 'Complemented by AWS Fundamentals (LinkedIn Learning)'],
  },
  { title: 'Cloud Fundamentals', date: 'Apr 2026', learned: ['Cloud computing concepts'] },
  { title: 'Prompt Engineering', learned: ['Techniques for writing effective prompts for language models'] },
];
export const certificates: Education[] = pt.certificates.map((c, i) => ({ ...c, ...certText[i] }));

export const languages: Language[] = [
  { name: 'Portuguese', level: 'Native' },
  { ...pt.languages[1], name: 'English', level: 'Elementary, moving to intermediate' },
];

export const certificationsUrl = pt.certificationsUrl;
export const tags = pt.tags;

const projText: Record<string, Pick<Project, 'summary' | 'bullets'> & { status?: string; alts: string[] }> = {
  'harbor-vts': {
    summary: 'VTS-style maritime traffic monitoring console: AIS data is ingested, goes through Kafka, is stored in PostGIS and shows up on a map with alerts and replay.',
    bullets: [
      'Kafka pipeline with idempotent consumers, retries and a dead-letter topic; one processor sustained about 2,400 msg/s in load tests.',
      'Alerts for zone entry, speed limits and collision risk by CPA/TCPA.',
      'PostGIS with GiST and BRIN indexes: the visible-area query dropped from 23 ms to 0.41 ms with 200,000 positions.',
      'Role-based access (viewer, operator, admin); JSON logs, /health and Prometheus metrics in every service.',
    ],
    alts: [
      'Harbor VTS console: map of the Port of Santos with simulated vessels, an alerts side panel and a ship list.',
      'Harbor VTS: collision risk alert between two vessels, with the CPA line drawn on the map.',
    ],
  },
  abajur: {
    status: 'In progress',
    summary: 'Desktop app that organizes AI agents as a development team, with a coordinator and specialists, and shows the work live in a pixel art office.',
    bullets: [
      'Team of 41 Claude Code agents: a TechLead, 10 leads (frontend, backend, QA, infra, design and others) and 30 specialists, with permissions by role.',
      'The app follows each agent live and can pause, resume, send messages and approve permissions; it has replay and session metrics (time, tokens, actions).',
      'Native hook client in Rust, over an authenticated named pipe, that masks secrets before writing the event to SQLite.',
      'Project targets: event visible in under 1 s (p95) and sustained ingestion above 500 events/s.',
    ],
    alts: [
      'Abajur: isometric pixel art office with the TechLead delegating to the frontend lead, and the list of active agents on the left.',
      'Abajur: replay of an agent session, with the timeline and playback controls.',
      'Abajur: session metrics with time, tokens and actions per agent.',
    ],
  },
  atlas: {
    summary: 'Internal data and automation platform at V4 Company: campaigns, clients, ad accounts and conversations in one place. Used by about 15 people.',
    bullets: [
      'Built the platform with one other developer: it integrates Meta Ads, Google Ads, GA4 and Microsoft Clarity and tracks about 30 ad accounts (spend, conversions, creatives and balance).',
      'Dashboard in Next.js and TypeScript; Laravel API with JWT also in an httpOnly cookie; integrations in Node.js and Python.',
      'Python service (FastAPI, APScheduler, Gemini) that read WhatsApp groups every 12 h, analyzed the conversations and sent a report to each coordinator.',
      'Took part in infrastructure and deployment decisions (Docker, GitHub Actions, AWS).',
    ],
    alts: ['Atlas: overview dashboard with CPA, conversion rate, ROAS, conversions, sales pipeline, reach, bottleneck analysis and budget pacing.'],
  },
  'donations-dashboard': {
    summary: 'Fundraising dashboard for NGO campaigns driven by paid traffic: Pix donations confirmed by webhook, conversion and the source of each donation. Built in Angular, it replaced the previous Next.js version.',
    bullets: [
      'Overview with period comparison, a live donation feed and where Pix payments stalled.',
      'Donation list with saved views, grouped filters, inline editing, bulk actions and CSV export.',
      'Per-project scope, permission-based menu and a command palette (Ctrl+K) with donor search.',
      'Backend simulated with MSW (latency, errors, session expiry) to run without a server; rules tested with Vitest and flows with Playwright.',
    ],
    alts: [
      'Painel SOS: daily overview with started checkouts, paid donations, amount raised, conversion and a live donation feed, with simulated data.',
      'Painel SOS: conversion analysis by browser and OS, with an estimate of recoverable donations, with simulated data.',
    ],
  },
  faro: {
    summary: 'Management system for a small agency: leads, CRM, proposals, projects, finances with profit sharing between partners, and a password vault.',
    bullets: [
      'Lead search on Google Maps and OpenStreetMap, with contacts found on the company website, opportunity scoring and duplicate detection.',
      'Profit split per sale (gross, taxes, costs, reserve, commission, profit) and payroll, in rules shared between the front end and the API.',
      'Per-module permissions checked on the server for every command; session in an httpOnly cookie, argon2id, CSRF and a vault with AES-256-GCM.',
      'Billing through Asaas and a desktop lead collector that exports CSV to the CRM.',
    ],
    alts: [
      'Faro: kanban CRM with deals in the New, Contacted, Diagnosis and Proposal sent stages, with fictitious companies.',
      'Faro: finance screen with receivables and payments for the month, with simulated data.',
    ],
  },
  taskflow: {
    summary: 'Task management PWA with time tracking per status, built for the team behind an NGO’s fundraising sites.',
    bullets: [
      'Kanban, list and per-developer views, with filters by priority, category, project and due date; dashboard and change history.',
      'Time per status: estimate set by the admin, automatic counting in To do and Done, a timer in In progress and In review.',
      'Backend-for-frontend: the browser only talks to Next.js, which forwards the JWT kept in an httpOnly cookie to the NestJS API.',
      'Demo mode without a backend, with state in a compressed cookie isolated per browser; installable PWA with push.',
    ],
    alts: [
      'TaskFlow: kanban with tasks in To do, In progress, In review and Done, timers and due dates, with demo data.',
      'TaskFlow: dashboard with task counts by status, deliveries per week and load per developer, with demo data.',
    ],
  },
  bitenglish: {
    summary: 'Free, mobile-first PWA for learning English vocabulary with pixel art mini-games.',
    bullets: [
      'Mini-games and levels generated from a JSON content pack validated by schema.',
      'Accounts, classes, chat and an admin area with the rules in the database (Supabase RLS), tested with pgTAP.',
      'Offline-capable PWA; design tokens in DTCG format with WCAG contrast checks.',
      'CI with gitleaks, Semgrep, OSV-Scanner and E2E tests on mobile Chromium and WebKit.',
    ],
    alts: [
      'BitEnglish: four app screens on a phone — home with the daily goal, memory game, class ranking and class management.',
      'BitEnglish: the mascot Bit, a pixel art crow, in several expressions.',
    ],
  },
};
const linkLabels: Record<string, string> = { Código: 'Code', 'Coletor de leads': 'Lead collector' };

export const projects: Project[] = pt.projects.map((p) => {
  const t = projText[p.slug];
  return {
    ...p,
    status: t.status ?? p.status,
    summary: t.summary,
    bullets: t.bullets,
    shots: p.shots.map((s, i) => ({ ...s, alt: t.alts[i] ?? s.alt })),
    links: p.links.map((l) => ({ ...l, label: linkLabels[l.label] ?? l.label })),
  };
});

export const jenkins = {
  ...pt.jenkins,
  subtitle: 'Active contributor and maintainer of the Artifact Deployer and Chuck Norris plugins, expanding to other plugins in the ecosystem.',
  line: 'I work on issues, pull requests and code reviews.',
  tech: pt.jenkins.tech.map((t) => t.replace('e execução em agente remoto', 'and remote agent execution')),
};
