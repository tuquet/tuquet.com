import { execSync } from 'node:child_process'
import fs from 'node:fs/promises'
import path from 'node:path'
import { resolveRegistryLogo } from '../src/data/registry/index.ts'

// Opt-in TLS bypass only when explicitly requested for corporate/dev proxies
if (process.argv.includes('--insecure') || process.env.ALLOW_INSECURE_TLS === '1') {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'
}

export interface GitHubRepoRaw {
  owner: string
  name: string
  description: string | null
  url: string
  homepageUrl: string | null
  repositoryTopics?: { name: string }[] | null
  topics?: string[]
  stargazerCount?: number
  stargazers_count?: number
  forkCount?: number
  forks_count?: number
  primaryLanguage?: { name: string } | null
  language?: string | null
  isArchived?: boolean
  archived?: boolean
  isFork?: boolean
  fork?: boolean
  updatedAt?: string
}

export interface SchemaProject {
  name: string
  repo: string
  url: string
  link: string
  homepage: string | null
  description: string
  desc: string
  icon: string
  stars: number
  forks: number
  language: string | null
  topics: string[]
  category: string
  isArchived: boolean
  weight: number
}

// Canonical display titles mapping
const TITLE_MAP: Record<string, string> = {
  'operon': 'Operon',
  'core': 'Operon Core',
  'console': 'Operon Console',
  'id': 'Operon ID',
  'storage': 'Storage Hub',
  'quiz-packs': 'Operon Quiz Packs',
  'skills-pack': 'Skills Pack',
  'claude-agy': 'Claude-Agy',
  'yak-map': 'Yak Map',
  'releases': 'Releases',
  'store': 'Medusa Store',
  'docs': 'Docs',
  'tools': 'Workstation CLI Tools',
  'bot': 'Telegram Ops Bot',
  'runner': 'Rust Task Runner',
}

// Repos to completely exclude from the public portfolio
const EXCLUDED_REPOS = new Set([
  '.github',
  'tuquet.com',
  'tuquet',
  'dotfiles',
  'install',
  'scoop-bucket',
  'relay',
  'lib', // per user decision: deleted from list
  'nhaateliertattoo.com', // per user decision: private customer repo
  'hugobbq.com', // per user decision: private customer repo
  'cli', // per user decision: remove to clean up
  'browser', // per user decision: remove to clean up
  'cloud', // per user decision: remove to clean up
  'faker', // per user decision: remove to clean up
])

function detectIcon(name: string, lang: string | null, topics: string[]): string {
  const n = name.toLowerCase()
  const l = (lang || '').toLowerCase()

  if (n === 'operon') return resolveRegistryLogo('operon')
  if (n === 'store') return 'i-carbon-shopping-cart'
  if (n === 'id') return 'i-simple-icons-supabase'
  if (n === 'console') return 'i-simple-icons-tauri'
  if (n === 'skills-pack') return 'i-carbon-tools'
  if (n === 'storage') return 'i-carbon-data-base'
  if (n === 'quiz-packs') return 'i-carbon-catalog'
  if (n === 'yak-map') return 'i-carbon-network-4'
  if (n === 'claude-agy') return 'i-simple-icons-anthropic'
  if (n === 'releases') return 'i-carbon-rocket'
  if (n === 'cli') return 'i-carbon-terminal'
  if (n === 'browser') return 'i-carbon-application-web'
  if (n === 'cloud') return 'i-carbon-cloud'
  if (n === 'faker') return 'i-carbon-id-management'
  if (n === 'docs') return 'i-carbon-notebook'

  if (topics.includes('claude') || topics.includes('ai')) return 'i-simple-icons-anthropic'
  if (topics.includes('tauri')) return 'i-simple-icons-tauri'
  if (topics.includes('vue3') || l === 'vue') return 'i-simple-icons-vuedotjs'
  if (topics.includes('supabase')) return 'i-simple-icons-supabase'

  if (l === 'rust') return 'i-simple-icons-rust'
  if (l === 'typescript') return 'i-simple-icons-typescript'
  if (l === 'javascript') return 'i-simple-icons-javascript'

  return 'i-carbon-code'
}

function resolveCategory(name: string, _topics: string[]): string {
  const n = name.toLowerCase()

  // Operon Platform & Control Plane
  if (['operon', 'core', 'console', 'id', 'storage', 'quiz-packs'].includes(n)) {
    return 'Operon Ecosystem'
  }

  // Developer Tools, AI & Web Apps
  return 'Tools & Web Apps'
}

