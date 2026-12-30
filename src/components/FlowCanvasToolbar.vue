<script setup lang="ts">
import type { FlowLegendItem } from '~/types/flow-diagram'
import { Check, Copy, Grid3x3, Lock, Maximize, RotateCcw, Unlock, ZoomIn, ZoomOut } from '@lucide/vue'
import { useVueFlow, useVueFlowStore } from '@xyflow/vue'

const props = withDefaults(defineProps<{
  fitTrigger?: number
  focusNodeId?: string | null
  focusTrigger?: number
  draggable?: boolean
  snapToGrid?: boolean
  isLayoutDirty?: boolean
  allowExportLayout?: boolean
  legend?: FlowLegendItem[]
}>(), {
  fitTrigger: 0,
  focusNodeId: null,
  focusTrigger: 0,
  draggable: true,
  snapToGrid: true,
  isLayoutDirty: false,
  allowExportLayout: false,
})

const emit = defineEmits<{
  (e: 'toggleDraggable'): void
  (e: 'toggleSnap'): void
  (e: 'resetLayout'): void
  (e: 'copyLayout'): void
}>()

const { fitView, zoomIn, zoomOut, getInternalNode, setCenter } = useVueFlow()
const store = useVueFlowStore()
const zoomPct = computed(() => Math.round((store.transform?.[2] ?? 1) * 100))

const justCopied = ref(false)

function handleCopyLayout() {
  emit('copyLayout')
  justCopied.value = true
  setTimeout(() => {
    justCopied.value = false
  }, 1400)
}

const FIT_PADDING = { top: '28px', right: '32px', bottom: '68px', left: '32px' }

function runFit(duration = 220) {
  requestAnimationFrame(() => {
    fitView({ padding: FIT_PADDING, duration })
  })
}

watch(() => props.fitTrigger, async () => {
  await nextTick()
  runFit(200)
  setTimeout(() => runFit(180), 180)
})

watch(() => props.focusTrigger, async () => {
  if (!props.focusNodeId)
    return
  await nextTick()
  const node = getInternalNode(props.focusNodeId)
  if (!node)
    return
  const cx = node.internals.positionAbsolute.x + (node.measured.width || 184) / 2
  const cy = node.internals.positionAbsolute.y + (node.measured.height || 86) / 2
  const currentZoom = store.transform?.[2] ?? 1
  setCenter(cx, cy, { zoom: Math.max(currentZoom, 0.85), duration: 280 })
})

onMounted(async () => {
  await nextTick()
  // Double settle pass covers async chunk mount and CSS slide-enter transitions.
  setTimeout(() => runFit(0), 60)
  setTimeout(() => runFit(0), 360)
})
</script>

