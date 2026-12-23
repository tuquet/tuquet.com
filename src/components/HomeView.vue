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
    <div v-if="siteLang !== 'vi'" class="space-y-4 text-[15px] leading-[1.7] text-zinc-600 dark:text-zinc-400">
      <p class="m-0">
        I currently work at
        <a href="https://cmcglobal.com.vn" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/cmc.png" alt=""></span>CMC Global</a>
        leading
        <a href="https://vinfastauto.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/vinfast-favicon.ico" alt=""></span>VinFast</a>
        fleet telemetry and
        <a href="https://adventure.lotteworld.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon bleed"><img src="/logos/lotte.png" alt=""></span>Lotte World</a>
        apps, alongside an internal agentic harness on the VinFast project.
      </p>

      <p class="m-0">
        Before that, I worked with
        <a href="https://icomm.vn" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/icomm-symbol.png" alt=""></span>iCOMM</a>,
        <a href="https://www.shopbase.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon bleed"><img src="/logos/shopbase-icon.png" alt=""></span>ShopBase</a>,
        <a href="https://tdt-asia.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon bleed"><img src="/logos/tdt.png" alt=""></span>TDT Asia</a>
        and enterprise teams like
        <a href="https://www.vietcombank.com.vn" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/vietcombank.svg" alt=""></span>Vietcombank</a>
        and
        <a href="https://www.vietnamairlines.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/vietnam-airlines.png" alt=""></span>Vietnam Airlines</a>.
      </p>

      <p class="m-0">
        I also architect the
        <a href="https://operon.tuquet.com/" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon bleed"><img src="/icons/cli.svg" alt=""></span>Operon</a>
        ecosystem — <strong>The Browser Agent</strong>,
        <a href="https://quiz.tuquet.com/" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon bleed"><img src="/icons/quiz.svg" alt=""></span>Operon Quiz</a>
        (The Quiz Studio), and
        <a href="https://github.com/operon-system/skills" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon bleed"><img src="/icons/skills.svg" alt=""></span>Operon Skills</a>.
      </p>

      <p class="m-0">
        Alongside those free products,
        <a href="https://store.tuquet.com/" target="_blank" rel="noopener" class="inline-brand">
          <span class="inline-brand-icon bleed"><img src="/icons/store.svg" alt=""></span>Operon Store</a>
        is where I share practical courses and positive picks to sustain the ecosystem long term.
      </p>

      <p class="m-0">
        Find me on
        <a href="https://github.com/tuquet" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon solid">
            <svg viewBox="0 0 24 24" class="size-[12px] fill-current" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-1.93c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" /></svg>
          </span>GitHub</a>,
        <a href="https://www.linkedin.com/in/tuquet" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon solid">
            <svg viewBox="0 0 24 24" class="size-[11px] fill-current" aria-hidden="true"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.07 8.22C14.37 8.22 13.43 9.16 12.98 9.88V8.5H9.6C9.65 9.45 9.6 19.5 9.6 19.5H12.98V13.36C12.98 13.02 13.01 12.69 13.11 12.45C13.38 11.78 14 11.09 15.05 11.09C16.41 11.09 17.06 12.13 17.06 13.65V19.5H20.44V13.02Z" /></svg>
          </span>LinkedIn</a>
        or
        <a href="mailto:tunyk.93@gmail.com" class="font-medium text-foreground hover:opacity-75 transition-opacity no-underline">tunyk.93@gmail.com</a>.
      </p>
    </div>

    <!-- Bio prose VI -->
    <div v-else class="space-y-4 text-[15px] leading-[1.7] text-zinc-600 dark:text-zinc-400">
      <p class="m-0">
        Mình đang làm việc tại
        <a href="https://cmcglobal.com.vn" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/cmc.png" alt=""></span>CMC Global</a>,
        dẫn dắt hệ thống telemetry
        <a href="https://vinfastauto.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/vinfast-favicon.ico" alt=""></span>VinFast</a>
        và ứng dụng
        <a href="https://adventure.lotteworld.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon bleed"><img src="/logos/lotte.png" alt=""></span>Lotte World</a>,
        đồng thời đóng góp agentic harness nội bộ trên dự án VinFast.
      </p>

      <p class="m-0">
        Trước đó, mình đồng hành cùng
        <a href="https://icomm.vn" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/icomm-symbol.png" alt=""></span>iCOMM</a>,
        <a href="https://www.shopbase.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon bleed"><img src="/logos/shopbase-icon.png" alt=""></span>ShopBase</a>,
        <a href="https://tdt-asia.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon bleed"><img src="/logos/tdt.png" alt=""></span>TDT Asia</a>
        và các khách hàng lớn như
        <a href="https://www.vietcombank.com.vn" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/vietcombank.svg" alt=""></span>Vietcombank</a>,
        <a href="https://www.vietnamairlines.com" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon"><img src="/logos/vietnam-airlines.png" alt=""></span>Vietnam Airlines</a>.
      </p>

      <p class="m-0">
        Mình cũng kiến tạo hệ sinh thái
        <a href="https://operon.tuquet.com/" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon bleed"><img src="/icons/cli.svg" alt=""></span>Operon</a>
        — gồm <strong>The Browser Agent</strong>,
        <a href="https://quiz.tuquet.com/" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon bleed"><img src="/icons/quiz.svg" alt=""></span>Operon Quiz</a>
        (The Quiz Studio), và
        <a href="https://github.com/operon-system/skills" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon bleed"><img src="/icons/skills.svg" alt=""></span>Operon Skills</a>.
      </p>

      <p class="m-0">
        Song hành cùng các sản phẩm cộng đồng là
        <a href="https://store.tuquet.com/" target="_blank" rel="noopener" class="inline-brand">
          <span class="inline-brand-icon bleed"><img src="/icons/store.svg" alt=""></span>Operon Store</a>,
        nơi mình chia sẻ khóa học thực tế và những giá trị tích cực để hệ sinh thái đi đường dài.
      </p>

      <p class="m-0">
        Kết nối qua
        <a href="https://github.com/tuquet" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon solid">
            <svg viewBox="0 0 24 24" class="size-[12px] fill-current" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-1.93c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" /></svg>
          </span>GitHub</a>,
        <a href="https://www.linkedin.com/in/tuquet" target="_blank" rel="noopener noreferrer" class="inline-brand">
          <span class="inline-brand-icon solid">
            <svg viewBox="0 0 24 24" class="size-[11px] fill-current" aria-hidden="true"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.07 8.22C14.37 8.22 13.43 9.16 12.98 9.88V8.5H9.6C9.65 9.45 9.6 19.5 9.6 19.5H12.98V13.36C12.98 13.02 13.01 12.69 13.11 12.45C13.38 11.78 14 11.09 15.05 11.09C16.41 11.09 17.06 12.13 17.06 13.65V19.5H20.44V13.02Z" /></svg>
          </span>LinkedIn</a>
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
