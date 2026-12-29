<script setup lang="ts">
import { useVueFlow } from '@xyflow/vue'

const props = withDefaults(defineProps<{
  fitTrigger?: number
}>(), {
  fitTrigger: 0,
})

const { fitView, zoomIn, zoomOut } = useVueFlow()

function runFit(duration = 200) {
  requestAnimationFrame(() => {
    fitView({ padding: 0.12, duration })
  })
}

watch(() => props.fitTrigger, async () => {
  await nextTick()
  runFit(220)
  setTimeout(() => runFit(180), 180)
})

onMounted(async () => {
  await nextTick()
  setTimeout(() => runFit(0), 60)
})
</script>

<template>
  <div class="absolute bottom-3 left-3 z-10 flex items-center gap-1 rounded-md border bg-card/95 p-0.5 shadow-xs backdrop-blur-sm">
    <button
      type="button"
      class="px-2 py-1 text-xs font-mono rounded hover:bg-accent text-foreground cursor-pointer"
      aria-label="Thu nhỏ"
      @click="zoomOut({ duration: 150 })"
    >
      −
    </button>
    <button
      type="button"
      class="px-2 py-1 text-xs font-mono rounded hover:bg-accent text-foreground cursor-pointer"
      aria-label="Phóng to"
      @click="zoomIn({ duration: 150 })"
    >
      +
    </button>
    <button
      type="button"
      class="px-2 py-1 text-xs rounded hover:bg-accent text-muted-foreground hover:text-foreground cursor-pointer"
      @click="runFit(200)"
    >
      Vừa khung
    </button>
  </div>
</template>
