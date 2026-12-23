export interface ProjectRow {
  id: string
  title: string
  status?: 'live' | 'open source' | 'curated'
  desc: string
  descVi: string
  domain: string
  href: string
}

export interface LabItem {
  id: string
  title: string
  titleVi: string
  date: string
  href: string
  preview: 'console' | 'graph' | 'releases' | 'storage' | 'quiz' | 'qr'
}

export interface SkillEntry {
  name: string
  category: 'Engineering Standards' | 'Core Stack & Runtimes' | 'Product Playbooks'
  categoryVi: string
  summary: string
  summaryVi: string
  command: string
  repos: string
}

export const PROJECTS: ProjectRow[] = [
  {
    id: 'operon',
    title: 'operon',
    status: 'open source',
    desc: 'Local-first browser runtime and CDP server in Rust with SQLite, encrypted secrets, MCP tools, and a Tauri v2 console.',
    descVi: 'Runtime trình duyệt local-first viết bằng Rust với SQLite, mã hóa secret, MCP server và giao diện Tauri v2.',
    domain: 'operon.tuquet.com',
    href: 'https://operon.tuquet.com/',
  },
  {
    id: 'operon-skills',
    title: 'operon-skills',
    status: 'open source',
    desc: 'First-party pack of 11 agent skills encoding SOLID, code style, and stack playbooks for Claude, Codex, Antigravity, and OpenRouter.',
    descVi: 'Bộ 11 skill chính chủ chuẩn hóa SOLID, code style và techstack cho Claude, Codex, Antigravity và OpenRouter.',
    domain: 'github.com/operon-system/skills',
    href: 'https://github.com/operon-system/skills',
  },
  {
    id: 'operon-quiz',
    title: 'operon-quiz',
    status: 'live',
    desc: 'Offline-first study app with 30 starter packs, CSV/AI-prompt authoring, A4 shuffled printable tests, and CI-published packs.',
    descVi: 'Ứng dụng ôn tập offline với 30 bộ đề khởi điểm, soạn CSV/AI prompt, in đề A4 đảo mã và xuất bản tự động qua CI.',
    domain: 'quiz.tuquet.com',
    href: 'https://quiz.tuquet.com/',
  },
  {
    id: 'hugobbq',
    title: 'hugo bbq',
    status: 'live',
    desc: 'Real-time POS and QR table-ordering platform built and maintained solo for 9 active restaurant branches.',
    descVi: 'Hệ thống POS và gọi món QR thời gian thực tự phát triển và vận hành cho 9 chi nhánh nhà hàng.',
    domain: 'hugobbq.com',
    href: 'https://hugobbq.com/',
  },
  {
    id: 'storage-hub',
    title: 'storage-hub',
    status: 'open source',
    desc: 'Multi-workspace WebDAV and encrypted browser profile sync built on Cloudflare Pages, D1, and R2.',
    descVi: 'Lưu trữ WebDAV đa workspace và đồng bộ hồ sơ trình duyệt mã hóa trên Cloudflare Pages, D1 và R2.',
    domain: 'storage.tuquet.com',
    href: 'https://storage.tuquet.com/',
  },
  {
    id: 'yak-map',
    title: 'yak-map',
    status: 'live',
    desc: 'Interactive dependency and lineage graph visualizing monorepo packages, services, and relationships.',
    descVi: 'Đồ thị tương tác trực quan hóa các gói monorepo, dịch vụ và quan hệ phụ thuộc trong hệ sinh thái.',
    domain: 'yakmap.tuquet.com',
    href: 'https://yakmap.tuquet.com/',
  },
  {
    id: 'skills-pack',
    title: 'skills-pack',
    status: 'curated',
    desc: 'Personal aggregator repo curating upstream AI coding agent skills via meta.ts and automated sync scripts.',
    descVi: 'Kho tổng hợp cá nhân tuyển chọn các agent skills từ upstream qua meta.ts và script đồng bộ tự động.',
    domain: 'github.com/tuquet/skills-pack',
    href: 'https://github.com/tuquet/skills-pack',
  },
]

export const LAB_ITEMS: LabItem[] = [
  {
    id: 'operon-console',
    title: 'Operon Console',
    titleVi: 'Operon Console',
    date: '23 Dec',
    href: 'https://operon.tuquet.com/',
    preview: 'console',
  },
  {
    id: 'yak-map',
    title: 'Yak Map',
    titleVi: 'Yak Map',
    date: '14 Dec',
    href: 'https://yakmap.tuquet.com/',
    preview: 'graph',
  },
  {
    id: 'operon-releases',
    title: 'Releases',
    titleVi: 'Releases',
    date: '02 Dec',
    href: 'https://release.tuquet.com/',
    preview: 'releases',
  },
  {
    id: 'storage-hub',
    title: 'Storage Hub',
    titleVi: 'Storage Hub',
    date: '19 Nov',
    href: 'https://storage.tuquet.com/',
    preview: 'storage',
  },
  {
    id: 'operon-quiz',
    title: 'Operon Quiz',
    titleVi: 'Operon Quiz',
    date: '04 Nov',
    href: 'https://quiz.tuquet.com/',
    preview: 'quiz',
  },
  {
    id: 'hugobbq',
    title: 'Hugo BBQ POS',
    titleVi: 'Hugo BBQ POS',
    date: 'Live',
    href: 'https://hugobbq.com/',
    preview: 'qr',
  },
]

