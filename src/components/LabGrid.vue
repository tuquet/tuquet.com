<script setup lang="ts">
import { LAB_ITEMS } from '~/data/site-showcase'
import { siteLang } from '~/logics'
</script>

<template>
  <section class="max-w-[720px] mx-auto">
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-8">
      <a
        v-for="item in LAB_ITEMS"
        :key="item.id"
        :href="item.href"
        target="_blank"
        rel="noopener noreferrer"
        class="group block no-underline"
      >
        <div class="relative aspect-[4/3] rounded-xl bg-zinc-100/80 dark:bg-zinc-900/70 overflow-hidden flex items-center justify-center p-6 transition-colors duration-200 group-hover:bg-zinc-200/60 dark:group-hover:bg-zinc-800/70">
          <!-- Operon Console: minimalist stacked micro-app frames -->
          <svg v-if="item.preview === 'console'" viewBox="0 0 220 140" class="w-4/5 h-auto text-zinc-400 dark:text-zinc-600 transition-transform duration-300 group-hover:scale-[1.03]" fill="none" stroke="currentColor" stroke-width="1.2">
            <rect x="24" y="20" width="172" height="100" rx="8" class="fill-white dark:fill-zinc-950" />
            <line x1="24" y1="40" x2="196" y2="40" stroke-opacity="0.5" />
            <circle cx="36" cy="30" r="2.2" fill="currentColor" stroke="none" opacity="0.45" />
            <circle cx="44" cy="30" r="2.2" fill="currentColor" stroke="none" opacity="0.45" />
            <circle cx="52" cy="30" r="2.2" fill="currentColor" stroke="none" opacity="0.45" />
            <rect x="34" y="50" width="42" height="58" rx="4" stroke-opacity="0.45" />
            <rect x="84" y="50" width="102" height="24" rx="4" class="fill-zinc-100/80 dark:fill-zinc-900" stroke-opacity="0.55" />
            <rect x="84" y="82" width="47" height="26" rx="4" stroke-opacity="0.45" />
            <rect x="139" y="82" width="47" height="26" rx="4" stroke-opacity="0.45" />
          </svg>

          <!-- Yak Map: clean node lineage graph -->
          <svg v-else-if="item.preview === 'graph'" viewBox="0 0 220 140" class="w-4/5 h-auto text-zinc-500 dark:text-zinc-400 transition-transform duration-300 group-hover:scale-[1.03]" fill="none" stroke="currentColor" stroke-width="1.25">
            <path d="M58 70 C88 70, 88 38, 118 38 M58 70 C88 70, 88 102, 118 102 M148 38 L172 58 M148 102 L172 82" stroke-opacity="0.4" />
            <circle cx="48" cy="70" r="10" class="fill-zinc-900 dark:fill-zinc-100 stroke-none" />
            <circle cx="132" cy="38" r="13" class="fill-white dark:fill-zinc-950" />
            <circle cx="132" cy="102" r="13" class="fill-white dark:fill-zinc-950" />
            <circle cx="176" cy="70" r="9" class="fill-white dark:fill-zinc-950" />
            <circle cx="176" cy="70" r="3" fill="currentColor" stroke="none" opacity="0.6" />
          </svg>

          <!-- Releases: stacked build cards -->
          <div v-else-if="item.preview === 'releases'" class="w-4/5 max-w-[180px] flex flex-col gap-2 transition-transform duration-300 group-hover:scale-[1.03]">
            <div class="rounded-lg bg-white dark:bg-zinc-950 shadow-2xs px-3 py-2 flex items-center justify-between text-[11px]">
              <span class="font-mono font-medium text-foreground">cli-v0.14</span>
              <span class="size-2 rounded-full bg-zinc-900 dark:bg-zinc-100" />
            </div>
            <div class="rounded-lg bg-white/80 dark:bg-zinc-950/70 px-3 py-2 flex items-center justify-between text-[11px] opacity-80">
              <span class="font-mono text-muted-foreground">console-v2.8</span>
              <span class="size-1.5 rounded-full bg-zinc-400" />
            </div>
            <div class="rounded-lg bg-white/60 dark:bg-zinc-950/50 px-3 py-2 flex items-center justify-between text-[11px] opacity-55">
              <span class="font-mono text-muted-foreground">skills-v0.1</span>
              <span class="size-1.5 rounded-full bg-zinc-300 dark:bg-zinc-600" />
            </div>
          </div>

          <!-- Storage Hub: clean floating tile + count badge -->
          <div v-else-if="item.preview === 'storage'" class="relative transition-transform duration-300 group-hover:scale-[1.04]">
            <div class="size-16 rounded-full bg-white dark:bg-zinc-950 shadow-sm flex items-center justify-center">
              <span class="i-carbon-cloud text-2xl text-zinc-700 dark:text-zinc-200" />
            </div>
            <span class="absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[10px] font-semibold leading-none tabular-nums">
              R2
            </span>
          </div>

          <!-- Operon Quiz: clean printable cards -->
          <div v-else-if="item.preview === 'quiz'" class="relative w-32 h-24 flex items-center justify-center transition-transform duration-300 group-hover:scale-[1.04]">
            <div class="absolute w-20 h-24 rounded-lg bg-white/70 dark:bg-zinc-950/60 shadow-2xs -rotate-8 -translate-x-4 border border-border/40" />
            <div class="relative w-20 h-24 rounded-lg bg-white dark:bg-zinc-950 shadow-sm rotate-4 translate-x-2 border border-border/50 p-2.5 flex flex-col justify-between">
              <div class="space-y-1.5">
                <div class="h-1.5 w-10 rounded bg-zinc-900/80 dark:bg-zinc-100/80" />
                <div class="h-1 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
                <div class="h-1 w-4/5 rounded bg-zinc-200 dark:bg-zinc-800" />
              </div>
              <div class="text-[9px] font-mono text-muted-foreground">A4 · 30</div>
            </div>
          </div>

          <!-- Hugo BBQ POS: minimalist 2x2 table tiles -->
          <div v-else class="grid grid-cols-2 gap-2.5 transition-transform duration-300 group-hover:scale-[1.04]">
            <div class="size-10 rounded-lg bg-white dark:bg-zinc-950 shadow-2xs flex items-center justify-center text-[10px] font-mono text-foreground">T1</div>
            <div class="size-10 rounded-lg bg-zinc-900 dark:bg-zinc-100 shadow-2xs flex items-center justify-center text-[10px] font-mono text-white dark:text-zinc-900">T2</div>
            <div class="size-10 rounded-lg bg-white dark:bg-zinc-950 shadow-2xs flex items-center justify-center text-[10px] font-mono text-muted-foreground">T3</div>
            <div class="size-10 rounded-lg bg-white/80 dark:bg-zinc-950/80 shadow-2xs flex items-center justify-center text-[10px] font-mono text-muted-foreground">QR</div>
          </div>
        </div>

        <div class="flex items-baseline justify-between gap-2 mt-2.5">
          <span class="text-[14px] font-medium text-foreground group-hover:opacity-75 transition-opacity">
            {{ siteLang === 'vi' ? item.titleVi : item.title }}
          </span>
          <span class="text-[13px] text-muted-foreground tabular-nums">
            {{ item.date }}
          </span>
        </div>
      </a>
    </div>
  </section>
</template>
