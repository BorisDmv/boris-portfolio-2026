export interface ArchitectureCard {
  title: string
  iconPath: string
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
    iconPath: 'M3 4h18v6H3z M3 14h18v6H3z M6 7h2m-2 10h2m4-7v4',
    description:
      'I run services on self-hosted Linux infrastructure, using Docker for containerization, Cloudflare Tunnels to expose applications without opening inbound ports, and local probes to monitor uptime.',
    tags: ['Linux', 'Docker', 'Cloudflare Tunnels', 'Uptime Monitoring'],
  },
  {
    title: 'Cryptographic Workflows',
    iconPath: 'M12 2 4 5v6c0 5 4 9 8 11 4-2 8-6 8-11V5z M14 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0 M12 12v3',
    description:
      'I work with envelope encryption patterns combining RSA and AES-GCM, browser-side cryptography with the Web Crypto API, and secret isolation and rotation practices.',
    tags: ['RSA', 'AES-GCM', 'Web Crypto API', 'Secret Management'],
  },
  {
    title: 'Frontend Engineering',
    iconPath: 'M2 4h20v16H2z M2 9h20 M6 6.5h.1m3 0h.1 M9 12l-3 2.5L9 17m6-5 3 2.5-3 2.5',
    description:
      'I build and maintain responsive web applications with Vue 3 and TypeScript, using composable architecture, PrimeVue, and Tailwind CSS to create consistent interfaces.',
    tags: ['Vue 3', 'TypeScript', 'PrimeVue', 'Tailwind CSS', 'Nuxt'],
  },
  {
    title: 'Mobile Engineering',
    iconPath: 'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2z M10 5h4m-3 14h2',
    description:
      'I build cross-platform mobile experiences with Flutter and Dart, using Riverpod and MVVM for state management, offline-first synchronization, and responsive interfaces.',
    tags: ['Flutter', 'Dart', 'Riverpod', 'MVVM', 'Offline-first'],
  },
  {
    title: 'Backend & Data',
    iconPath: 'M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6 M4 12a8 3 0 0 0 16 0',
    description:
      'My backend work is primarily in Go, building REST APIs and connecting applications to relational databases such as PostgreSQL. These are my main tools, not the only ones I work with; I adapt the stack to each project.',
    tags: ['Go', 'REST APIs', 'PostgreSQL'],
  },
  {
    title: 'AI-Assisted Engineering',
    iconPath: 'M10 4Q11 12 18 13 11 14 10 22 9 14 2 13 9 12 10 4z M19 2v6m-3-3h6',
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
