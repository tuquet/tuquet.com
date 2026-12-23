<script setup lang="ts">
import { CornerUpLeft } from '@lucide/vue'
import { Button } from '~/components/ui/button'
import { siteLang } from '~/logics'

const props = withDefaults(defineProps<{
  to?: string
  label?: string
  labelVi?: string
}>(), {
  to: '/',
  label: 'return',
  labelVi: 'quay lại',
})

const router = useRouter()

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement))
    return false
  return ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable
}

onKeyStroke((e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || e.repeat)
    return
  if (isTypingTarget(e.target))
    return
  if (e.key.toUpperCase() === 'R') {
    e.preventDefault()
    router.push(props.to)
  }
})
</script>

<template>
  <Button
    variant="ghost"
    size="xs"
    as-child
    class="group -ml-1.5 mb-8 font-normal text-muted-foreground hover:text-foreground no-underline border-none! print:hidden select-none"
  >
    <RouterLink :to="to" aria-keyshortcuts="r">
      <CornerUpLeft
        data-icon="inline-start"
        aria-hidden="true"
        class="transition-transform duration-150 group-hover:-translate-x-0.5"
      />
      <span>{{ siteLang === 'vi' ? labelVi : label }}</span>
      <kbd
        aria-hidden="true"
        class="keycap ml-1 size-[1.15rem]! text-[10px]! rounded-[4px]! group-hover:border-zinc-400/70 dark:group-hover:border-zinc-600"
      >
        R
      </kbd>
    </RouterLink>
  </Button>
</template>
