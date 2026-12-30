<script setup lang="ts">
import type { XYPosition } from '@xyflow/vue'
import type { Component } from 'vue'
import type { FlowDiagramSpec, FlowNodeItem } from '~/types/flow-diagram'
import { ArrowDownLeft, ArrowUpRight, Check, ChevronLeft, ChevronRight, Copy, ExternalLink, Lock, Maximize2 } from '@lucide/vue'
import { Badge } from '~/components/ui/badge'
import { Button } from '~/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '~/components/ui/dialog'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '~/components/ui/sheet'
import { isDark } from '~/logics'
import { flowIconMap, getToneStyle } from '~/utils/flow-icons'

const props = withDefaults(defineProps<{
  spec: FlowDiagramSpec
  heightClass?: string
  allowExportLayout?: boolean
  compact?: boolean
}>(), {
  heightClass: 'h-[450px]',
  allowExportLayout: false,
  compact: false,
})

// Lazy-load @xyflow/vue strictly on client inside onMounted (SSR/SSG rule in AGENTS.md)
const canvasComp = shallowRef<Component | null>(null)
const loadError = ref<string | null>(null)

const isDesktop = useMediaQuery('(min-width: 640px)')

const isFullscreenOpen = ref(false)
const fullscreenFitTrigger = ref(0)

const selectedNodeId = ref<string | null>(null)
const isDetailOpen = ref(false)
const focusNodeId = ref<string | null>(null)
const focusTrigger = ref(0)

const currentStepIndex = ref(props.spec.initialStepIndex ?? 0)
const activeLensId = ref<string>('all')
const copiedSnippet = ref(false)

// Drag & layout state shared between Inline and Fullscreen canvases
const storageKey = computed(() => `tuquet:flow-pos:${props.spec.id}`)
const nodePositions = ref<Record<string, XYPosition>>({})
const inlineDragEnabled = ref(true)
const fullscreenDragEnabled = ref(true)
const snapToGrid = ref(true)

const effectiveInlineDraggable = computed(() => isDesktop.value && inlineDragEnabled.value)

const nodeLookup = computed(() => new Map(props.spec.nodes.map(n => [n.id, n])))
const selectedNode = computed(() => selectedNodeId.value ? (nodeLookup.value.get(selectedNodeId.value) || null) : null)
const selectedTone = computed(() => selectedNode.value ? getToneStyle(selectedNode.value.tone, isDark.value) : null)

const movedNodeIds = computed(() => {
  const moved: string[] = []
  for (const n of props.spec.nodes) {
    const pos = nodePositions.value[n.id]
    if (pos && (Math.abs(pos.x - n.x) > 1 || Math.abs(pos.y - n.y) > 1))
      moved.push(n.id)
  }
  return moved
})
const isLayoutDirty = computed(() => movedNodeIds.value.length > 0)

let saveTimer: ReturnType<typeof setTimeout> | null = null
function persistPositions() {
  if (typeof window === 'undefined')
    return
  if (saveTimer)
    clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    try {
      if (isLayoutDirty.value)
        window.localStorage.setItem(storageKey.value, JSON.stringify(nodePositions.value))
      else
        window.localStorage.removeItem(storageKey.value)
    }
    catch {
      // ignore private-mode quota errors
    }
  }, 180)
}

function loadSavedPositions() {
  if (typeof window === 'undefined')
    return
  try {
    const raw = window.localStorage.getItem(storageKey.value)
    if (!raw)
      return
    const parsed = JSON.parse(raw) as Record<string, XYPosition>
    const valid: Record<string, XYPosition> = {}
    for (const n of props.spec.nodes) {
      const p = parsed[n.id]
      if (p && typeof p.x === 'number' && typeof p.y === 'number' && Number.isFinite(p.x) && Number.isFinite(p.y))
        valid[n.id] = { x: Math.round(p.x), y: Math.round(p.y) }
    }
    nodePositions.value = valid
  }
  catch {
    // ignore malformed local storage
  }
}

