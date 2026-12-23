<script setup lang="ts">
import { Check, Copy } from '@lucide/vue'
import { OPERON_SKILLS } from '~/data/site-showcase'
import { siteLang } from '~/logics'

const copiedKey = ref<string | null>(null)
let resetTimer: ReturnType<typeof setTimeout> | undefined

async function copyCmd(key: string, text: string) {
  if (typeof navigator === 'undefined' || !navigator.clipboard)
    return
  try {
    await navigator.clipboard.writeText(text)
    copiedKey.value = key
    if (resetTimer)
      clearTimeout(resetTimer)
    resetTimer = setTimeout(() => {
      copiedKey.value = null
    }, 1600)
  }
  catch {}
}

const categories = computed(() => {
  const order: Array<'Engineering Standards' | 'Core Stack & Runtimes' | 'Product Playbooks'> = [
    'Engineering Standards',
    'Core Stack & Runtimes',
    'Product Playbooks',
  ]
  return order.map(cat => ({
    id: cat,
    title: siteLang.value === 'vi'
      ? (OPERON_SKILLS.find(s => s.category === cat)?.categoryVi ?? cat)
      : cat,
    items: OPERON_SKILLS.filter(s => s.category === cat),
  }))
})

onUnmounted(() => {
  if (resetTimer)
    clearTimeout(resetTimer)
})
</script>

