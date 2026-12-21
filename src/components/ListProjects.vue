<script setup lang="ts">
import { ArrowUpRight, Network, Rocket, Star } from '@lucide/vue'
import { computed } from 'vue'
import { Badge } from '~/components/ui/badge'
import { Button } from '~/components/ui/button'
import { Card } from '~/components/ui/card'
import defaultData from '~/data/projects-data.json'
import { siteLang } from '~/logics'

interface ProjectItem {
  name: string
  repo: string
  url: string
  link: string
  homepage?: string | null
  description: string
  desc?: string
  icon: string
  stars: number
  forks: number
  language?: string | null
  topics: string[]
  category: string
  isArchived: boolean
}

const VI_CATEGORY: Record<string, string> = {
  'Operon Ecosystem': 'Hệ sinh thái Operon',
  'Tools & Web Apps': 'Công cụ & Ứng dụng Web',
}

const VI_DESC: Record<string, string> = {
  'operon-system/operon': 'Nền tảng runtime tự động hóa local-first và console trình duyệt antidetect kết hợp core (Rust), console (Vue 3 / Tauri v2) và control plane Supabase',
  'operon-system/console#quiz': 'Nền tảng học & ôn tập miễn phí vì cộng đồng (offline-first): lộ trình học tương tác, thẻ thuật ngữ, in phiếu A4 nhiều mã đề và kho đề mở AI/CSV/JSON',
  'operon-system/quiz-packs': 'Kho bộ đề cộng đồng (JSON) cho Operon Quiz Hub — mở Pull Request để cùng đóng góp tài liệu học tập miễn phí cho mọi người',
  'operon-system/console': 'Không gian làm việc micro-app và ứng dụng desktop Tauri v2 xây dựng với Vue 3, Shadcn UI, TanStack Query và @operon/kernel',
  'operon-system/storage': 'Hệ thống lưu trữ đám mây đa workspace: Cloudflare Pages + D1 + R2 + WebDAV đồng bộ hồ sơ trình duyệt antidetect & media',
  'tuquet/skills-pack': 'Thư viện tuyển chọn các AI agent skill và runbook tự động hóa tối giản cho sản phẩm thực tế',
  'tuquet/yak-map': 'Bản đồ kiến trúc trực quan tương tác giúp phân rã các phụ thuộc monorepo và luồng dữ liệu',
  'tuquet/releases': 'Dashboard theo dõi và phân phối bản phát hành tự động cho các phần mềm và công cụ mã nguồn mở',
  'tuquet/store': 'Nền tảng thương mại điện tử Medusa v2 với Storefront Next.js và Docker',
  'tuquet/kernel': 'Thư viện kernel nhẹ điều phối giao tiếp micro-app, sandbox và điều khiển host shell',
  'tuquet/tools': 'Bộ công cụ CLI cá nhân cho máy trạm và tự động hóa tác vụ (tunnel, hrms)',
  'tuquet/bot': 'Trung tâm cảnh báo và giám sát sự cố thời gian thực (Telegram ChatOps + Cloudflare Edge Relay)',
  'tuquet/runner': 'Engine thực thi tác vụ phân tán gọn nhẹ viết bằng Rust',
}

function getCategoryTitle(key: string) {
  return siteLang.value === 'vi' ? (VI_CATEGORY[key] || key) : key
}

function getItemDescription(item: ProjectItem) {
  if (siteLang.value === 'vi' && item.repo && VI_DESC[item.repo])
    return VI_DESC[item.repo]
  return item.description || item.desc
}

const props = defineProps<{
  projects?: Record<string, ProjectItem[]>
}>()

const projects = computed<Record<string, ProjectItem[]>>(() => {
  if (props.projects && Object.keys(props.projects).length > 0)
    return props.projects
  return (defaultData.categories as unknown as Record<string, ProjectItem[]>) || {}
})

function isSpotlight(key: string, idx: number) {
  const list = projects.value[key] || []
  return idx === 0 && list.length > 1 && list.length % 2 === 1
}

function slug(name: string) {
  return name.toLowerCase().replace(/[\s\\/]+/g, '-')
}
</script>

