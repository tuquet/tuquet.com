<script setup lang="ts">
import type { Post } from '~/types'
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { formatDate, siteLang } from '~/logics'

const props = defineProps<{
  type?: string
  posts?: Post[]
  extra?: Post[]
}>()

const router = useRouter()
const routes: Post[] = router.getRoutes()
  .filter(i => i.path.startsWith('/posts') && i.meta?.frontmatter?.date && !i.meta?.frontmatter?.draft)
  .filter(i => !i.path.endsWith('.html') && (i.meta?.frontmatter?.type || 'blog').split('+').includes(props.type || 'blog'))
  .map(i => ({
    path: i.meta.frontmatter.redirect || i.path,
    title: i.meta.frontmatter.title,
    date: i.meta.frontmatter.date,
    lang: i.meta.frontmatter.lang,
    duration: i.meta.frontmatter.duration,
    recording: i.meta.frontmatter.recording,
    upcoming: i.meta.frontmatter.upcoming,
    redirect: i.meta.frontmatter.redirect,
    place: i.meta.frontmatter.place,
  }))

const posts = computed(() =>
  [...(props.posts || routes), ...(props.extra || [])]
    .sort((a, b) => +new Date(b.date) - +new Date(a.date)),
)

const getYear = (a: Date | string | number) => new Date(a).getFullYear()
const isFuture = (a?: Date | string | number) => a && new Date(a) > new Date()
const isSameYear = (a?: Date | string | number, b?: Date | string | number) => a && b && getYear(a) === getYear(b)

function isSameGroup(a: Post, b?: Post) {
  return (isFuture(a.date) === isFuture(b?.date)) && isSameYear(a.date, b?.date)
}

function getGroupName(p: Post) {
  if (isFuture(p.date))
    return siteLang.value === 'vi' ? 'Sắp ra mắt' : 'Upcoming'
  return getYear(p.date)
}
</script>

<template>
  <section class="max-w-[620px] mx-auto">
    <div v-if="!posts.length" class="py-4 text-[14px] text-muted-foreground">
      {{ siteLang === 'vi' ? 'Chưa có bài viết.' : 'Nothing here yet.' }}
    </div>

    <template v-for="(route, idx) in posts" :key="route.path">
      <div
        v-if="!isSameGroup(route, posts[idx - 1])"
        class="flex items-center gap-3 mt-8 mb-3 first:mt-2 select-none"
      >
        <span class="font-mono text-[12px] text-muted-foreground tabular-nums">
          {{ getGroupName(route) }}
        </span>
        <div class="h-px flex-1 bg-border/60" />
      </div>

      <component
        :is="route.path.includes('://') ? 'a' : 'RouterLink'"
        v-bind="
          route.path.includes('://') ? {
            href: route.path,
            target: '_blank',
            rel: 'noopener noreferrer',
          } : {
            to: route.path,
          }
        "
        class="group py-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6 no-underline hover:opacity-75 transition-opacity"
      >
        <span class="text-[14.5px] font-medium text-foreground leading-snug">
          {{ route.title }}
          <span
            v-if="route.redirect"
            class="inline-block ml-1 text-[11px] text-muted-foreground i-carbon-arrow-up-right align-middle"
          />
        </span>

        <span class="inline-flex items-center gap-2 text-[13px] text-muted-foreground whitespace-nowrap shrink-0 tabular-nums">
          <span
            v-if="siteLang === 'vi' && (!route.lang || route.lang === 'en')"
            class="text-[10px] font-mono px-1 rounded border border-border/70"
          >
            EN
          </span>
          <span>{{ formatDate(route.date, true) }}</span>
        </span>
      </component>
    </template>
  </section>
</template>
