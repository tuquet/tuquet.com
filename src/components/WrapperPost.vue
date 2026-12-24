<script lang='ts'>
let mermaidPromise: Promise<any> | null = null

function loadMermaid() {
  if (!mermaidPromise)
    mermaidPromise = import('mermaid').then(m => m.default || m)
  return mermaidPromise
}
</script>

<script setup lang='ts'>
import { formatDate, isDark, siteLang } from '~/logics'

const { frontmatter } = defineProps({
  frontmatter: {
    type: Object,
    required: true,
  },
})

const router = useRouter()
const route = useRoute()
const content = ref<HTMLDivElement>()

const base = 'https://tuquet.com'
const facebookUrl = 'https://fb.com/quet.jr'
const tweetUrl = computed(() => `https://twitter.com/intent/tweet?text=${encodeURIComponent(`Reading @quetjr's ${base}${route.path}\n\nI think...`)}`)

let isRenderingMermaid = false
let needsMermaidRerender = false

async function renderMermaid() {
  if (typeof window === 'undefined' || !content.value)
    return

  const targets = content.value.querySelectorAll('code.language-mermaid, div.mermaid-wrapper')
  if (!targets.length)
    return

  if (isRenderingMermaid) {
    needsMermaidRerender = true
    return
  }

  isRenderingMermaid = true
  try {
    const mermaid = await loadMermaid()

    mermaid.initialize({
      startOnLoad: false,
      theme: isDark.value ? 'dark' : 'default',
      securityLevel: 'loose',
      fontFamily: 'inherit',
    })

    let count = 0
    for (const el of Array.from(targets)) {
      let rawCode = ''
      let container: HTMLElement

      if (el.tagName.toLowerCase() === 'code') {
        rawCode = el.textContent || ''
        const pre = el.closest('pre') || el
        container = document.createElement('div')
        container.className = 'mermaid-wrapper'
        container.dataset.mermaidCode = rawCode
        try {
          const id = `mermaid-${Date.now()}-${count++}`
          const { svg, bindFunctions } = await mermaid.render(id, rawCode)
          container.innerHTML = svg
          pre.parentNode?.replaceChild(container, pre)
          bindFunctions?.(container)
        }
        catch (renderErr) {
          console.warn('Mermaid render error:', renderErr)
        }
      }
      else {
        container = el as HTMLElement
        rawCode = container.dataset.mermaidCode || ''
        if (!rawCode.trim())
          continue
        try {
          const id = `mermaid-${Date.now()}-${count++}`
          const { svg, bindFunctions } = await mermaid.render(id, rawCode)
          container.innerHTML = svg
          bindFunctions?.(container)
        }
        catch (renderErr) {
          console.warn('Mermaid re-render error:', renderErr)
        }
      }
    }
  }
  catch (err) {
    console.error('Failed to initialize or render Mermaid diagrams:', err)
  }
  finally {
    isRenderingMermaid = false
    if (needsMermaidRerender) {
      needsMermaidRerender = false
      void renderMermaid()
    }
  }
}

watch(isDark, async () => {
  await nextTick()
  renderMermaid()
})

watch(
  () => route.path,
  async () => {
    await nextTick()
    renderMermaid()
  },
)

onMounted(() => {
  const navigate = () => {
    if (location.hash) {
      const el = document.querySelector(decodeURIComponent(location.hash))
      if (el) {
        const rect = el.getBoundingClientRect()
        const y = window.scrollY + rect.top - 40
        window.scrollTo({
          top: y,
          behavior: 'smooth',
        })
        return true
      }
    }
  }

  const handleAnchors = (
    event: MouseEvent & { target: HTMLElement },
  ) => {
    const link = event.target.closest('a')

    if (
      !event.defaultPrevented
      && link
      && event.button === 0
      && link.target !== '_blank'
      && link.rel !== 'external'
      && !link.download
      && !event.metaKey
      && !event.ctrlKey
      && !event.shiftKey
      && !event.altKey
    ) {
      const url = new URL(link.href)
      if (url.origin !== window.location.origin)
        return

      event.preventDefault()
      const { pathname, hash } = url
      if (hash && (!pathname || pathname === location.pathname)) {
        window.history.replaceState({}, '', hash)
        navigate()
      }
      else {
        router.push({ path: pathname, hash })
      }
    }
  }

  useEventListener(window, 'hashchange', navigate)
  useEventListener(content.value!, 'click', handleAnchors, { passive: false })

  setTimeout(() => {
    if (!navigate())
      setTimeout(navigate, 1000)
  }, 1)

  nextTick(() => {
    renderMermaid()
  })
})

const returnTarget = computed(() => {
  const clean = route.path.replace(/\/$/, '')
  if (clean.startsWith('/posts/'))
    return { to: '/posts', label: 'return', labelVi: 'quay lại' }
  if (clean.startsWith('/cv/'))
    return { to: '/cv', label: 'return', labelVi: 'quay lại' }
  return { to: '/', label: 'return', labelVi: 'quay lại' }
})

const showPageHeader = computed(() =>
  route.path !== '/' && Boolean(frontmatter.display ?? frontmatter.title),
)

const headerWidthClass = computed(() => {
  if (frontmatter.wrapperClass)
    return frontmatter.wrapperClass
  if (route.path.startsWith('/lab') || route.path.startsWith('/demos'))
    return 'max-w-[720px]'
  if (route.path.startsWith('/cv') || route.path.startsWith('/clients'))
    return 'max-w-[56rem]'
  if (route.path.startsWith('/posts/') && route.path !== '/posts/')
    return 'max-w-[700px]'
  return 'max-w-[620px]'
})
const isBlogPost = computed(() => {
  const clean = route.path.replace(/\/$/, '')
  if (!clean.startsWith('/posts/'))
    return false
  const types = String(frontmatter.type || 'blog').split('+').map(t => t.trim().toLowerCase())
  return types.includes('blog') && Boolean(frontmatter.duration)
})
</script>

<template>
  <div v-if="route.path !== '/'" :class="['mx-auto print:hidden', headerWidthClass]">
    <ReturnLink :to="returnTarget.to" :label="returnTarget.label" :label-vi="returnTarget.labelVi" />
  </div>
  <div
    v-if="showPageHeader"
    class="mx-auto mb-8"
    :lang="siteLang === 'vi' && (frontmatter.displayVi || frontmatter.titleVi) ? 'vi' : frontmatter.lang"
    :class="[headerWidthClass, route.path.startsWith('/cv') ? 'print:hidden' : '']"
  >
    <h1
      :class="route.path.startsWith('/posts/') && route.path !== '/posts/'
        ? 'text-2xl sm:text-3xl font-semibold tracking-tight text-foreground m-0 mb-2'
        : 'text-[15px] font-semibold tracking-tight text-foreground m-0 mb-1'"
    >
      {{ siteLang === 'vi' ? (frontmatter.displayVi ?? frontmatter.display ?? frontmatter.titleVi ?? frontmatter.title) : (frontmatter.display ?? frontmatter.title) }}
    </h1>
    <p
      v-if="frontmatter.date || frontmatter.updated"
      class="text-[13px] text-muted-foreground m-0"
    >
      <span v-if="frontmatter.updated">{{ siteLang === 'vi' ? 'Cập nhật:' : 'Last updated:' }} {{ siteLang === 'vi' && frontmatter.updatedVi ? frontmatter.updatedVi : (typeof frontmatter.updated === 'string' ? frontmatter.updated : formatDate(frontmatter.date, false)) }}</span>
      <span v-else>{{ formatDate(frontmatter.date, false) }}</span>
      <span v-if="frontmatter.duration"> · {{ frontmatter.duration }}</span>
    </p>
    <p v-if="frontmatter.place" class="text-[13px] text-muted-foreground mt-1 mb-0">
      <span>at </span>
      <a v-if="frontmatter.placeLink" :href="frontmatter.placeLink" target="_blank" class="underline decoration-border underline-offset-4 hover:text-foreground">
        {{ frontmatter.place }}
      </a>
      <span v-else class="font-medium text-foreground">
        {{ frontmatter.place }}
      </span>
    </p>
    <p
      v-if="frontmatter.subtitle"
      class="text-[14px] text-muted-foreground m-0"
    >
      {{ siteLang === 'vi' ? (frontmatter.subtitleVi ?? frontmatter.subtitle) : frontmatter.subtitle }}
    </p>
    <p
      v-if="frontmatter.draft"
      class="mt-3 text-sm bg-orange-4:10 text-orange-4 border-l-2 border-orange-4 px-3 py-2"
    >
      This is a draft post, the content may be incomplete. Please check back later.
    </p>
  </div>
  <article
    ref="content"
    :lang="siteLang === 'vi' && (frontmatter.displayVi || frontmatter.titleVi) ? 'vi' : frontmatter.lang"
    :class="[frontmatter.tocAlwaysOn ? 'toc-always-on' : '', frontmatter.class]"
  >
    <slot />
  </article>
  <div v-if="frontmatter.duration" :class="['mx-auto mt-10 mb-4 flex flex-wrap items-center justify-between gap-3 text-[13px] text-muted-foreground print:hidden', headerWidthClass]">
    <div>
      <span>{{ siteLang === 'vi' ? 'Thảo luận trên ' : 'Discuss on ' }}</span>
      <a :href="facebookUrl" target="_blank" rel="noopener" class="hover:text-foreground underline decoration-border underline-offset-4">facebook</a>
      <span class="opacity-40"> / </span>
      <a :href="tweetUrl" target="_blank" rel="noopener" class="hover:text-foreground underline decoration-border underline-offset-4">x</a>
    </div>
    <PushNotifyButton v-if="isBlogPost" compact />
  </div>
</template>