<template>
  <div class="max-w-[var(--prose-max-width)] mx-auto">
    <p class="mt--4 mb-6 text-muted-foreground text-base sm:text-lg">
      {{ siteLang === 'vi'
        ? 'Nền tảng mã nguồn mở, runtime ưu tiên cục bộ (local-first) và các ứng dụng web cho lập trình viên.'
        : 'Open-source platforms, local-first runtimes, and developer web applications.' }}
    </p>

    <!-- Quick Links Bar (3 items) -->
    <div class="flex flex-wrap items-center gap-2 mb-10">
      <Button
        as="a"
        variant="outline"
        size="sm"
        href="https://github.com/tuquet"
        target="_blank"
        rel="noopener noreferrer"
        class="no-underline"
      >
        <div i-ph-github-logo-duotone />
        <span>GitHub</span>
      </Button>
      <Button
        as="a"
        variant="outline"
        size="sm"
        href="https://yakmap.tuquet.com/"
        target="_blank"
        rel="noopener noreferrer"
        class="no-underline"
      >
        <Network data-icon="inline-start" />
        <span>Yak Map</span>
      </Button>
      <Button
        as="a"
        variant="outline"
        size="sm"
        href="https://release.tuquet.com/"
        target="_blank"
        rel="noopener noreferrer"
        class="no-underline"
      >
        <Rocket data-icon="inline-start" />
        <span>Releases</span>
      </Button>
    </div>

    <!-- Category Sections -->
    <section
      v-for="(key, cidx) in Object.keys(projects)"
      :key="key"
      class="mb-12 slide-enter"
      :style="{ '--enter-stage': cidx + 1 }"
    >
      <div
        :id="slug(key)"
        class="flex items-baseline justify-between border-b pb-2.5 mb-5"
      >
        <h2 class="text-sm font-mono uppercase tracking-widest font-semibold text-foreground/80 m-0">
          {{ getCategoryTitle(key) }}
        </h2>
        <span class="text-xs font-mono text-muted-foreground">
          {{ projects[key].length }} {{ siteLang === 'vi' ? 'dự án' : 'repos' }}
        </span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
        <Card
          v-for="(item, idx) in projects[key]"
          :key="item.repo || idx"
          class="relative group p-4 sm:p-5 gap-0 rounded-xl shadow-none border-border/80 bg-card/60 hover:border-foreground/25 hover:bg-accent/35 transition-all duration-200"
          :class="{ 'md:col-span-2': isSpotlight(key, idx) }"
        >
          <div class="flex items-start gap-3.5 sm:gap-4">
            <!-- Uniform Icon Container -->
            <div
              v-if="item.icon"
              class="size-10 rounded-lg border border-border/70 bg-muted/40 flex items-center justify-center shrink-0 transition-colors group-hover:border-foreground/20 group-hover:bg-background"
            >
              <img
                v-if="item.icon.startsWith('http') || item.icon.startsWith('/')"
                :src="item.icon"
                :alt="`${item.name} logo`"
                class="size-5 object-contain"
              >
              <div
                v-else
                class="text-lg text-foreground/75 transition-transform duration-200 group-hover:scale-105 group-hover:text-foreground"
                :class="item.icon || 'i-carbon-unknown'"
              />
            </div>

            <!-- Main Content -->
            <div class="flex-auto min-w-0">
              <div class="flex items-start justify-between gap-2">
                <div class="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
                  <a
                    :href="item.url || item.link"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="text-base font-semibold tracking-tight text-foreground no-underline!"
                    :title="item.name"
                  >
                    {{ item.name }}
                  </a>

                  <span
                    v-if="item.language"
                    class="text-[11px] font-mono text-muted-foreground bg-muted/70 px-1.5 py-0.5 rounded"
                  >
                    {{ item.language }}
                  </span>

                  <Badge
                    v-if="item.stars && item.stars >= 5"
                    variant="outline"
                    class="text-[11px] px-1.5 py-0 shrink-0 text-muted-foreground"
                    title="GitHub Stars"
                  >
                    <Star class="text-amber-500" />
                    {{ item.stars }}
                  </Badge>

                  <Badge
                    v-if="item.topics?.includes('community')"
                    variant="outline"
                    class="text-[10px] px-1.5 py-0 font-mono tracking-tight text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border-emerald-500/25"
                  >
                    {{ siteLang === 'vi' ? 'miễn phí · cộng đồng' : 'free · community' }}
                  </Badge>

                  <Badge
                    v-if="item.isArchived"
                    variant="secondary"
                    class="text-[10px] px-1.5 py-0 uppercase font-mono tracking-wide"
                  >
                    {{ siteLang === 'vi' ? 'lưu trữ' : 'archived' }}
                  </Badge>
                </div>

                <a
                  v-if="item.homepage"
                  :href="item.homepage"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="relative z-10 shrink-0 inline-flex items-center gap-0.5 rounded-md px-2 py-0.5 text-[11px] font-mono font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 no-underline! transition-colors"
                  :title="siteLang === 'vi' ? `Mở trực tuyến ${item.name}` : `Open ${item.name} live`"
                >
                  <span>live</span>
                  <ArrowUpRight class="size-3" />
                </a>
                <ArrowUpRight
                  v-else
                  class="size-4 shrink-0 text-muted-foreground/35 group-hover:text-muted-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </div>

              <p class="text-sm text-muted-foreground font-normal mt-1.5 leading-relaxed m-0">
                {{ getItemDescription(item) }}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>

    <!-- Footer Links -->
    <div class="prose pb-5 mx-auto mt-8 text-center">
      <a href="https://github.com/tuquet" target="_blank" rel="noopener noreferrer" class="op55 hover:op90 text-sm">
        {{ siteLang === 'vi' ? 'Khám phá toàn bộ kho mã nguồn trên GitHub @tuquet' : 'Explore all repositories on GitHub @tuquet' }} &rarr;
      </a>
    </div>
  </div>
</template>
