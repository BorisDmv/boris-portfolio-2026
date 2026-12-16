export type ArchTrackKey = 'agents' | 'rag' | 'vue' | 'go'

export interface ArchStep {
  code: string
  name: string
  detail: string
}

export interface ArchTrack {
  key: ArchTrackKey
  num: string
  tabLabel: string
  title: string
  summary: string
  steps: ArchStep[]
  tags: string[]
}

export type SkillCategory = 'all' | 'frontend' | 'backend' | 'mobile-ai' | 'tools'

export interface SkillItem {
  name: string
  meta: string
  category: Exclude<SkillCategory, 'all'>
}

export interface ExperienceHighlight {
  lead?: string
  text: string
  boldTerms?: string[]
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  current?: boolean
  bullets: Array<{
    prefix?: string
    text: string
  }>
}

export interface EducationItem {
  period: string
  title: string
  organization: string
}

export interface LanguageItem {
  name: string
  level: string
}

export const PROFILE = {
  initials: 'BD',
  name: 'Boris Dimitrov',
  shortTitle: 'Software Engineer',
  roleHeadline: 'Software Engineer — Frontend, Mobile, Go APIs & AI Systems',
  city: 'Sofia',
  location: 'Sofia, Bulgaria',
  year: '2026',
  email: 'borisdimitrov1998@gmail.com',
  phone: '+359 876079546',
  githubUrl: 'https://github.com/BorisDmv',
  githubLabel: 'github.com/BorisDmv',
  cvUrl: '/Boris-Dimitrov-CV.pdf',
  seoTitle: 'Boris Dimitrov — Software Engineer (2026)',
  seoDescription:
    '2026 Software Engineer portfolio of Boris Dimitrov (Sofia, Bulgaria): Vue 3 Composition API, PrimeVue, Tailwind CSS, Flutter, Go APIs, RAG bot, and AI agent workflows.',
} as const