export const OPERON_SKILLS: SkillEntry[] = [
  {
    name: 'operon-coding-conventions',
    category: 'Engineering Standards',
    categoryVi: 'Chuẩn kỹ thuật',
    summary: 'Precedence rules, fail-fast invariants, pnpm SSOT, Conventional Commits, and release gates.',
    summaryVi: 'Thứ tự ưu tiên quy tắc, nguyên tắc fail-fast, pnpm SSOT, Conventional Commits và cổng release.',
    command: 'npx skills add operon-system/skills --skill operon-coding-conventions',
    repos: 'cross-repo',
  },
  {
    name: 'operon-code-style',
    category: 'Engineering Standards',
    categoryVi: 'Chuẩn kỹ thuật',
    summary: 'Formatter, linter, and naming dispatch across Rust, TypeScript/Vue, Medusa v2, SQL, and Cloudflare.',
    summaryVi: 'Quy chuẩn format, lint và đặt tên cho Rust, TypeScript/Vue, Medusa v2, SQL và Cloudflare.',
    command: 'npx skills add operon-system/skills --skill operon-code-style',
    repos: 'cross-repo',
  },
  {
    name: 'operon-solid-architecture',
    category: 'Engineering Standards',
    categoryVi: 'Chuẩn kỹ thuật',
    summary: 'Practical SOLID boundaries, YAGNI checks, and two-axis PR review checklist.',
    summaryVi: 'SOLID thực dụng gắn với ranh giới module thật, kiểm tra YAGNI và checklist review hai trục.',
    command: 'npx skills add operon-system/skills --skill operon-solid-architecture',
    repos: 'cross-repo',
  },
  {
    name: 'operon-rust',
    category: 'Core Stack & Runtimes',
    categoryVi: 'Stack & Runtime cốt lõi',
    summary: 'Rust 2024, Axum 0.8, Tokio, Clap 4, rusqlite, thiserror, AES-256-GCM secrets, and local-only guards.',
    summaryVi: 'Rust 2024, Axum 0.8, Tokio, Clap 4, rusqlite, thiserror, mã hóa AES-256-GCM và giới hạn local-only.',
    command: 'npx skills add operon-system/skills --skill operon-rust',
    repos: 'operon',
  },
  {
    name: 'operon-tauri',
    category: 'Core Stack & Runtimes',
    categoryVi: 'Stack & Runtime cốt lõi',
    summary: 'Tauri v2 desktop shell, least-privilege ACL capabilities, plugins, tray, and decoupled gateway lifecycle.',
    summaryVi: 'Vỏ desktop Tauri v2, phân quyền ACL tối thiểu, plugin, tray và vòng đời độc lập với gateway.',
    command: 'npx skills add operon-system/skills --skill operon-tauri',
    repos: 'console',
  },
  {
    name: 'operon-vue',
    category: 'Core Stack & Runtimes',
    categoryVi: 'Stack & Runtime cốt lõi',
    summary: 'Vue 3 + Shadcn UI micro-apps, @operon/kernel, useKernel(), pnpm catalog, and boundary checks.',
    summaryVi: 'Micro-app Vue 3 + Shadcn UI, @operon/kernel, useKernel(), pnpm catalog và kiểm tra ranh giới.',
    command: 'npx skills add operon-system/skills --skill operon-vue',
    repos: 'console',
  },
  {
    name: 'operon-medusa',
    category: 'Core Stack & Runtimes',
    categoryVi: 'Stack & Runtime cốt lõi',
    summary: 'Medusa v2.25 workflows, core-flows, file-based routes, custom modules, and ESLint discipline.',
    summaryVi: 'Workflow Medusa v2.25, core-flows, file-based routes, custom module và chuẩn ESLint.',
    command: 'npx skills add operon-system/skills --skill operon-medusa',
    repos: 'operon-store',
  },
  {
    name: 'operon-supabase',
    category: 'Core Stack & Runtimes',
    categoryVi: 'Stack & Runtime cốt lõi',
    summary: 'Idempotent PostgreSQL migrations, RLS, and pooler-safe Deno Edge Functions (non-core web only).',
    summaryVi: 'Migration PostgreSQL idempotent, RLS và Deno Edge Functions an toàn pooler (chỉ dùng ngoài core).',
    command: 'npx skills add operon-system/skills --skill operon-supabase',
    repos: 'operon-store, quiz',
  },
  {
    name: 'operon-cloudflare',
    category: 'Core Stack & Runtimes',
    categoryVi: 'Stack & Runtime cốt lõi',
    summary: 'Cloudflare Workers, Pages Functions, D1, R2, KV bindings, and webhook routing.',
    summaryVi: 'Cloudflare Workers, Pages Functions, binding D1/R2/KV và điều phối webhook.',
    command: 'npx skills add operon-system/skills --skill operon-cloudflare',
    repos: 'storage, workers',
  },
  {
    name: 'operon',
    category: 'Product Playbooks',
    categoryVi: 'Playbook sản phẩm',
    summary: 'Operate opn CLI, local gateway, SQLite workspaces, encrypted secrets, and 36 stdio MCP tools.',
    summaryVi: 'Vận hành opn CLI, gateway cục bộ, workspace SQLite, secrets mã hóa và 36 công cụ MCP.',
    command: 'npx skills add operon-system/skills --skill operon',
    repos: 'operon',
  },
  {
    name: 'operon-browser',
    category: 'Product Playbooks',
    categoryVi: 'Playbook sản phẩm',
    summary: 'Automate isolated anti-detect Chromium profiles, proxies, cookies, window sync, and CDP.',
    summaryVi: 'Tự động hóa hồ sơ Chromium cô lập, proxy, cookies, đồng bộ cửa sổ và thao tác CDP.',
    command: 'npx skills add operon-system/skills --skill operon-browser',
    repos: 'operon',
  },
]