// Curated descriptions and language overrides so umbrella/monorepo metadata stays accurate
const DESCRIPTION_OVERRIDES: Record<string, string> = {
  operon: 'Local-first antidetect browser engine, CDP runtime, and workstation console uniting core (Rust), console (Vue 3 / Tauri v2), and Supabase control plane',
  core: 'Device-local Rust engine (opn CLI, gateway :8765, SQLite runtime, antidetect Chromium driver manager, and MCP stdio server)',
  console: 'Micro-app workstation shell and Tauri v2 desktop app built with Vue 3, Shadcn UI, TanStack Query, and @operon/kernel',
  'quiz-packs': 'Open community repository of JSON study packs powering Operon Quiz Hub — open a PR to contribute free lessons and practice tests',
  runner: 'Lightweight distributed task execution engine written in Rust',
}

const HOMEPAGE_OVERRIDES: Record<string, string> = {
  operon: 'https://operon.tuquet.com/',
  console: 'https://operon.tuquet.com/',
  'quiz-packs': 'https://quiz.tuquet.com/hub',
}

const LANGUAGE_OVERRIDES: Record<string, string> = {
  operon: 'Rust / TypeScript',
}

const FALLBACK_DESCRIPTIONS: Record<string, string> = {
  console: 'Micro-app workstation shell and Tauri v2 desktop app built with Vue 3, Shadcn UI, TanStack Query, and @operon/kernel',
  releases: 'Automated release tracking and distribution dashboard for open-source software and tools',
}

// Priority sort weight
const WEIGHT_ORDER: Record<string, number> = {
  'operon': 100,
  'core': 95,
  'console': 90,
  'quiz-packs': 88,
  'id': 85,
  'storage': 80,
  'skills-pack': 95,
  'claude-agy': 85,
  'yak-map': 80,
  'releases': 75,
  'store': 70,
  'docs': 60,
}

const GITHUB_SOURCES = [
  { owner: 'operon-system', apiUrl: 'https://api.github.com/orgs/operon-system/repos?per_page=100&type=public' },
  { owner: 'tuquet', apiUrl: 'https://api.github.com/users/tuquet/repos?per_page=100&type=owner' },
] as const

async function fetchSourceRepos(
  source: (typeof GITHUB_SOURCES)[number],
  headers: Record<string, string>,
): Promise<GitHubRepoRaw[]> {
  // 1. Try public GitHub REST API (explicitly filter out private repos if GITHUB_TOKEN is set)
  try {
    const res = await fetch(source.apiUrl, { headers })
    if (res.ok) {
      const data = await res.json() as any[]
      return data
        .filter(r => !r.private)
        .map(r => ({
          owner: source.owner,
          name: r.name,
          description: r.description,
          url: r.html_url,
          homepageUrl: r.homepage,
          topics: r.topics || [],
          stargazerCount: r.stargazers_count ?? 0,
          forkCount: r.forks_count ?? 0,
          primaryLanguage: r.language ? { name: r.language } : null,
          isArchived: r.archived ?? false,
          isFork: r.fork ?? false,
        }))
    }
  }
  catch {
    // fallback to gh CLI
  }

  // 2. Fallback to `gh` CLI (public repositories only)
  try {
    const output = execSync(
      `gh repo list ${source.owner} --visibility public --limit 100 --json name,description,url,homepageUrl,repositoryTopics,stargazerCount,forkCount,primaryLanguage,isArchived,isFork`,
      {
        encoding: 'utf-8',
        stdio: ['pipe', 'pipe', 'ignore'],
      },
    )
    const data = JSON.parse(output)
    if (Array.isArray(data) && data.length > 0) {
      return data.map(r => ({
        owner: source.owner,
        name: r.name,
        description: r.description,
        url: r.url,
        homepageUrl: r.homepageUrl,
        topics: (r.repositoryTopics || []).map((t: any) => t.name),
        stargazerCount: r.stargazerCount ?? 0,
        forkCount: r.forkCount ?? 0,
        primaryLanguage: r.primaryLanguage,
        isArchived: r.isArchived ?? false,
        isFork: r.isFork ?? false,
      }))
    }
  }
  catch {
    // fallback
  }

  return []
}

async function fetchGithubRepos(): Promise<GitHubRepoRaw[]> {
  const token = process.env.GITHUB_TOKEN
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'tuquet-portfolio-generator',
  }
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const results = await Promise.all(GITHUB_SOURCES.map(source => fetchSourceRepos(source, headers)))
  const seen = new Set<string>()
  const merged: GitHubRepoRaw[] = []
  for (const repo of results.flat()) {
    const slug = `${repo.owner}/${repo.name}`.toLowerCase()
    if (seen.has(slug)) continue
    seen.add(slug)
    merged.push(repo)
  }
  return merged
}

