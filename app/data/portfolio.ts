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
  roleHeadline: 'Software Engineer — Web, Mobile & Backend',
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
    'Portfolio of Boris Dimitrov, a software engineer in Sofia building web and mobile applications and backend services, with an AI-assisted development workflow.',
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
    tabLabel: 'AI-assisted development',
    title: 'Using AI as a development partner',
    summary:
      'I use AI tools to help with development while staying responsible for the decisions, code, and results.',
    steps: [
      {
        code: 'STEP 01',
        name: 'Understand the task',
        detail: 'Start with the problem, relevant context, and what a successful result should do.',
      },
      {
        code: 'STEP 02',
        name: 'Work with AI',
        detail: 'Use assistants and agents to explore solutions and help implement changes.',
      },
      {
        code: 'STEP 03',
        name: 'Apply judgment',
        detail: 'Evaluate suggestions, consider edge cases, and refine the implementation.',
      },
      {
        code: 'STEP 04',
        name: 'Review and test',
        detail: 'Review the changes and use appropriate tests to check that they work.',
      },
    ],
    tags: ['GitHub Copilot', 'AI Agents', 'Current LLMs', 'Code Review', 'Unit & E2E Testing'],
  },
  {
    key: 'rag',
    num: '02',
    tabLabel: 'AI systems',
    title: 'AI-powered applications: a RAG example',
    summary:
      'AI can support many kinds of applications. One example of my work is a custom question-answering bot that searches documents before responding, an approach known as retrieval-augmented generation (RAG).',
    steps: [
      {
        code: 'STEP 01',
        name: 'Prepare documents',
        detail: 'Turn source documents into text the system can search.',
      },
      {
        code: 'STEP 02',
        name: 'Make them searchable',
        detail: 'Split the text into smaller passages and represent their meaning for search.',
      },
      {
        code: 'STEP 03',
        name: 'Find relevant context',
        detail: 'Match a question to useful passages from the documents.',
      },
      {
        code: 'STEP 04',
        name: 'Generate a response',
        detail: 'Give those passages to an AI model to help it answer using the source material.',
      },
    ],
    tags: ['RAG Bot', 'Embeddings', 'Vector Search', 'Context Grounding', 'LLMs'],
  },
  {
    key: 'vue',
    num: '03',
    tabLabel: 'Web applications',
    title: 'Building maintainable web applications',
    summary:
      'In production, I build and maintain web interfaces, focusing on usability, consistency, and long-term maintainability.',
    steps: [
      {
        code: 'STEP 01',
        name: 'Organize the application',
        detail: 'Keep features and shared logic structured so they are easier to maintain.',
      },
      {
        code: 'STEP 02',
        name: 'Build the interface',
        detail: 'Create consistent forms, tables, dialogs, and other user-facing features.',
      },
      {
        code: 'STEP 03',
        name: 'Support different screens',
        detail: 'Adapt layouts for the devices and screen sizes people use.',
      },
      {
        code: 'STEP 04',
        name: 'Keep improving',
        detail: 'Maintain and migrate applications, improve performance, and support search visibility.',
      },
    ],
    tags: ['Vue 3', 'Composition API', 'PrimeVue', 'Tailwind CSS', 'TypeScript', 'NuxtJS'],
  },
  {
    key: 'go',
    num: '04',
    tabLabel: 'Backend projects',
    title: 'Building backend services',
    summary:
      'My backend projects connect applications to data through APIs and services. Go is one of the tools I have used.',
    steps: [
      {
        code: 'STEP 01',
        name: 'Connect applications',
        detail: 'Build API endpoints that let applications request and exchange data.',
      },
      {
        code: 'STEP 02',
        name: 'Handle the logic',
        detail: 'Implement service behavior and deal explicitly with errors.',
      },
      {
        code: 'STEP 03',
        name: 'Work with data',
        detail: 'Store and retrieve structured information using relational databases.',
      },
      {
        code: 'STEP 04',
        name: 'Check the results',
        detail: 'Use API tools and automated checks to verify endpoint behavior.',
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
