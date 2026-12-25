export interface ArchitectureCard {
  title: string
  description: string
  tags: string[]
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
  email: 'borisdimitrov1998@gmail.com',
  phone: '+359 876079546',
  githubUrl: 'https://github.com/BorisDmv',
  githubLabel: 'github.com/BorisDmv',
  cvUrl: '/Boris-Dimitrov-CV.pdf',
  seoDescription:
    'Portfolio of Boris Dimitrov, a software engineer in Sofia building web and mobile applications and backend services, with an AI-assisted development workflow.',
} as const

export const NAV_LINKS = [
  { href: '#architecture', label: 'Architecture' },
  { href: '#experience', label: 'Experience' },
  { href: '#education', label: 'Education' },
] as const

export const ARCHITECTURE_CARDS: ArchitectureCard[] = [
  {
    title: 'Self-Hosted Infrastructure',
    description:
      'I run services on self-hosted Linux infrastructure, using Cloudflare Tunnels to expose applications without opening inbound ports and local probes to monitor uptime.',
    tags: ['Linux', 'Cloudflare Tunnels', 'Uptime Monitoring'],
  },
  {
    title: 'Cryptographic Workflows',
    description:
      'I work with envelope encryption patterns combining RSA and AES-GCM, browser-side cryptography with the Web Crypto API, and secret isolation and rotation practices.',
    tags: ['RSA', 'AES-GCM', 'Web Crypto API', 'Secret Management'],
  },
  {
    title: 'Frontend Engineering',
    description:
      'I build and maintain responsive web applications with Vue 3 and TypeScript, using composable architecture, PrimeVue, and Tailwind CSS to create consistent interfaces.',
    tags: ['Vue 3', 'TypeScript', 'PrimeVue', 'Tailwind CSS', 'Nuxt'],
  },
  {
    title: 'Mobile Engineering',
    description:
      'I build cross-platform mobile experiences with Flutter and Dart, using Riverpod and MVVM for state management, offline-first synchronization, and responsive interfaces.',
    tags: ['Flutter', 'Dart', 'Riverpod', 'MVVM', 'Offline-first'],
  },
  {
    title: 'Backend & Data',
    description:
      'My backend work is primarily in Go, building REST APIs and connecting applications to relational databases such as PostgreSQL. These are my main tools, not the only ones I work with; I adapt the stack to each project.',
    tags: ['Go', 'REST APIs', 'PostgreSQL'],
  },
  {
    title: 'AI-Assisted Engineering',
    description:
      'I use AI assistants and agents to support development while staying responsible for architecture, security, code review, and testing.',
    tags: ['GitHub Copilot', 'AI Agents', 'Architecture', 'Security', 'Code Review', 'Testing'],
  },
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
