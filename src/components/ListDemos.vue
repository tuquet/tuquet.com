<script setup lang="ts">
import { Badge } from '~/components/ui/badge'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '~/components/ui/card'
import { getRegistryEntry, resolveRegistryLogo } from '~/data/registry'
import { siteLang } from '~/logics'

interface DemoItem {
  title: string
  titleVi?: string
  category: string
  categoryVi?: string
  color: string
  hoverBorder: string
  hoverBg: string
  hoverText: string
  desc: string
  descVi?: string
  tags: string[]
  tagsVi?: string[]
  link: string
  external: boolean
  logo?: string
}

function demoFromRegistry(id: string, fallbackUrl: string) {
  return {
    link: getRegistryEntry(id)?.url || fallbackUrl,
    logo: resolveRegistryLogo(id) || resolveRegistryLogo(fallbackUrl),
  }
}

const demos: DemoItem[] = [
  {
    title: 'Operon Web Console',
    category: 'Micro-App Workstation',
    categoryVi: 'Không gian làm việc Micro-App',
    color: 'text-emerald-500',
    hoverBorder: 'hover:border-emerald-500/50',
    hoverBg: 'hover:bg-emerald-500/5',
    hoverText: 'group-hover:text-emerald-500',
    desc: 'Live web console for the Operon platform: Vue 3, Shadcn UI, and @operon/kernel micro-app host shell unifying automation, workspaces, tasks, and system controls.',
    descVi: 'Web console trực tuyến của nền tảng Operon: Vue 3, Shadcn UI và @operon/kernel micro-app host shell thống nhất tự động hóa, workspace, tác vụ và điều khiển hệ thống.',
    tags: ['Vue 3 / Shadcn UI', '@operon/kernel', 'Supabase'],
    tagsVi: ['Vue 3 / Shadcn UI', '@operon/kernel', 'Supabase'],
    external: true,
    ...demoFromRegistry('operon', 'https://operon.tuquet.com/'),
  },
  {
    title: 'Yak Map Dependency Graph',
    titleVi: 'Đồ thị phụ thuộc Yak Map',
    category: 'Interactive Lineage Graph',
    categoryVi: 'Đồ thị luồng phụ thuộc tương tác',
    color: 'text-lime-500',
    hoverBorder: 'hover:border-lime-500/50',
    hoverBg: 'hover:bg-lime-500/5',
    hoverText: 'group-hover:text-lime-500',
    desc: 'Interactive dependency and lineage graph visualizing monorepo packages, open-source services, and relationships across projects.',
    descVi: 'Đồ thị tương tác trực quan hóa các gói monorepo, dịch vụ mã nguồn mở và mối liên hệ kiến trúc giữa các dự án.',
    tags: ['TypeScript', 'Interactive Graph'],
    tagsVi: ['TypeScript', 'Đồ thị tương tác'],
    external: true,
    ...demoFromRegistry('yak-map', 'https://yakmap.tuquet.com/'),
  },
  {
    title: 'Operon Releases Dashboard',
    titleVi: 'Bảng điều phối phát hành Operon',
    category: 'Software Distribution',
    categoryVi: 'Phân phối phần mềm',
    color: 'text-amber-500',
    hoverBorder: 'hover:border-amber-500/50',
    hoverBg: 'hover:bg-amber-500/5',
    hoverText: 'group-hover:text-amber-500',
    desc: 'Automated release tracking and distribution dashboard indexing multi-repo CLI, desktop, and tooling builds across the ecosystem.',
    descVi: 'Dashboard theo dõi và phân phối bản phát hành tự động, lập chỉ mục các bản dựng CLI, desktop và công cụ đa repo trong hệ sinh thái.',
    tags: ['TypeScript', 'Release Tracker'],
    tagsVi: ['TypeScript', 'Theo dõi phát hành'],
    external: true,
    ...demoFromRegistry('releases', 'https://release.tuquet.com/'),
  },
  {
    title: 'Storage Hub',
    category: 'Cloud Storage & WebDAV',
    categoryVi: 'Lưu trữ đám mây & WebDAV',
    color: 'text-sky-500',
    hoverBorder: 'hover:border-sky-500/50',
    hoverBg: 'hover:bg-sky-500/5',
    hoverText: 'group-hover:text-sky-500',
    desc: 'Multi-workspace cloud storage hub powered by Cloudflare Pages, D1, R2, and WebDAV for syncing antidetect browser profiles and media assets.',
    descVi: 'Hệ thống lưu trữ đám mây đa workspace chạy trên Cloudflare Pages, D1, R2 và WebDAV để đồng bộ hồ sơ trình duyệt antidetect và tài nguyên media.',
    tags: ['Cloudflare Pages', 'D1 / R2', 'WebDAV'],
    tagsVi: ['Cloudflare Pages', 'D1 / R2', 'WebDAV'],
    external: true,
    ...demoFromRegistry('storage-hub', 'https://storage.tuquet.com/'),
  },
]
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 not-prose mt-6">
    <a
      v-for="demo in demos"
      :key="demo.title"
      :href="demo.link"
      :target="demo.external ? '_blank' : undefined"
      :rel="demo.external ? 'noopener' : undefined"
      class="group block no-underline"
    >
      <Card
        class="h-full gap-3 py-4 sm:py-6 transition duration-300"
        :class="[demo.hoverBorder, demo.hoverBg]"
      >
        <CardHeader class="px-4 sm:px-6 gap-2">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <img
                v-if="demo.logo"
                :src="demo.logo"
                :alt="`${demo.title} logo`"
                class="size-4 rounded-sm object-contain"
              >
              <span class="text-xs uppercase tracking-wider font-semibold" :class="demo.color">
                {{ siteLang === 'vi' && demo.categoryVi ? demo.categoryVi : demo.category }}
              </span>
            </div>
            <span class="text-xs text-muted-foreground group-hover:translate-x-1 transition-transform">&rarr;</span>
          </div>
          <CardTitle class="text-lg sm:text-xl font-bold transition-colors" :class="demo.hoverText">
            {{ siteLang === 'vi' && demo.titleVi ? demo.titleVi : demo.title }}
          </CardTitle>
        </CardHeader>
        <CardContent class="px-4 sm:px-6 flex-1">
          <p class="text-sm text-muted-foreground leading-relaxed m-0">
            {{ siteLang === 'vi' && demo.descVi ? demo.descVi : demo.desc }}
          </p>
        </CardContent>
        <CardFooter class="px-4 sm:px-6 flex flex-wrap gap-1.5">
          <Badge
            v-for="tag in (siteLang === 'vi' && demo.tagsVi ? demo.tagsVi : demo.tags)"
            :key="tag"
            variant="secondary"
            class="rounded-md font-normal"
          >
            {{ tag }}
          </Badge>
        </CardFooter>
      </Card>
    </a>
  </div>
</template>