function handleUpdatePosition(id: string, pos: XYPosition) {
  nodePositions.value = {
    ...nodePositions.value,
    [id]: { x: Math.round(pos.x), y: Math.round(pos.y) },
  }
  persistPositions()
}

function handleResetLayout() {
  nodePositions.value = {}
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(storageKey.value)
    }
    catch {
      // ignore
    }
  }
  nextTick(() => {
    fullscreenFitTrigger.value += 1
  })
}

async function handleCopyLayout() {
  const out: Record<string, XYPosition> = {}
  for (const n of props.spec.nodes) {
    const p = nodePositions.value[n.id] || { x: n.x, y: n.y }
    out[n.id] = { x: Math.round(p.x), y: Math.round(p.y) }
  }
  try {
    await navigator.clipboard.writeText(JSON.stringify(out, null, 2))
  }
  catch {
    // ignore
  }
}

// Steps + Flow Lens filtering
const steps = computed(() => props.spec.steps || [])
const lenses = computed(() => props.spec.lenses || [])
const activeStep = computed(() => steps.value[currentStepIndex.value] || null)

const activeNodeIds = computed<string[] | null>(() => {
  if (activeStep.value)
    return activeStep.value.activeNodes
  if (activeLensId.value === 'all' || !lenses.value.length)
    return null
  return props.spec.nodes
    .filter(n => n.tags?.includes(activeLensId.value))
    .map(n => n.id)
})

const activeEdgeIds = computed<string[] | null>(() => {
  if (activeStep.value)
    return activeStep.value.activeEdges
  if (activeLensId.value === 'all' || !lenses.value.length)
    return null
  return props.spec.edges
    .filter(e => e.tags?.includes(activeLensId.value))
    .map(e => e.id)
})

// Upstream / Downstream connections inside Right Sheet
const upstreamNodes = computed<FlowNodeItem[]>(() => {
  if (!selectedNode.value)
    return []
  const seen = new Set<string>()
  const list: FlowNodeItem[] = []
  for (const e of props.spec.edges) {
    if (e.target === selectedNode.value.id && !seen.has(e.source)) {
      const src = nodeLookup.value.get(e.source)
      if (src) {
        seen.add(src.id)
        list.push(src)
      }
    }
  }
  return list
})

const downstreamNodes = computed<FlowNodeItem[]>(() => {
  if (!selectedNode.value)
    return []
  const seen = new Set<string>()
  const list: FlowNodeItem[] = []
  for (const e of props.spec.edges) {
    if (e.source === selectedNode.value.id && !seen.has(e.target)) {
      const tgt = nodeLookup.value.get(e.target)
      if (tgt) {
        seen.add(tgt.id)
        list.push(tgt)
      }
    }
  }
  return list
})

function handleSelectNode(node: FlowNodeItem) {
  selectedNodeId.value = node.id
  copiedSnippet.value = false
  isDetailOpen.value = true
}

function jumpToNode(node: FlowNodeItem) {
  selectedNodeId.value = node.id
  copiedSnippet.value = false
  focusNodeId.value = node.id
  focusTrigger.value += 1
}

function handleClearSelection() {
  if (isDetailOpen.value && isDesktop.value) {
    isDetailOpen.value = false
    selectedNodeId.value = null
  }
}

function onSheetInteractOutside(evt: Event) {
  // On desktop non-modal mode, let clicks on other canvas nodes seamlessly switch content
  if (!isDesktop.value)
    return
  const target = evt.target as HTMLElement | null
  if (target?.closest('.vue-flow__node') || target?.closest('.fd-card')) {
    evt.preventDefault()
    return
  }
  if (target?.closest('.vue-flow__pane')) {
    // @pane-click closes cleanly
    evt.preventDefault()
  }
}

function openFullscreen() {
  isFullscreenOpen.value = true
  nextTick(() => {
    fullscreenFitTrigger.value += 1
  })
}

