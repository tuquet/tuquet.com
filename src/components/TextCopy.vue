<script setup lang="ts">
import { Check, Copy } from '@lucide/vue'
import { Button } from '~/components/ui/button'

const props = defineProps<{
  text?: string
  slice?: [number, number]
}>()

const { copy: _copy, copied } = useClipboard()
const el = ref<HTMLElement | null>(null)

function copy() {
  _copy(
    props.text ?? (el.value?.textContent || '').trim().slice(...(props.slice || [0])),
  )
}
</script>

<template>
  <div ref="el" class="inline-flex gap-1 items-center">
    <slot />
    <Button
      type="button"
      variant="ghost"
      size="icon-xs"
      title="Copy"
      aria-label="Copy"
      class="ml-1 opacity-40 hover:opacity-100"
      @click="copy()"
    >
      <Check v-if="copied" class="text-emerald-500" />
      <Copy v-else />
    </Button>
  </div>
</template>
