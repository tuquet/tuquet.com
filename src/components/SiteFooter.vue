<script setup lang="ts">
import { siteLang, toggleSiteLang } from '~/logics'

const route = useRoute()
const timeText = ref('--:--:--')
let timer: ReturnType<typeof setInterval> | undefined

function updateClock() {
  try {
    timeText.value = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Ho_Chi_Minh',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date())
  }
  catch {
    timeText.value = new Date().toTimeString().slice(0, 8)
  }
}

const widthClass = computed(() => {
  if (route.path.startsWith('/lab') || route.path.startsWith('/demos'))
    return 'max-w-[720px]'
  if (route.path.startsWith('/cv') || route.path.startsWith('/clients'))
    return 'max-w-[56rem]'
  if (route.path.startsWith('/posts/') && route.path !== '/posts/')
    return 'max-w-[700px]'
  return 'max-w-[620px]'
})

onMounted(() => {
  updateClock()
  timer = setInterval(updateClock, 1000)
})

onUnmounted(() => {
  if (timer)
    clearInterval(timer)
})
</script>

<template>
  <footer class="w-full px-6 pb-8 pt-6 print:hidden">
    <div :class="['mx-auto flex items-center justify-between gap-4 pt-4', widthClass]">
      <div class="inline-flex items-center gap-2 text-[12px] text-muted-foreground select-none">
        <span class="size-1.5 rounded-full bg-zinc-400/80 dark:bg-zinc-500/80" aria-hidden="true" />
        <span class="font-mono tabular-nums">{{ timeText }}</span>
        <span>hanoi</span>
      </div>

      <div class="inline-flex items-center gap-3 text-muted-foreground">
        <a
          href="https://github.com/tuquet"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
          class="inline-flex items-center hover:text-foreground transition-colors"
        >
          <span class="i-uil-github-alt text-[17px]" />
        </a>
        <a
          href="https://www.linkedin.com/in/tuquet"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
          class="inline-flex items-center hover:text-foreground transition-colors"
        >
          <span class="i-ri-linkedin-fill text-[16px]" />
        </a>
        <a
          href="mailto:tunyk.93@gmail.com"
          aria-label="Email"
          title="tunyk.93@gmail.com"
          class="inline-flex items-center hover:text-foreground transition-colors"
        >
          <span class="i-ri-mail-line text-[16px]" />
        </a>
        <button
          type="button"
          class="font-mono text-[11px] uppercase px-1 py-0.5 rounded hover:text-foreground transition-colors cursor-pointer bg-transparent border-0 text-inherit"
          :title="siteLang === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'"
          :aria-label="siteLang === 'vi' ? 'Switch language to English' : 'Chuyển ngôn ngữ sang Tiếng Việt'"
          @click="toggleSiteLang"
        >
          {{ siteLang === 'vi' ? 'VI' : 'EN' }}
        </button>
        <ToggleTheme />
      </div>
    </div>
  </footer>
</template>
