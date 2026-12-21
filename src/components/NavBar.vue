<script setup lang="ts">
import { ArrowUp, BookOpen, ChevronDown, ExternalLink, Terminal } from '@lucide/vue'
import { Button } from '~/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '~/components/ui/dropdown-menu'
import { cn } from '~/lib/utils'
import { siteLang, toggleSiteLang } from '~/logics'

const projectLinks = [
  {
    title: 'The Agent Browser',
    subtitle: 'operon-system/operon',
    href: 'https://github.com/operon-system/operon',
    icon: Terminal,
  },
  {
    title: 'Operon Quiz',
    subtitle: 'operon-system/console',
    href: 'https://github.com/operon-system/console/tree/main/apps/quiz',
    icon: BookOpen,
  },
]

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
        <DropdownMenu>
          <DropdownMenuTrigger
            type="button"
            class="nav-dropdown-trigger inline-flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0 text-inherit opacity-60 hover:opacity-100 data-[state=open]:opacity-100 transition-opacity outline-none"
            :title="siteLang === 'vi' ? 'Dự án' : 'Projects'"
            :aria-label="siteLang === 'vi' ? 'Dự án' : 'Projects'"
          >
            <span class="lt-md:hidden inline-flex items-center gap-0.5">
              {{ siteLang === 'vi' ? 'Dự án' : 'Projects' }}
              <ChevronDown class="size-3.5 opacity-75" />
            </span>
            <div i-ri-lightbulb-line class="md:hidden" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" class="w-64">
            <DropdownMenuItem
              v-for="item in projectLinks"
              :key="item.href"
              as-child
            >
              <a
                :href="item.href"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-start gap-2.5 w-full cursor-pointer no-underline"
              >
                <component :is="item.icon" class="size-4 mt-0.5 shrink-0 text-muted-foreground" />
                <div class="flex flex-col min-w-0 flex-1">
                  <span class="text-sm leading-tight">{{ item.title }}</span>
                  <span class="text-xs text-muted-foreground truncate">{{ item.subtitle }}</span>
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
