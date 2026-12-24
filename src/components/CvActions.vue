<script setup lang="ts">
import { BookOpen, Check, ChevronDown, Download, Link2, Printer } from '@lucide/vue'
import { Button } from '~/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '~/components/ui/dropdown-menu'
import { siteLang } from '~/logics'

type PdfLang = 'en' | 'vi'

const CV_PDFS: Record<PdfLang, { filename: string, label: string, path: string }> = {
  vi: {
    filename: 'Nguyen_Dinh_Tu_CV_VI.pdf',
    label: 'PDF (VI)',
    path: '/cv/Nguyen_Dinh_Tu_CV_VI.pdf',
  },
  en: {
    filename: 'Nguyen_Dinh_Tu_CV_EN.pdf',
    label: 'PDF (EN)',
    path: '/cv/Nguyen_Dinh_Tu_CV_EN.pdf',
  },
}

const activePdf = computed(() => CV_PDFS[siteLang.value === 'vi' ? 'vi' : 'en'])
const copied = ref<null | 'page' | PdfLang>(null)
let copiedTimer: ReturnType<typeof setTimeout> | undefined

onBeforeUnmount(() => {
  if (copiedTimer)
    clearTimeout(copiedTimer)
})

function markCopied(target: 'page' | PdfLang) {
  copied.value = target
  if (copiedTimer)
    clearTimeout(copiedTimer)
  copiedTimer = setTimeout(() => {
    copied.value = null
  }, 2000)
}

async function copyText(text: string, target: 'page' | PdfLang) {
  if (typeof window === 'undefined' || !navigator?.clipboard)
    return

  try {
    await navigator.clipboard.writeText(text)
    markCopied(target)
  }
  catch {
    // Clipboard access may be denied in restricted contexts
  }
}

function getAbsolutePdfUrl(lang: PdfLang) {
  const origin = typeof window === 'undefined' ? 'https://tuquet.com' : window.location.origin
  return `${origin}${CV_PDFS[lang].path}`
}

function copyPdfUrl(lang: PdfLang) {
  return copyText(getAbsolutePdfUrl(lang), lang)
}

function copyCvUrl() {
  if (typeof window === 'undefined')
    return
  return copyText(window.location.href, 'page')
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

const isPdfLinkCopied = computed(() => copied.value === 'vi' || copied.value === 'en')
const pdfPrimaryLabel = computed(() => {
  if (isPdfLinkCopied.value) {
    const langTag = copied.value?.toUpperCase()
    return siteLang.value === 'vi' ? `Đã chép link (${langTag})` : `Copied ${langTag} link`
  }
  return activePdf.value.label
})
</script>

<template>
  <div class="flex flex-wrap items-center gap-2 my-4 print:hidden">
    <div class="inline-flex items-center">
      <Button
        size="sm"
        class="rounded-r-none"
        as-child
      >
        <a :href="activePdf.path" :download="activePdf.filename">
          <Check v-if="isPdfLinkCopied" data-icon="inline-start" />
          <Download v-else data-icon="inline-start" />
          <span>{{ pdfPrimaryLabel }}</span>
        </a>
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger as-child>
          <Button
            size="sm"
            type="button"
            class="rounded-l-none border-l border-primary-foreground/20 px-2"
            :aria-label="siteLang === 'vi' ? 'Tùy chọn tải và sao chép link PDF' : 'More PDF download and link options'"
          >
            <ChevronDown class="size-3.5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" class="w-56">
          <DropdownMenuGroup>
            <DropdownMenuLabel class="text-xs font-medium text-muted-foreground">
              {{ siteLang === 'vi' ? 'Tải xuống PDF' : 'Download PDF' }}
            </DropdownMenuLabel>
            <DropdownMenuItem as-child class="cursor-pointer">
              <a
                :href="CV_PDFS.vi.path"
                :download="CV_PDFS.vi.filename"
                class="no-underline border-none!"
              >
                <Download />
                <span>{{ siteLang === 'vi' ? 'Tải PDF (Tiếng Việt)' : 'Download PDF (VI)' }}</span>
              </a>
            </DropdownMenuItem>
            <DropdownMenuItem as-child class="cursor-pointer">
              <a
                :href="CV_PDFS.en.path"
                :download="CV_PDFS.en.filename"
                class="no-underline border-none!"
              >
                <Download />
                <span>{{ siteLang === 'vi' ? 'Tải PDF (English)' : 'Download PDF (EN)' }}</span>
              </a>
            </DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          <DropdownMenuGroup>
            <DropdownMenuLabel class="text-xs font-medium text-muted-foreground">
              {{ siteLang === 'vi' ? 'Sao chép link tải' : 'Copy download link' }}
            </DropdownMenuLabel>
            <DropdownMenuItem class="cursor-pointer" @select="copyPdfUrl('vi')">
              <Check v-if="copied === 'vi'" class="text-primary" />
              <Link2 v-else />
              <span>{{ copied === 'vi' ? (siteLang === 'vi' ? 'Đã chép link (VI)' : 'Copied link (VI)') : (siteLang === 'vi' ? 'Chép link PDF (VI)' : 'Copy PDF link (VI)') }}</span>
            </DropdownMenuItem>
            <DropdownMenuItem class="cursor-pointer" @select="copyPdfUrl('en')">
              <Check v-if="copied === 'en'" class="text-primary" />
              <Link2 v-else />
              <span>{{ copied === 'en' ? (siteLang === 'vi' ? 'Đã chép link (EN)' : 'Copied link (EN)') : (siteLang === 'vi' ? 'Chép link PDF (EN)' : 'Copy PDF link (EN)') }}</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>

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
      <Check v-if="copied === 'page'" class="text-primary" data-icon="inline-start" />
      <Link2 v-else data-icon="inline-start" />
      <span>{{ copied === 'page' ? (siteLang === 'vi' ? 'Đã sao chép' : 'Copied Link') : (siteLang === 'vi' ? 'Sao chép link CV' : 'Copy CV Link') }}</span>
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