export const NAV_LINKS = [
  { href: '#architecture', label: 'Architecture' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
] as const

export const ARCH_TRACKS: ArchTrack[] = [
  {
    key: 'agents',
    num: '01',
    tabLabel: 'AI Agents & Copilot Workflow',
    title: 'AI Agents & GitHub Copilot Engineering Workflow',
    summary:
      'Combining GitHub Copilot, autonomous AI agents, and current LLMs with human engineering judgment for faster, cleaner delivery.',
    steps: [
      {
        code: 'STEP 01',
        name: 'Context & Scoping',
        detail: 'Define requirements, affected modules, and acceptance criteria before editing.',
      },
      {
        code: 'STEP 02',
        name: 'Agent Execution',
        detail: 'Use GitHub Copilot & AI agents for multi-file edits, scaffolding, and diffs.',
      },
      {
        code: 'STEP 03',
        name: 'LLM Reasoning',
        detail: 'Leverage current LLMs to untangle edge cases, migrations, and API contracts.',
      },
      {
        code: 'STEP 04',
        name: 'Verification',
        detail: 'Review every diff line-by-line and validate with unit & E2E tests.',
      },
    ],
    tags: ['GitHub Copilot', 'AI Agents', 'Current LLMs', 'Code Review', 'Unit & E2E Testing'],
  },
  {
    key: 'rag',
    num: '02',
    tabLabel: 'Custom RAG Bot Architecture',
    title: 'Custom RAG Bot Architecture',
    summary:
      'Retrieval-Augmented Generation pipeline built to ground LLM responses in curated documents and domain knowledge.',
    steps: [
      {
        code: 'STEP 01',
        name: 'Document Ingestion',
        detail: 'Parse and clean source documents into structured text segments.',
      },
      {
        code: 'STEP 02',
        name: 'Chunking & Embeddings',
        detail: 'Split content with overlap and generate vector embeddings for search.',
      },
      {
        code: 'STEP 03',
        name: 'Semantic Retrieval',
        detail: 'Query relevant top-K passages matching the user question.',
      },
      {
        code: 'STEP 04',
        name: 'Grounded Generation',
        detail: 'Pass retrieved context to the LLM to produce accurate, cited answers.',
      },
    ],
    tags: ['RAG Bot', 'Embeddings', 'Vector Search', 'Context Grounding', 'LLMs'],
  },
  {
    key: 'vue',
    num: '03',
    tabLabel: 'Vue 3 + PrimeVue Enterprise Frontend',
    title: 'Vue 3 (Composition API) + PrimeVue Enterprise Frontend',
    summary:
      'Modular, maintainable frontend architecture using Vue 3 Composition API, PrimeVue components, and Tailwind CSS.',
    steps: [
      {
        code: 'STEP 01',
        name: 'Composition API',
        detail: 'Organize reactive state and reusable logic cleanly with composables.',
      },
      {
        code: 'STEP 02',
        name: 'PrimeVue UI Suite',
        detail: 'Deliver accessible tables, forms, dialogs, and workflows consistently.',
      },
      {
        code: 'STEP 03',
        name: 'Tailwind Styling',
        detail: 'Build responsive layouts and spacing with utility-first styling.',
      },
      {
        code: 'STEP 04',
        name: 'Migration & SEO',
        detail: 'Support incremental Vue migrations, performance tuning, and SEO.',
      },
    ],
    tags: ['Vue 3', 'Composition API', 'PrimeVue', 'Tailwind CSS', 'TypeScript', 'NuxtJS'],
  },
  {
    key: 'go',
    num: '04',
    tabLabel: 'Go Backend APIs & Databases',
    title: 'Go (Golang) Backend APIs & Databases',
    summary:
      'Side-project backend services written in Go with explicit error handling, clean endpoints, and relational storage.',
    steps: [
      {
        code: 'STEP 01',
        name: 'HTTP API Layer',
        detail: 'Expose structured JSON REST endpoints with clean routing and middleware.',
      },
      {
        code: 'STEP 02',
        name: 'Go Service Logic',
        detail: 'Use explicit error handling, interfaces, and lightweight concurrency.',
      },
      {
        code: 'STEP 03',
        name: 'SQL Persistence',
        detail: 'Store and query structured data reliably with PostgreSQL and MySQL.',
      },
      {
        code: 'STEP 04',
        name: 'API Verification',
        detail: 'Test endpoints and payloads thoroughly with Postman and automated checks.',
      },
    ],
    tags: ['Go (Golang)', 'REST APIs', 'PostgreSQL', 'MySQL', 'Postman'],
  },
]

export const SKILL_FILTERS: Array<{ id: SkillCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend & UI' },
  { id: 'backend', label: 'Backend & Data' },
  { id: 'mobile-ai', label: 'Mobile & AI' },
  { id: 'tools', label: 'Tools & Design' },
]

export const SKILLS: SkillItem[] = [
  { name: 'Vue.js (Vue 3)', meta: 'Composition API', category: 'frontend' },
  { name: 'PrimeVue', meta: 'UI Component Library', category: 'frontend' },
  { name: 'Tailwind CSS', meta: 'Utility Styling', category: 'frontend' },
  { name: 'JavaScript', meta: 'Modern ES & DOM', category: 'frontend' },
  { name: 'TypeScript', meta: 'Typed Interfaces', category: 'frontend' },
  { name: 'NuxtJS', meta: 'SSR & Web Apps', category: 'frontend' },
  { name: 'ReactJS', meta: 'Component UI', category: 'frontend' },
  { name: 'HTML & CSS', meta: 'Semantic & Responsive', category: 'frontend' },

  { name: 'Go (Golang)', meta: 'Free-Time Backend APIs', category: 'backend' },
  { name: 'PostgreSQL', meta: 'Relational Database', category: 'backend' },
  { name: 'MySQL', meta: 'Relational Database', category: 'backend' },
  { name: 'Python', meta: 'Scripting & AI Tooling', category: 'backend' },
  { name: 'Rust', meta: 'Systems Programming', category: 'backend' },

  { name: 'Flutter', meta: 'Cross-Platform Mobile', category: 'mobile-ai' },
  { name: 'GitHub Copilot', meta: 'Daily AI Coding Workflow', category: 'mobile-ai' },
  { name: 'AI Agents & LLMs', meta: 'Agentic Workflows', category: 'mobile-ai' },
  { name: 'RAG Bot', meta: 'Retrieval-Augmented Q&A', category: 'mobile-ai' },

  { name: 'Unit & E2E Testing', meta: 'Automated Quality', category: 'tools' },
  { name: 'Git', meta: 'Version Control', category: 'tools' },
  { name: 'Postman', meta: 'API Testing', category: 'tools' },
  { name: 'Visual Studio & JetBrains', meta: 'IDEs', category: 'tools' },
  { name: 'Figma & Photoshop', meta: 'UI & Graphic Design', category: 'tools' },
]

export const EDUCATION: EducationItem[] = [
  {
    period: '10/2018 - 06/2022',
    title: 'BSc in Multimedia and Computer Graphics',
    organization: 'New Bulgarian University • Sofia',
  },
  {
    period: '09/2012 - 05/2017',
    title: 'Professional High School',
    organization: 'PGAVT "A.C.Popov" • Sofia',
  },
]

export const LANGUAGES: LanguageItem[] = [
  { name: 'Bulgarian', level: 'Native or Bilingual Proficiency' },
  { name: 'English', level: 'Full Professional Proficiency' },
]
