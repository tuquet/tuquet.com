<script setup lang="ts">
import { siteLang } from '~/logics'

const router = useRouter()

const navItems = [
  {
    key: 'P',
    to: '/projects',
    label: 'Projects',
    labelVi: 'Dự án',
    desc: 'Things I’ve shipped',
    descVi: 'Những sản phẩm đã xuất xưởng',
  },
  {
    key: 'L',
    to: '/lab',
    label: 'Lab',
    labelVi: 'Lab',
    desc: 'Tools & experiments',
    descVi: 'Công cụ & thử nghiệm',
  },
  {
    key: 'S',
    to: '/skills',
    label: 'Skills',
    labelVi: 'Skills',
    desc: 'What I’ve taught my agents',
    descVi: 'Những gì mình dạy AI agents',
  },
  {
    key: 'W',
    to: '/posts',
    label: 'Writing',
    labelVi: 'Bài viết',
    desc: 'Engineering notes',
    descVi: 'Ghi chép kỹ thuật',
  },
  {
    key: 'C',
    to: '/cv',
    label: 'CV',
    labelVi: 'CV',
    desc: 'Experience & PDF resume',
    descVi: 'Hồ sơ & xuất PDF',
  },
]

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement))
    return false
  return ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable
}

onKeyStroke((e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey)
    return
  if (isTypingTarget(e.target))
    return
  const pressed = e.key.toUpperCase()
  const match = navItems.find(item => item.key === pressed)
  if (match) {
    e.preventDefault()
    router.push(match.to)
  }
})
</script>