<template>
  <section class="max-w-[620px] mx-auto space-y-12">
    <!-- Featured first-party pack -->
    <div>
      <div class="flex items-center gap-3 mb-4">
        <a
          href="https://github.com/operon-system/skills"
          target="_blank"
          rel="noopener noreferrer"
          class="text-[14px] font-semibold tracking-tight text-foreground no-underline hover:opacity-75 transition-opacity whitespace-nowrap"
        >
          <span class="text-muted-foreground font-normal">/</span>operon-system/skills
        </a>
        <div class="h-px flex-1 bg-border/70" />
      </div>

      <p v-if="siteLang !== 'vi'" class="text-[14.5px] leading-[1.65] text-zinc-600 dark:text-zinc-400 m-0 mb-5">
        My first-party pack of <span class="text-foreground font-medium">11 agent skills</span> following
        <a href="https://agentskills.io" target="_blank" rel="noopener noreferrer" class="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">agentskills.io</a>
        and OpenAI <span class="text-foreground">openai.yaml</span> metadata — encoding SOLID boundaries, conventions, and pinned playbooks across
        <span class="text-foreground font-medium">Claude</span>, <span class="text-foreground font-medium">Codex</span>,
        <span class="text-foreground font-medium">Antigravity</span>, and <span class="text-foreground font-medium">OpenRouter</span>.
        Built alongside an internal agentic harness on the VinFast project at CMC Global <em>(confidential)</em>.
      </p>
      <p v-else class="text-[14.5px] leading-[1.65] text-zinc-600 dark:text-zinc-400 m-0 mb-5">
        Bộ <span class="text-foreground font-medium">11 agent skills chính chủ</span> theo chuẩn
        <a href="https://agentskills.io" target="_blank" rel="noopener noreferrer" class="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground">agentskills.io</a>
        và metadata <span class="text-foreground">openai.yaml</span> — gói gọn SOLID, convention và playbook techstack cho
        <span class="text-foreground font-medium">Claude</span>, <span class="text-foreground font-medium">Codex</span>,
        <span class="text-foreground font-medium">Antigravity</span> và <span class="text-foreground font-medium">OpenRouter</span>.
        Đồng hành cùng kinh nghiệm xây dựng agentic harness nội bộ trên dự án VinFast tại CMC Global <em>(bảo mật)</em>.
      </p>

      <!-- Command + minimalist isometric architecture preview card -->
      <div class="rounded-xl border border-border/80 overflow-hidden bg-zinc-50/80 dark:bg-zinc-900/50">
        <button
          type="button"
          class="w-full px-4 py-2.5 flex items-center justify-between gap-3 bg-white dark:bg-zinc-950 border-0 border-b border-border/60 text-left cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-900/80 transition-colors"
          @click="copyCmd('pack', 'npx skills add operon-system/skills')"
        >
          <span class="font-mono text-[12px] text-foreground truncate">
            <span class="text-muted-foreground mr-2">›</span>npx skills add operon-system/skills
          </span>
          <span class="inline-flex items-center gap-1 text-[11px] text-muted-foreground shrink-0">
            <Check v-if="copiedKey === 'pack'" class="size-3.5 text-foreground" />
            <Copy v-else class="size-3.5" />
            <span>{{ copiedKey === 'pack' ? (siteLang === 'vi' ? 'đã chép' : 'copied') : (siteLang === 'vi' ? 'chép' : 'copy') }}</span>
          </span>
        </button>

        <div class="px-6 py-8 flex flex-col items-center justify-center gap-4">
          <svg viewBox="0 0 360 156" class="w-full max-w-[330px] h-auto text-zinc-400 dark:text-zinc-600" fill="none" stroke="currentColor" stroke-width="0.95" stroke-linejoin="round">
            <!-- Base isometric plate -->
            <polygon points="180,14 334,76 180,138 26,76" class="fill-white/90 dark:fill-zinc-950/70" stroke-opacity="0.65" />
            <polygon points="180,138 334,76 334,84 180,146" class="fill-zinc-100/80 dark:fill-zinc-900/90" stroke-opacity="0.55" />
            <polygon points="26,76 180,138 180,146 26,84" class="fill-zinc-100/45 dark:fill-zinc-900/45" stroke-opacity="0.55" />

            <!-- Back row: 3 Engineering Standards blocks -->
            <g class="fill-white dark:fill-zinc-950" stroke-opacity="0.6">
              <polygon points="122,42 146,52 122,62 98,52" />
              <polygon points="98,52 122,62 122,74 98,64" />
              <polygon points="146,52 122,62 122,74 146,64" class="fill-zinc-50 dark:fill-zinc-900" />

              <polygon points="180,26 204,36 180,46 156,36" />
              <polygon points="156,36 180,46 180,68 156,58" />
              <polygon points="204,36 180,46 180,68 204,58" class="fill-zinc-50 dark:fill-zinc-900" />

              <polygon points="238,42 262,52 238,62 214,52" />
              <polygon points="214,52 238,62 238,74 214,64" />
              <polygon points="262,52 238,62 238,74 262,64" class="fill-zinc-50 dark:fill-zinc-900" />
            </g>

            <!-- Middle row: 6 Core Stack & Runtimes blocks -->
            <g class="fill-white dark:fill-zinc-950" stroke-opacity="0.8">
              <polygon points="84,62 108,72 84,82 60,72" />
              <polygon points="60,72 84,82 84,96 60,86" />
              <polygon points="108,72 84,82 84,96 108,86" class="fill-zinc-50 dark:fill-zinc-900" />

              <polygon points="138,54 162,64 138,74 114,64" />
              <polygon points="114,64 138,74 138,94 114,84" />
              <polygon points="162,64 138,74 138,94 162,84" class="fill-zinc-50 dark:fill-zinc-900" />

              <polygon points="222,54 246,64 222,74 198,64" />
              <polygon points="198,64 222,74 222,94 198,84" />
              <polygon points="246,64 222,74 222,94 246,84" class="fill-zinc-50 dark:fill-zinc-900" />

              <polygon points="276,62 300,72 276,82 252,72" />
              <polygon points="252,72 276,82 276,96 252,86" />
              <polygon points="300,72 276,82 276,96 300,86" class="fill-zinc-50 dark:fill-zinc-900" />
            </g>

            <!-- Highlighted focal center pillar: Operon MCP + Skills core -->
            <g>
              <polygon points="180,62 212,75 180,88 148,75" class="fill-white dark:fill-zinc-900 stroke-zinc-700 dark:stroke-zinc-300" stroke-width="1.15" />
              <polygon points="148,75 180,88 180,118 148,105" class="fill-white dark:fill-zinc-950 stroke-zinc-500 dark:stroke-zinc-400" />
              <polygon points="212,75 180,88 180,118 212,105" class="fill-zinc-100 dark:fill-zinc-900 stroke-zinc-500 dark:stroke-zinc-400" />
              <circle cx="180" cy="75" r="2.2" class="fill-zinc-800 dark:fill-zinc-200 stroke-none" />
              <circle cx="171" cy="75" r="1.4" class="fill-zinc-400 stroke-none" />
              <circle cx="189" cy="75" r="1.4" class="fill-zinc-400 stroke-none" />
            </g>

            <!-- Front accent tiles -->
            <g class="fill-white dark:fill-zinc-950" stroke-opacity="0.7">
              <polygon points="122,94 146,104 122,114 98,104" />
              <polygon points="98,104 122,114 122,124 98,114" />
              <polygon points="146,104 122,114 122,124 146,114" class="fill-zinc-50 dark:fill-zinc-900" />

              <polygon points="238,94 262,104 238,114 214,104" />
              <polygon points="214,104 238,114 238,124 214,114" />
              <polygon points="262,104 238,114 238,124 262,114" class="fill-zinc-50 dark:fill-zinc-900" />
            </g>
          </svg>
          <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] font-mono text-muted-foreground">
            <span>3 standards</span>
            <span class="opacity-35">·</span>
            <span>6 stack runtimes</span>
            <span class="opacity-35">·</span>
            <span>2 product playbooks</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Personal skills aggregator -->
    <div>
      <div class="flex items-center gap-3 mb-3">
        <a
          href="https://github.com/tuquet/skills-pack"
          target="_blank"
          rel="noopener noreferrer"
          class="text-[14px] font-semibold tracking-tight text-foreground no-underline hover:opacity-75 transition-opacity whitespace-nowrap"
        >
          <span class="text-muted-foreground font-normal">/</span>tuquet/skills-pack
        </a>
        <div class="h-px flex-1 bg-border/70" />
      </div>

      <p class="text-[14px] leading-[1.6] text-zinc-600 dark:text-zinc-400 m-0 mb-3">
        {{ siteLang === 'vi'
          ? 'Kho tổng hợp cá nhân gom các skills cộng đồng chọn lọc (Tauri, Supabase, Vue, review) qua meta.ts — không cần publish npm.'
          : 'Personal aggregator bundling curated upstream skills (Tauri, Supabase, Vue, workflow review) via meta.ts with zero npm publish needed.' }}
      </p>

      <button
        type="button"
        class="w-full px-3.5 py-2 rounded-lg border border-border/80 bg-white dark:bg-zinc-950 flex items-center justify-between gap-3 text-left cursor-pointer hover:border-zinc-400/70 dark:hover:border-zinc-600 transition-colors"
        @click="copyCmd('personal', 'npx skills add tuquet/skills-pack')"
      >
        <span class="font-mono text-[12px] text-foreground truncate">
          <span class="text-muted-foreground mr-2">›</span>npx skills add tuquet/skills-pack
        </span>
        <Check v-if="copiedKey === 'personal'" class="size-3.5 text-foreground shrink-0" />
        <Copy v-else class="size-3.5 text-muted-foreground shrink-0" />
      </button>
    </div>

    <!-- Individual skill index grouped by category -->
    <div v-for="group in categories" :key="group.id">
      <div class="flex items-center gap-3 mb-4">
        <h2 class="text-[13px] font-semibold tracking-tight text-foreground m-0 whitespace-nowrap">
          {{ group.title }}
        </h2>
        <div class="h-px flex-1 bg-border/60" />
      </div>

      <div class="divide-y divide-border/40">
        <div
          v-for="skill in group.items"
          :key="skill.name"
          class="py-3.5 first:pt-0 flex items-start justify-between gap-4"
        >
          <div class="min-w-0 flex-1">
            <div class="flex items-baseline gap-2 flex-wrap">
              <a
                :href="`https://github.com/operon-system/skills/blob/main/skills/${skill.name}/SKILL.md`"
                target="_blank"
                rel="noopener noreferrer"
                class="font-mono text-[13px] font-medium text-foreground no-underline hover:underline underline-offset-4"
              >
                /{{ skill.name }}
              </a>
              <span class="text-[11px] text-muted-foreground">{{ skill.repos }}</span>
            </div>
            <p class="text-[13.5px] leading-[1.55] text-muted-foreground m-0 mt-1">
              {{ siteLang === 'vi' ? skill.summaryVi : skill.summary }}
            </p>
          </div>

          <button
            type="button"
            :title="skill.command"
            :aria-label="`Copy install command for ${skill.name}`"
            class="mt-0.5 p-1.5 rounded-md border border-border/70 bg-transparent text-muted-foreground hover:text-foreground hover:border-zinc-400/70 transition-colors cursor-pointer shrink-0"
            @click="copyCmd(skill.name, skill.command)"
          >
            <Check v-if="copiedKey === skill.name" class="size-3.5 text-foreground" />
            <Copy v-else class="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
