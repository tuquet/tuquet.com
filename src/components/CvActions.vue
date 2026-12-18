<script setup lang="ts">
import { BookOpen, Check, Download, Link2, Loader2, Printer } from '@lucide/vue'
import { Button } from '~/components/ui/button'
import { siteLang } from '~/logics'

const copied = ref(false)
const exporting = ref(false)

async function downloadPdf() {
  if (typeof window === 'undefined' || exporting.value)
    return

  exporting.value = true
  try {
    const { generateAndDownloadCvPdf } = await import('~/utils/exportCvPdf')
    if (siteLang.value === 'vi')
      generateAndDownloadCvPdf('Nguyen_Dinh_Tu_CV_EN.pdf', { forceLang: 'en' })
    else
      generateAndDownloadCvPdf('Nguyen_Dinh_Tu_CV.pdf')
  }
  finally {
    setTimeout(() => {
      exporting.value = false
    }, 300)
  }
}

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
      type="button"
      :disabled="exporting"
      @click="downloadPdf"
    >
      <Loader2 v-if="exporting" class="animate-spin" data-icon="inline-start" />
      <Download v-else data-icon="inline-start" />
      <span>
        {{
          exporting
            ? (siteLang === 'vi' ? 'Đang tạo PDF...' : 'Generating PDF...')
            : (siteLang === 'vi' ? 'Tải PDF (EN)' : 'Save / Export PDF')
        }}
      </span>
    </Button>
    <Button
      variant="outline"
      size="sm"
      type="button"
      @click="printCv"
    >
      <Printer data-icon="inline-start" />
      <span>{{ siteLang === 'vi' ? 'In / Lưu PDF' : 'Print' }}</span>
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