<template>
  <section class="max-w-[620px] mx-auto pt-2 sm:pt-4">
    <!-- Portrait & identity -->
    <div class="flex items-center gap-3.5 mb-8">
      <img
        src="/avatar.jpg"
        alt="Nguyen Dinh Tu"
        class="no-preview size-12 rounded-xl object-cover object-top grayscale contrast-105 border border-border/70 shadow-2xs shrink-0"
      >
      <div class="leading-tight">
        <h1 class="text-[15px] font-semibold tracking-tight text-foreground m-0">
          Nguyen Dinh Tu
        </h1>
        <p class="text-[14px] text-muted-foreground m-0 mt-0.5">
          {{ siteLang === 'vi' ? 'Technical Leader · Kiến trúc sư phần mềm' : 'Technical Leader · Software Architect' }}
        </p>
      </div>
    </div>

    <!-- Bio prose EN -->
    <div v-if="siteLang !== 'vi'" class="space-y-4 text-[15px] leading-[1.65] text-zinc-600 dark:text-zinc-400">
      <p class="m-0">
        I currently work at
        <a href="https://cmcglobal.com.vn" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/cmc.png" alt=""></span>CMC Global
        </a>
        leading
        <a href="https://vinfastauto.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/vinfast-favicon.ico" alt=""></span>VinFast
        </a>
        fleet telemetry and
        <a href="https://adventure.lotteworld.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/lotte.png" alt=""></span>Lotte World
        </a>
        apps, alongside an internal agentic harness on the VinFast project.
      </p>

      <p class="m-0">
        Before that, I worked with
        <a href="https://icomm.vn" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/icomm-symbol.png" alt=""></span>iCOMM
        </a>,
        <a href="https://www.shopbase.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/shopbase-icon.png" alt=""></span>ShopBase
        </a>,
        <a href="https://tdt-asia.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/tdt.png" alt=""></span>TDT Asia
        </a>
        and enterprise teams like
        <a href="https://www.vietcombank.com.vn" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/vietcombank.svg" alt=""></span>Vietcombank
        </a>
        and
        <a href="https://www.vietnamairlines.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/vietnam-airlines.png" alt=""></span>Vietnam Airlines
        </a>.
      </p>

      <p class="m-0">
        I also build
        <a href="https://operon.tuquet.com/" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/icons/cli.svg" alt=""></span>Operon
        </a>,
        a local-first Rust/Tauri browser runtime, and
        <a href="https://github.com/operon-system/skills" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/icons/skills.svg" alt=""></span>Operon Skills
        </a>,
        a pack of 11 agent skills built for Claude, Codex, Antigravity, and OpenRouter.
      </p>

      <p class="m-0">
        Find me on
        <a href="https://github.com/tuquet" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="i-uil-github-alt text-[15px]" />GitHub
        </a>,
        <a href="https://www.linkedin.com/in/tuquet" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="i-ri-linkedin-fill text-[14px]" />LinkedIn
        </a>
        or
        <a href="mailto:tunyk.93@gmail.com" class="font-medium text-foreground hover:opacity-75 transition-opacity no-underline">tunyk.93@gmail.com</a>.
      </p>
    </div>

    <!-- Bio prose VI -->
    <div v-else class="space-y-4 text-[15px] leading-[1.65] text-zinc-600 dark:text-zinc-400">
      <p class="m-0">
        Mình đang làm việc tại
        <a href="https://cmcglobal.com.vn" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/cmc.png" alt=""></span>CMC Global
        </a>,
        dẫn dắt hệ thống telemetry
        <a href="https://vinfastauto.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/vinfast-favicon.ico" alt=""></span>VinFast
        </a>
        và ứng dụng
        <a href="https://adventure.lotteworld.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/lotte.png" alt=""></span>Lotte World
        </a>,
        đồng thời đóng góp agentic harness nội bộ trên dự án VinFast.
      </p>

      <p class="m-0">
        Trước đó, mình đồng hành cùng
        <a href="https://icomm.vn" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/icomm-symbol.png" alt=""></span>iCOMM
        </a>,
        <a href="https://www.shopbase.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/shopbase-icon.png" alt=""></span>ShopBase
        </a>,
        <a href="https://tdt-asia.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/tdt.png" alt=""></span>TDT Asia
        </a>
        và các khách hàng lớn như
        <a href="https://www.vietcombank.com.vn" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/vietcombank.svg" alt=""></span>Vietcombank
        </a>,
        <a href="https://www.vietnamairlines.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/vietnam-airlines.png" alt=""></span>Vietnam Airlines
        </a>.
      </p>

      <p class="m-0">
        Mình cũng phát triển
        <a href="https://operon.tuquet.com/" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon invert-dark"><img src="/icons/cli.svg" alt=""></span>Operon
        </a>
        — runtime trình duyệt local-first viết bằng Rust/Tauri, cùng
        <a href="https://github.com/operon-system/skills" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon invert-dark"><img src="/icons/skills.svg" alt=""></span>Operon Skills
        </a>
        — bộ 11 agent skills cho Claude, Codex, Antigravity và OpenRouter.
      </p>

      <p class="m-0">
        Kết nối qua
        <a href="https://github.com/tuquet" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="i-uil-github-alt text-[15px]" />GitHub
        </a>,
        <a href="https://www.linkedin.com/in/tuquet" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="i-ri-linkedin-fill text-[14px]" />LinkedIn
        </a>
        hoặc
        <a href="mailto:tunyk.93@gmail.com" class="font-medium text-foreground hover:opacity-75 transition-opacity no-underline">tunyk.93@gmail.com</a>.
      </p>
    </div>

    <!-- On this site keycap index -->
    <div class="mt-12">
      <h2 class="text-[14px] font-semibold tracking-tight text-foreground mb-4">
        {{ siteLang === 'vi' ? 'Trên trang này' : 'On this site' }}
      </h2>

      <nav class="flex flex-col gap-1" aria-label="Site sections">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="group flex items-center gap-3.5 py-2 px-1.5 -mx-1.5 rounded-lg hover:bg-zinc-100/70 dark:hover:bg-zinc-900/60 transition-colors no-underline"
        >
          <kbd class="keycap group-hover:border-zinc-400/70 dark:group-hover:border-zinc-600 group-hover:translate-y-[-0.5px]">
            {{ item.key }}
          </kbd>
          <span class="w-20 shrink-0 text-[14px] font-medium text-foreground">
            {{ siteLang === 'vi' ? item.labelVi : item.label }}
          </span>
          <span class="text-[14px] text-muted-foreground truncate">
            {{ siteLang === 'vi' ? item.descVi : item.desc }}
          </span>
        </RouterLink>
      </nav>
    </div>
  </section>
</template>
