<script setup lang="ts">
import { ArrowUp, BookOpen, Boxes, ChevronDown, Code2, ExternalLink, HardDrive, Network, Rocket, Terminal } from '@lucide/vue'
import { Button } from '~/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '~/components/ui/dropdown-menu'
import { getRegistryEntry } from '~/data/registry'
import { cn } from '~/lib/utils'
import { siteLang, toggleSiteLang } from '~/logics'

const yakMapUrl = getRegistryEntry('yak-map')?.url || 'https://yakmap.tuquet.com/'
const operonConsoleUrl = getRegistryEntry('operon')?.url || 'https://operon.tuquet.com/'
const storageUrl = getRegistryEntry('storage-hub')?.url || 'https://storage.tuquet.com/'
const releasesUrl = getRegistryEntry('releases')?.url || 'https://release.tuquet.com/'

const operonLinks = computed(() => [
  {
    title: siteLang.value === 'vi' ? 'Đồ thị hệ sinh thái' : 'Ecosystem Graph',
    subtitle: 'yakmap.tuquet.com',
    href: yakMapUrl,
    icon: Network,
    featured: true,
  },
  {
    title: 'Web Console',
    subtitle: 'operon.tuquet.com',
    href: operonConsoleUrl,
    icon: Terminal,
  },
  {
    title: 'Storage Hub',
    subtitle: 'storage.tuquet.com',
    href: storageUrl,
    icon: HardDrive,
  },
  {
    title: siteLang.value === 'vi' ? 'Bản phát hành' : 'Releases',
    subtitle: 'release.tuquet.com',
    href: releasesUrl,
    icon: Rocket,
  },
  {
    title: siteLang.value === 'vi' ? 'Tài liệu' : 'Docs',
    subtitle: 'docs.tuquet.com',
    href: 'https://docs.tuquet.com/',
    icon: BookOpen,
  },
])

function toTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
}

const { y: scroll } = useWindowScroll()
</script>