<template>
  <!-- Bottom-left unified toolbar -->
  <div class="absolute bottom-3 left-3 z-20 flex flex-wrap items-center gap-1 rounded-lg border bg-card/95 p-1 shadow-sm backdrop-blur-md">
    <button
      type="button"
      class="size-7 inline-flex items-center justify-center rounded-md hover:bg-accent text-foreground cursor-pointer"
      title="Thu nhỏ"
      aria-label="Thu nhỏ"
      @click="zoomOut({ duration: 150 })"
    >
      <ZoomOut class="size-3.5" />
    </button>
    <span class="min-w-[38px] text-center font-mono text-[11px] tabular-nums text-muted-foreground select-none">
      {{ zoomPct }}%
    </span>
    <button
      type="button"
      class="size-7 inline-flex items-center justify-center rounded-md hover:bg-accent text-foreground cursor-pointer"
      title="Phóng to"
      aria-label="Phóng to"
      @click="zoomIn({ duration: 150 })"
    >
      <ZoomIn class="size-3.5" />
    </button>
    <button
      type="button"
      class="h-7 px-2 inline-flex items-center gap-1 rounded-md hover:bg-accent text-[11px] font-medium text-muted-foreground hover:text-foreground cursor-pointer"
      title="Vừa khung"
      aria-label="Vừa khung"
      @click="runFit(200)"
    >
      <Maximize class="size-3" />
      <span class="hidden sm:inline">Vừa khung</span>
    </button>

    <span class="h-4 w-px bg-border mx-0.5" aria-hidden="true" />

    <button
      type="button"
      class="h-7 px-2 inline-flex items-center gap-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer"
      :class="draggable ? 'hover:bg-accent text-foreground' : 'bg-muted text-muted-foreground'"
      :title="draggable ? 'Đang mở khóa kéo thả block (bấm để khóa)' : 'Đang khóa kéo thả block (bấm để mở)'"
      :aria-pressed="draggable"
      @click="emit('toggleDraggable')"
    >
      <Unlock v-if="draggable" class="size-3" />
      <Lock v-else class="size-3" />
      <span class="hidden sm:inline">{{ draggable ? 'Kéo thả' : 'Đã khóa' }}</span>
    </button>

    <button
      type="button"
      class="size-7 inline-flex items-center justify-center rounded-md transition-colors cursor-pointer"
      :class="snapToGrid ? 'bg-accent text-foreground' : 'hover:bg-accent text-muted-foreground'"
      :title="snapToGrid ? 'Snap lưới 16px: BẬT' : 'Snap lưới 16px: TẮT'"
      :aria-pressed="snapToGrid"
      aria-label="Bật/tắt snap lưới"
      @click="emit('toggleSnap')"
    >
      <Grid3x3 class="size-3.5" />
    </button>

    <template v-if="isLayoutDirty">
      <button
        type="button"
        class="h-7 px-2 inline-flex items-center gap-1 rounded-md hover:bg-accent text-[11px] font-medium text-foreground cursor-pointer"
        title="Đặt lại toàn bộ node về vị trí chuẩn"
        @click="emit('resetLayout')"
      >
        <RotateCcw class="size-3" />
        <span class="hidden sm:inline">Đặt lại</span>
      </button>
    </template>

    <template v-if="allowExportLayout">
      <span class="h-4 w-px bg-border mx-0.5" aria-hidden="true" />
      <button
        type="button"
        class="h-7 px-2 inline-flex items-center gap-1 rounded-md hover:bg-accent text-[11px] font-medium text-muted-foreground hover:text-foreground cursor-pointer"
        title="Copy JSON tọa độ { [id]: { x, y } }"
        @click="handleCopyLayout"
      >
        <Check v-if="justCopied" class="size-3 text-emerald-500" />
        <Copy v-else class="size-3" />
        <span class="hidden md:inline">{{ justCopied ? 'Đã copy JSON' : 'Copy JSON' }}</span>
      </button>
    </template>
  </div>

  <!-- Top-right compact Legend pill (clears bottom toolbar at every width) -->
  <div
    v-if="legend && legend.length"
    class="hidden md:flex absolute top-3 right-3 z-20 items-center gap-3 rounded-lg border bg-card/90 px-3 py-1.5 text-[10.5px] text-muted-foreground shadow-xs backdrop-blur-md pointer-events-none select-none"
  >
    <span v-for="item in legend" :key="item.label" class="inline-flex items-center gap-1.5 whitespace-nowrap">
      <span
        v-if="item.style === 'solid'"
        class="w-4 h-[2px] rounded-full"
        style="background-color: var(--fd-info);"
      />
      <span
        v-else-if="item.style === 'dashed-warning'"
        class="w-4 border-t-[2px] border-dashed"
        style="border-color: var(--fd-warning);"
      />
      <span
        v-else-if="item.style === 'dashed-danger'"
        class="w-4 border-t-[2px] border-dashed"
        style="border-color: var(--fd-danger);"
      />
      <span
        v-else-if="item.style === 'pulse'"
        class="inline-flex items-center gap-0.5"
      >
        <span class="w-1.5 h-1.5 rounded-full" style="background-color: var(--fd-info);" />
        <span class="w-2.5 h-[1.5px]" style="background-color: var(--fd-info);" />
      </span>
      {{ item.label }}
    </span>
  </div>
</template>