async function copySnippet() {
  if (!selectedNode.value?.snippet)
    return
  try {
    await navigator.clipboard.writeText(selectedNode.value.snippet)
    copiedSnippet.value = true
    setTimeout(() => {
      copiedSnippet.value = false
    }, 1500)
  }
  catch {
    // ignore clipboard errors
  }
}

watch(isDetailOpen, (open) => {
  if (!open)
    selectedNodeId.value = null
})

onMounted(async () => {
  loadSavedPositions()
  try {
    const mod = await import('./FlowDiagramCanvas.vue')
    canvasComp.value = mod.default
  }
  catch (err) {
    loadError.value = err instanceof Error ? err.message : 'Không tải được trình vẽ sơ đồ.'
  }
})
</script>

<template>
  <div class="not-prose rounded-xl border bg-card text-card-foreground shadow-sm overflow-hidden">
    <!-- Header Bar -->
    <div
      class="flex flex-wrap items-start justify-between gap-3 border-b"
      :class="compact ? 'px-3.5 py-2' : 'px-4 py-3'"
    >
      <div class="min-w-0 space-y-0.5">
        <div class="flex flex-wrap items-center gap-2">
          <h3
            class="font-semibold tracking-tight text-foreground m-0"
            :class="compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'"
          >
            {{ spec.title }}
          </h3>
          <Badge v-if="isLayoutDirty" variant="secondary" class="font-mono text-[10px]">
            Đã chỉnh vị trí
          </Badge>
        </div>
        <p v-if="spec.subtitle && !compact" class="text-xs text-muted-foreground leading-relaxed m-0">
          {{ spec.subtitle }}
        </p>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <Badge v-if="!compact" variant="outline" class="hidden sm:inline-flex font-normal text-muted-foreground">
          Click node mở Sheet · Kéo block để xếp
        </Badge>
        <Button variant="outline" size="xs" class="cursor-pointer" @click="openFullscreen">
          <Maximize2 class="size-3.5" />
          Phóng to
        </Button>
      </div>
    </div>

    <!-- Flow Lens Filter Pills (when diagram defines lenses and no step tour overrides them) -->
    <div v-if="lenses.length && !steps.length" class="px-4 py-2.5 border-b bg-muted/20 flex items-center gap-1.5 overflow-x-auto">
      <span class="text-[11px] font-medium text-muted-foreground shrink-0 mr-1">Lọc luồng:</span>
      <button
        v-for="lens in lenses"
        :key="lens.id"
        type="button"
        class="shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer"
        :class="activeLensId === lens.id
          ? 'bg-primary text-primary-foreground border-primary'
          : 'bg-background text-muted-foreground border-border hover:text-foreground hover:bg-accent'"
        @click="activeLensId = lens.id"
      >
        {{ lens.label }}
      </button>
    </div>

    <!-- Optional Step Tour Controls -->
    <div v-if="steps.length" class="px-4 py-3 border-b bg-muted/25 space-y-2.5">
      <div class="flex items-center justify-between gap-2">
        <span class="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Chạy từng bước
        </span>
        <div class="flex items-center gap-1.5">
          <Button
            variant="outline"
            size="xs"
            class="cursor-pointer"
            :disabled="currentStepIndex === 0"
            @click="currentStepIndex -= 1"
          >
            <ChevronLeft class="size-3.5" />
            Trước
          </Button>
          <Button
            variant="default"
            size="xs"
            class="cursor-pointer"
            :disabled="currentStepIndex === steps.length - 1"
            @click="currentStepIndex += 1"
          >
            Tiếp
            <ChevronRight class="size-3.5" />
          </Button>
        </div>
      </div>

      <div class="flex overflow-x-auto gap-1.5 pb-0.5">
        <button
          v-for="(step, idx) in steps"
          :key="step.id"
          type="button"
          class="shrink-0 rounded-lg border px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer"
          :class="idx === currentStepIndex
            ? 'bg-primary text-primary-foreground border-primary font-medium'
            : 'bg-background text-foreground border-border hover:bg-accent'"
          @click="currentStepIndex = idx"
        >
          <div>{{ step.label }}</div>
          <div class="font-mono opacity-80 text-[11px]">{{ step.cost }}</div>
        </button>
      </div>
    </div>

    <!-- Inline Canvas Area -->
    <div class="relative w-full bg-background/70" :class="heightClass">
      <component
        :is="canvasComp"
        v-if="canvasComp"
        :spec="spec"
        :node-positions="nodePositions"
        :moved-node-ids="movedNodeIds"
        :active-node-ids="activeNodeIds"
        :active-edge-ids="activeEdgeIds"
        :selected-node-id="isDetailOpen ? selectedNodeId : null"
        :focus-node-id="focusNodeId"
        :focus-trigger="focusTrigger"
        :draggable="effectiveInlineDraggable"
        :snap-to-grid="snapToGrid"
        :is-layout-dirty="isLayoutDirty"
        :allow-export-layout="allowExportLayout"
        @select-node="handleSelectNode"
        @clear-selection="handleClearSelection"
        @update-position="handleUpdatePosition"
        @toggle-draggable="inlineDragEnabled = !inlineDragEnabled"
        @toggle-snap="snapToGrid = !snapToGrid"
        @reset-layout="handleResetLayout"
        @copy-layout="handleCopyLayout"
      />
      <div v-else-if="loadError" class="w-full h-full flex items-center justify-center p-6 text-xs text-destructive">
        {{ loadError }}
      </div>
      <div v-else class="w-full h-full flex items-center justify-center p-6 text-xs text-muted-foreground">
        Đang khởi tạo sơ đồ tương tác…
      </div>
    </div>

    <!-- Optional Active Step Readout -->
    <div v-if="activeStep" class="px-4 py-3 border-t bg-muted/20 grid grid-cols-1 md:grid-cols-12 gap-3 text-xs">
      <div class="md:col-span-6 space-y-1">
        <div class="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" class="font-mono">{{ activeStep.badge }}</Badge>
          <span v-if="activeStep.latencyNote" class="font-mono text-muted-foreground">{{ activeStep.latencyNote }}</span>
        </div>
        <div class="text-sm font-semibold text-foreground">{{ activeStep.title }}</div>
        <p class="text-muted-foreground leading-relaxed">{{ activeStep.desc }}</p>
      </div>
      <pre class="md:col-span-6 m-0 rounded-lg border bg-background p-3 font-mono text-[11px] leading-relaxed overflow-x-auto whitespace-pre-wrap text-foreground">{{ activeStep.output }}</pre>
    </div>

    <!-- Fullscreen Diagram Dialog -->
    <Dialog v-model:open="isFullscreenOpen">
      <DialogContent class="max-w-[96vw] w-[96vw] h-[90vh] max-h-[90vh] flex flex-col gap-3 p-4 sm:p-5">
        <DialogHeader class="shrink-0 pr-10">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <DialogTitle class="text-base sm:text-lg">{{ spec.title }}</DialogTitle>
                <Badge v-if="isLayoutDirty" variant="secondary" class="font-mono text-[10px]">
                  Đã chỉnh vị trí
                </Badge>
              </div>
              <DialogDescription class="text-xs">
                Kéo block để sắp xếp · Click node mở Right Sheet · <kbd class="px-1 py-0.5 rounded border font-mono text-[10px]">Alt+←↑↓→</kbd> dịch 16px · <kbd class="px-1 py-0.5 rounded border font-mono text-[10px]">Esc</kbd> đóng
              </DialogDescription>
            </div>
            <div v-if="lenses.length && !steps.length" class="flex flex-wrap items-center gap-1.5">
              <button
                v-for="lens in lenses"
                :key="lens.id"
                type="button"
                class="rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer"
                :class="activeLensId === lens.id
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background text-muted-foreground border-border hover:text-foreground hover:bg-accent'"
                @click="activeLensId = lens.id"
              >
                {{ lens.label }}
              </button>
            </div>
          </div>
        </DialogHeader>

        <div v-if="steps.length" class="shrink-0 flex overflow-x-auto gap-1.5 pb-1">
          <button
            v-for="(step, idx) in steps"
            :key="step.id"
            type="button"
            class="shrink-0 rounded-lg border px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer"
            :class="idx === currentStepIndex
              ? 'bg-primary text-primary-foreground border-primary font-medium'
              : 'bg-card text-foreground border-border hover:bg-accent'"
            @click="currentStepIndex = idx"
          >
            {{ step.label }} · <span class="font-mono opacity-80">{{ step.cost }}</span>
          </button>
        </div>

        <div class="flex-1 min-h-0 rounded-xl border bg-background/70 overflow-hidden">
          <component
            :is="canvasComp"
            v-if="canvasComp && isFullscreenOpen"
            :spec="spec"
            :node-positions="nodePositions"
            :moved-node-ids="movedNodeIds"
            :active-node-ids="activeNodeIds"
            :active-edge-ids="activeEdgeIds"
            :selected-node-id="isDetailOpen ? selectedNodeId : null"
            :focus-node-id="focusNodeId"
            :focus-trigger="focusTrigger"
            :fit-trigger="fullscreenFitTrigger"
            :draggable="fullscreenDragEnabled"
            :snap-to-grid="snapToGrid"
            :is-layout-dirty="isLayoutDirty"
            :allow-export-layout="allowExportLayout"
            @select-node="handleSelectNode"
            @clear-selection="handleClearSelection"
            @update-position="handleUpdatePosition"
            @toggle-draggable="fullscreenDragEnabled = !fullscreenDragEnabled"
            @toggle-snap="snapToGrid = !snapToGrid"
            @reset-layout="handleResetLayout"
            @copy-layout="handleCopyLayout"
          />
        </div>
      </DialogContent>
    </Dialog>

    <!-- Right Sheet Detail Drawer (non-modal on desktop, modal drawer on mobile) -->
    <Sheet v-model:open="isDetailOpen" :modal="!isDesktop">
      <SheetContent
        side="right"
        :show-overlay="!isDesktop"
        @interact-outside="onSheetInteractOutside"
      >
        <SheetHeader v-if="selectedNode">
          <div class="flex items-start gap-3">
            <span
              class="size-9 rounded-lg shrink-0 flex items-center justify-center mt-0.5"
              :style="{ backgroundColor: selectedTone?.softBg, color: selectedTone?.accent }"
            >
              <component
                :is="flowIconMap[selectedNode.icon as keyof typeof flowIconMap] || flowIconMap.gateway"
                class="size-4"
              />
            </span>
            <div class="min-w-0 flex-1 space-y-1">
              <div class="flex flex-wrap items-center gap-1.5">
                <Badge
                  v-if="selectedNode.badge"
                  variant="destructive"
                  class="font-mono text-[10px] px-1.5 py-0"
                >
                  {{ selectedNode.badge }}
                </Badge>
                <Badge v-if="selectedNode.meta" variant="secondary" class="font-mono text-[10px] px-1.5 py-0">
                  {{ selectedNode.meta }}
                </Badge>
                <Badge v-if="selectedNode.scope" variant="outline" class="font-mono text-[10px] px-1.5 py-0 inline-flex items-center gap-1">
                  <Lock v-if="selectedNode.locked" class="size-2.5" />
                  {{ selectedNode.scope }}
                </Badge>
              </div>
              <SheetTitle>{{ selectedNode.label }}</SheetTitle>
              <SheetDescription v-if="selectedNode.subtitle">
                {{ selectedNode.subtitle }}
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <div v-if="selectedNode" class="flex-1 overflow-y-auto overflow-x-hidden px-5 py-4 space-y-5 text-sm min-w-0">
          <!-- Role -->
          <div class="space-y-1.5">
            <div class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Vai trò trong kiến trúc
            </div>
            <p class="leading-relaxed text-foreground text-xs sm:text-sm">
              {{ selectedNode.role }}
            </p>
          </div>

          <!-- Risk Mitigation -->
          <div v-if="selectedNode.riskMitigation" class="rounded-lg border border-destructive/35 bg-destructive/5 p-3.5 space-y-1 min-w-0">
            <div class="text-xs font-semibold text-destructive">
              Rủi ro được chặn &amp; Cách phòng vệ
            </div>
            <p class="text-xs leading-relaxed text-foreground">
              {{ selectedNode.riskMitigation }}
            </p>
          </div>

          <!-- Schema / Props -->
          <div v-if="selectedNode.props && Object.keys(selectedNode.props).length" class="space-y-1.5 min-w-0">
            <div class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Thuộc tính / Schema mẫu
            </div>
            <div class="rounded-lg border bg-muted/30 p-3 space-y-1.5 min-w-0">
              <div
                v-for="(val, key) in selectedNode.props"
                :key="key"
                class="flex items-start justify-between gap-3 text-xs min-w-0"
              >
                <span class="font-mono text-muted-foreground shrink-0">{{ key }}:</span>
                <span class="font-mono text-right text-foreground break-words min-w-0">{{ String(val) }}</span>
              </div>
            </div>
          </div>

          <!-- Code Snippet -->
          <div v-if="selectedNode.snippet" class="space-y-1.5 min-w-0">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground truncate">
                Snippet tham khảo ({{ selectedNode.snippetLang || 'code' }})
              </span>
              <Button variant="outline" size="xs" class="cursor-pointer shrink-0" @click="copySnippet">
                <Check v-if="copiedSnippet" class="size-3.5" />
                <Copy v-else class="size-3.5" />
                {{ copiedSnippet ? 'Đã copy' : 'Copy' }}
              </Button>
            </div>
            <pre class="m-0 max-w-full rounded-lg border bg-muted/40 p-3 text-[11px] font-mono leading-relaxed whitespace-pre-wrap break-words text-foreground">{{ selectedNode.snippet }}</pre>
          </div>

          <!-- Upstream / Downstream 1-click navigation -->
          <div v-if="upstreamNodes.length || downstreamNodes.length" class="space-y-3 pt-2 border-t min-w-0">
            <div v-if="upstreamNodes.length" class="space-y-1.5">
              <div class="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <ArrowDownLeft class="size-3" />
                Upstream (Đầu vào)
              </div>
              <div class="flex flex-wrap gap-1.5">
                <button
                  v-for="up in upstreamNodes"
                  :key="up.id"
                  type="button"
                  class="inline-flex items-center gap-1.5 rounded-md border bg-background px-2.5 py-1 text-xs font-medium text-foreground hover:bg-accent transition-colors cursor-pointer"
                  @click="jumpToNode(up)"
                >
                  <component :is="flowIconMap[up.icon as keyof typeof flowIconMap] || flowIconMap.gateway" class="size-3 text-muted-foreground" />
                  {{ up.label }}
                </button>
              </div>
            </div>

            <div v-if="downstreamNodes.length" class="space-y-1.5">
              <div class="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <ArrowUpRight class="size-3" />
                Downstream (Đầu ra)
              </div>
              <div class="flex flex-wrap gap-1.5">
                <button
                  v-for="dn in downstreamNodes"
                  :key="dn.id"
                  type="button"
                  class="inline-flex items-center gap-1.5 rounded-md border bg-background px-2.5 py-1 text-xs font-medium text-foreground hover:bg-accent transition-colors cursor-pointer"
                  @click="jumpToNode(dn)"
                >
                  <component :is="flowIconMap[dn.icon as keyof typeof flowIconMap] || flowIconMap.gateway" class="size-3 text-muted-foreground" />
                  {{ dn.label }}
                </button>
              </div>
            </div>
          </div>

          <a
            v-if="selectedNode.link"
            :href="selectedNode.link"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-1.5 text-xs font-medium text-foreground underline underline-offset-4 hover:opacity-80"
          >
            Xem tài liệu liên quan
            <ExternalLink class="size-3.5" />
          </a>
        </div>
      </SheetContent>
    </Sheet>
  </div>
</template>
