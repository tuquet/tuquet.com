<script setup lang="ts">
import { BookOpen, Check, Download, Link2, Printer } from '@lucide/vue'
import { Button } from '~/components/ui/button'
import { siteLang } from '~/logics'

const copied = ref(false)

function printCv() {
  if (typeof window === 'undefined')
    return

  const originalTitle = document.title
  document.title = 'Nguyen_Dinh_Tu_CV'

  const restoreTitle = () => {
    document.title = originalTitle
    window.removeEventListener('afterprint', restoreTitle)
    window.removeEventListener('focus', restoreTitle)
  }

  window.addEventListener('afterprint', restoreTitle, { once: true })
  window.addEventListener('focus', restoreTitle, { once: true })
  window.print()
}

async function copyCvUrl() {
  if (typeof window === 'undefined' || !navigator?.clipboard)
    return

  try {
    await navigator.clipboard.writeText(window.location.href)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  }
  catch {
    // Clipboard access may be denied in restricted contexts
  }
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-2 my-4 print:hidden">
    <Button
      size="sm"
      :variant="siteLang === 'vi' ? 'default' : 'outline'"
      as-child
    >
      <a href="/cv/Nguyen_Dinh_Tu_CV_VI.pdf" download="Nguyen_Dinh_Tu_CV_VI.pdf">
        <Download data-icon="inline-start" />
        <span>PDF (VI)</span>
      </a>
    </Button>
    <Button
      size="sm"
      :variant="siteLang === 'en' ? 'default' : 'outline'"
      as-child
    >
      <a href="/cv/Nguyen_Dinh_Tu_CV_EN.pdf" download="Nguyen_Dinh_Tu_CV_EN.pdf">
        <Download data-icon="inline-start" />
        <span>PDF (EN)</span>
      </a>
    </Button>
    <Button
      variant="outline"
      size="sm"
      type="button"
      @click="printCv"
    >
      <Printer data-icon="inline-start" />
      <span>{{ siteLang === 'vi' ? 'In' : 'Print' }}</span>
    </Button>
    <Button
      variant="outline"
      size="sm"
      type="button"
      @click="copyCvUrl"
    >
      <Check v-if="copied" class="text-primary" data-icon="inline-start" />
      <Link2 v-else data-icon="inline-start" />
      <span>{{ copied ? (siteLang === 'vi' ? 'Đã sao chép' : 'Copied Link') : (siteLang === 'vi' ? 'Sao chép link CV' : 'Copy CV Link') }}</span>
    </Button>
    <Button
      variant="outline"
      size="sm"
      as-child
    >
      <RouterLink to="/cv/term">
        <BookOpen data-icon="inline-start" />
        <span>{{ siteLang === 'vi' ? 'Thuật ngữ' : 'Terms' }}</span>
      </RouterLink>
    </Button>
  </div>
</template>
