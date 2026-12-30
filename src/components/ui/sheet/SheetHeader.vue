<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from 'cn'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <div
    data-slot="sheet-header"
    :class="cn('flex flex-col gap-1 border-b px-5 py-4 pr-12 shrink-0 text-left', props.class)"
  >
    <slot />
  </div>
</template>