<template>
  <header class="header z-40 print:hidden">
    <RouterLink
      class="size-10 sm:size-12 absolute xl:fixed left-4 top-4 sm:left-5 sm:top-5 select-none outline-none"
      to="/"
      focusable="false"
    >
      <Logo />
    </RouterLink>
    <Button
      variant="outline"
      size="icon"
      type="button"
      :title="siteLang === 'vi' ? 'Lên đầu trang' : 'Scroll to top'"
      :aria-label="siteLang === 'vi' ? 'Lên đầu trang' : 'Scroll to top'"
      :class="cn(
        'fixed right-3 bottom-3 rounded-full z-100 print:hidden transition-opacity duration-300',
        scroll > 300 ? 'opacity-70 hover:opacity-100' : 'opacity-0 pointer-events-none',
      )"
      @click="toTop()"
    >
      <ArrowUp />
    </Button>
    <nav class="nav">
      <div class="spacer" />
      <div class="right print:opacity-0">
        <RouterLink to="/posts" :title="siteLang === 'vi' ? 'Bài viết' : 'Blog'">
          <span class="lt-md:hidden">{{ siteLang === 'vi' ? 'Bài viết' : 'Blog' }}</span>
          <div i-ri-article-line md:hidden />
        </RouterLink>
        <RouterLink to="/projects" :title="siteLang === 'vi' ? 'Dự án' : 'Projects'">
          <span class="lt-md:hidden">{{ siteLang === 'vi' ? 'Dự án' : 'Projects' }}</span>
          <div i-ri-lightbulb-line class="md:hidden" />
        </RouterLink>
        <DropdownMenu>
          <DropdownMenuTrigger
            type="button"
            class="nav-dropdown-trigger inline-flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0 text-inherit opacity-60 hover:opacity-100 data-[state=open]:opacity-100 transition-opacity outline-none"
            :title="siteLang === 'vi' ? 'Hệ sinh thái & Đồ thị Operon' : 'Operon Ecosystem & Graph'"
            aria-label="Operon"
          >
            <span class="lt-md:hidden inline-flex items-center gap-0.5">
              Operon
              <ChevronDown class="size-3.5 opacity-75" />
            </span>
            <Boxes class="size-4.5 md:hidden" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" class="w-64">
            <DropdownMenuLabel class="text-xs font-normal text-muted-foreground">
              {{ siteLang === 'vi' ? 'Hệ sinh thái Operon' : 'Operon Ecosystem' }}
            </DropdownMenuLabel>
            <template v-for="(item, idx) in operonLinks" :key="item.href">
              <DropdownMenuItem as-child>
                <a
                  :href="item.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-start gap-2.5 w-full cursor-pointer no-underline"
                >
                  <component
                    :is="item.icon"
                    class="size-4 mt-0.5 shrink-0"
                    :class="item.featured ? 'text-foreground' : 'text-muted-foreground'"
                  />
                  <div class="flex flex-col min-w-0 flex-1">
                    <span class="text-sm leading-tight" :class="item.featured ? 'font-medium' : ''">
                      {{ item.title }}
                    </span>
                    <span class="text-xs text-muted-foreground truncate">
                      {{ item.subtitle }}
                    </span>
                  </div>
                  <ExternalLink class="size-3 mt-1 shrink-0 text-muted-foreground opacity-60" />
                </a>
              </DropdownMenuItem>
              <DropdownMenuSeparator v-if="idx === 0" />
            </template>
            <DropdownMenuSeparator />
            <DropdownMenuItem as-child>
              <a
                href="https://github.com/operon-system/operon"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-start gap-2.5 w-full cursor-pointer no-underline"
              >
                <Code2 class="size-4 mt-0.5 shrink-0 text-muted-foreground" />
                <div class="flex flex-col min-w-0 flex-1">
                  <span class="text-sm leading-tight">GitHub</span>
                  <span class="text-xs text-muted-foreground truncate">
                    github.com/operon-system/operon
                  </span>
                </div>
                <ExternalLink class="size-3 mt-1 shrink-0 text-muted-foreground opacity-60" />
              </a>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <RouterLink to="/cv" :title="siteLang === 'vi' ? 'Hồ sơ (CV)' : 'CV'">
          <span class="lt-md:hidden">CV</span>
          <div i-ri-file-text-line class="md:hidden" />
        </RouterLink>
        <RouterLink to="/clients" :title="siteLang === 'vi' ? 'Khách hàng' : 'Clients'">
          <span class="lt-md:hidden">{{ siteLang === 'vi' ? 'Khách hàng' : 'Clients' }}</span>
          <div i-ri-building-2-line class="md:hidden" />
        </RouterLink>
        <a href="https://fb.com/quet.jr" target="_blank" title="Facebook" class="lt-md:hidden">
          <div i-ri-facebook-fill />
        </a>
        <a href="https://github.com/tuquet" target="_blank" title="GitHub" class="lt-md:hidden">
          <div i-uil-github-alt />
        </a>
        <a href="/feed.xml" target="_blank" title="RSS" class="lt-md:hidden inline-flex items-center">
          <div i-la-rss-square style="font-size:1.25rem; margin: 0 -0.125rem;" />
        </a>
        <Button
          variant="ghost"
          size="sm"
          type="button"
          class="h-8 px-2 font-mono text-xs uppercase opacity-70 hover:opacity-100"
          :title="siteLang === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'"
          :aria-label="siteLang === 'vi' ? 'Switch language to English' : 'Chuyển ngôn ngữ sang Tiếng Việt'"
          @click="toggleSiteLang"
        >
          {{ siteLang === 'vi' ? 'VI' : 'EN' }}
        </Button>
        <ToggleTheme />
      </div>
    </nav>
  </header>
</template>

<style scoped>
.header h1 {
  margin-bottom: 0;
}

.logo {
  position: absolute;
  top: 1.5rem;
  left: 1.5rem;
}

.nav {
  padding: 1.5rem 1.25rem 1.5rem 4.25rem;
  width: 100%;
  display: grid;
  grid-template-columns: auto max-content;
  box-sizing: border-box;
}

@media (min-width: 640px) {
  .nav {
    padding: 2rem;
  }
}

.nav > * {
  margin: auto;
}

.nav img {
  margin-bottom: 0;
}

.nav a {
  cursor: pointer;
  text-decoration: none;
  color: inherit;
  transition: opacity 0.2s ease;
  opacity: 0.6;
  outline: none;
}

.nav a:hover {
  opacity: 1;
  text-decoration-color: inherit;
}

.nav .right {
  display: grid;
  grid-gap: 0.75rem;
  grid-auto-flow: column;
}

@media (min-width: 640px) {
  .nav .right {
    grid-gap: 1.2rem;
  }
}

.nav .right > * {
  margin: auto;
}
</style>