// Curated standalone web apps hosted inside a monorepo (preserved across GitHub API syncs)
const CURATED_PROJECTS: SchemaProject[] = [
  {
    name: 'Operon Quiz',
    repo: 'operon-system/console#quiz',
    url: 'https://github.com/operon-system/console/tree/main/apps/quiz',
    link: 'https://quiz.tuquet.com/',
    homepage: 'https://quiz.tuquet.com/',
    description: 'Free, offline-first community learning & quiz studio — interactive lessons, term flashcards, AI prompt pack builder, and A4 printable worksheets',
    desc: 'Free, offline-first community learning & quiz studio — interactive lessons, term flashcards, AI prompt pack builder, and A4 printable worksheets',
    icon: resolveRegistryLogo('operon-quiz'),
    stars: 0,
    forks: 0,
    language: 'Vue 3 / TypeScript',
    topics: ['quiz', 'education', 'community', 'free', 'offline-first', 'open-source'],
    category: 'Operon Ecosystem',
    isArchived: false,
    weight: 92,
  },
]

async function main() {
  console.log('Fetching repositories from GitHub API (SSOT)...')
  const repos = await fetchGithubRepos()
  console.log(`Fetched ${repos.length} raw repos from GitHub`)

  const projectList: SchemaProject[] = []

  for (const repo of repos) {
    if (repo.isFork || repo.isArchived) continue
    if (EXCLUDED_REPOS.has(repo.name.toLowerCase())) continue

    const topics = repo.topics || []

    // Exclude customer repos per user instruction
    if (topics.includes('customers')) continue

    const key = repo.name.toLowerCase()
    if (key === 'quiz-packs' && !topics.includes('community'))
      topics.push('community')
    const name = TITLE_MAP[key] || repo.name
    let description = DESCRIPTION_OVERRIDES[key] || (repo.description && repo.description.trim()) || FALLBACK_DESCRIPTIONS[key] || ''
    description = description.replace(/\bTuquet\s*/gi, '').replace(/^[:\s-]+/, '').trim()
    const language = LANGUAGE_OVERRIDES[key] || repo.primaryLanguage?.name || null
    const stars = repo.stargazerCount ?? 0
    const forks = repo.forkCount ?? 0
    const isArchived = Boolean(repo.isArchived)
    const category = resolveCategory(repo.name, topics)
    const icon = detectIcon(repo.name, language, topics)
    const weight = WEIGHT_ORDER[repo.name.toLowerCase()] ?? 30
    const link = repo.url
    const rawHomepage = HOMEPAGE_OVERRIDES[key] || repo.homepageUrl || null
    const homepage = rawHomepage && !rawHomepage.includes('tuquet.com/projects') ? rawHomepage : null

    projectList.push({
      name,
      repo: `${repo.owner}/${repo.name}`,
      url: repo.url,
      link,
      homepage,
      description,
      desc: description,
      icon,
      stars,
      forks,
      language,
      topics,
      category,
      isArchived,
      weight,
    })
  }

  projectList.push(...CURATED_PROJECTS)

  // Sort by weight descending
  projectList.sort((a, b) => b.weight - a.weight)

  // Group into categories
  const categories: Record<string, SchemaProject[]> = {
    'Operon Ecosystem': [],
    'Tools & Web Apps': [],
  }

  const allTopicsSet = new Set<string>()

  for (const project of projectList) {
    if (!categories[project.category]) {
      categories[project.category] = []
    }
    categories[project.category].push(project)

    for (const t of project.topics) {
      allTopicsSet.add(t)
    }
  }

  // Prune empty categories
  for (const key of Object.keys(categories)) {
    if (categories[key].length === 0) {
      delete categories[key]
    }
  }

  const schemaOutput = {
    total: projectList.length,
    updatedAt: new Date().toISOString(),
    categories,
    allTopics: Array.from(allTopicsSet).sort((a, b) => a.localeCompare(b)),
  }

  const outputPath = path.resolve('src/data/projects-data.json')
  await fs.mkdir(path.dirname(outputPath), { recursive: true })
  await fs.writeFile(outputPath, JSON.stringify(schemaOutput, null, 2), 'utf-8')

  console.log(`Generated 100% SSOT GitHub Projects to ${outputPath} (${projectList.length} repos across ${Object.keys(categories).length} categories).`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
