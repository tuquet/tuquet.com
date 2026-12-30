<script setup lang="ts">
import type { Edge, Node, NodeDragEvent, XYPosition } from '@xyflow/vue'
import type { FlowDiagramSpec, FlowNodeItem } from '~/types/flow-diagram'
import { GripVertical, Lock } from '@lucide/vue'
import {
  Background,
  Handle,
  MarkerType,
  Position,
  VueFlow,
} from '@xyflow/vue'
import { isDark } from '~/logics'
import { flowIconMap, getToneStyle } from '~/utils/flow-icons'
import FlowCanvasToolbar from './FlowCanvasToolbar.vue'
import FlowStepEdge from './FlowStepEdge.vue'
import '@xyflow/vue/dist/style.css'

const props = withDefaults(defineProps<{
  spec: FlowDiagramSpec
  nodePositions: Record<string, XYPosition>
  movedNodeIds: string[]
  activeNodeIds?: string[] | null
  activeEdgeIds?: string[] | null
  selectedNodeId?: string | null
  focusNodeId?: string | null
  focusTrigger?: number
  fitTrigger?: number
  draggable?: boolean
  snapToGrid?: boolean
  isLayoutDirty?: boolean
  allowExportLayout?: boolean
}>(), {
  activeNodeIds: null,
  activeEdgeIds: null,
  selectedNodeId: null,
  focusNodeId: null,
  focusTrigger: 0,
  fitTrigger: 0,
  draggable: true,
  snapToGrid: true,
  isLayoutDirty: false,
  allowExportLayout: false,
})

const emit = defineEmits<{
  (e: 'selectNode', node: FlowNodeItem): void
  (e: 'clearSelection'): void
  (e: 'updatePosition', id: string, pos: XYPosition): void
  (e: 'toggleDraggable'): void
  (e: 'toggleSnap'): void
  (e: 'resetLayout'): void
  (e: 'copyLayout'): void
}>()

const flowId = `flow-${props.spec.id}-${Math.random().toString(36).slice(2, 7)}`
const edgeTypes = { labeledStep: markRaw(FlowStepEdge) }

const hoveredNodeId = ref<string | null>(null)
const draggingNodeId = ref<string | null>(null)
const activeHoverZoneId = ref<string | null>(null)
const localFitTrigger = ref(0)
let didInitFit = false
let suppressClickUntil = 0

function onNodesInitialized() {
  if (!didInitFit) {
    didInitFit = true
    localFitTrigger.value += 1
  }
}

const nodeLookup = computed(() => new Map(props.spec.nodes.map(n => [n.id, n])))
const movedSet = computed(() => new Set(props.movedNodeIds))

// Compute 1-hop neighbors when hovering or dragging a node
const focusNeighbors = computed<{ nodes: Set<string>, edges: Set<string> } | null>(() => {
  const focusId = draggingNodeId.value || hoveredNodeId.value
  if (!focusId)
    return null
  const nodes = new Set<string>([focusId])
  const edges = new Set<string>()
  for (const e of props.spec.edges) {
    if (e.source === focusId || e.target === focusId) {
      edges.add(e.id)
      nodes.add(e.source)
      nodes.add(e.target)
    }
  }
  return { nodes, edges }
})

function resolveEdgeColor(tone: string | undefined, active: boolean) {
  if (!active)
    return isDark.value ? 'rgba(161, 161, 170, 0.35)' : 'rgba(113, 113, 122, 0.40)'
  if (tone === 'danger')
    return 'var(--fd-danger)'
  if (tone === 'warning')
    return 'var(--fd-warning)'
  return 'var(--fd-info)'
}

function getZoneForPoint(x: number, y: number) {
  for (const g of props.spec.groups || []) {
    if (x >= g.x && x <= g.x + g.width && y >= g.y && y <= g.y + g.height)
      return g.id
  }
  return null
}

function isNodeActive(id: string) {
  const activeSet = props.activeNodeIds ? new Set(props.activeNodeIds) : null
  const neighbors = focusNeighbors.value
  const stepActive = !activeSet || activeSet.has(id)
  const hoverActive = !neighbors || neighbors.nodes.has(id)
  return stepActive && hoverActive
}

function buildNodes(): Node[] {
  const groupNodes: Node[] = (props.spec.groups || []).map(g => ({
    id: `__group__${g.id}`,
    type: 'groupZone',
    position: { x: g.x, y: g.y },
    width: g.width,
    height: g.height,
    data: {
      label: g.label,
      width: g.width,
      height: g.height,
      tone: g.tone || 'default',
      highlighted: activeHoverZoneId.value === g.id,
    },
    draggable: false,
    selectable: false,
    focusable: false,
    connectable: false,
    zIndex: -1,
    style: {
      width: `${g.width}px`,
      height: `${g.height}px`,
      pointerEvents: 'none',
    },
  }))

  const cardNodes: Node[] = props.spec.nodes.map((n) => {
    const pos = props.nodePositions[n.id] || { x: n.x, y: n.y }
    const isSelected = props.selectedNodeId === n.id
    const isDragging = draggingNodeId.value === n.id
    const toneStyle = getToneStyle(n.tone, isDark.value)
    return {
      id: n.id,
      type: 'archCard',
      position: { x: pos.x, y: pos.y },
      data: {
        item: n,
        isSelected,
        isDragging,
        draggable: props.draggable,
        accent: toneStyle.accent,
        softBg: toneStyle.softBg,
        ring: toneStyle.ring,
      },
      draggable: props.draggable,
      connectable: false,
      selectable: true,
      focusable: true,
      zIndex: isDragging ? 50 : (isSelected ? 10 : 1),
      width: n.width || 184,
      height: n.height || 86,
    }
  })

  return [...groupNodes, ...cardNodes]
}

// Keep live positions during active drag to avoid any snap-back glitch
const localNodes = ref<Node[]>(buildNodes())

watch(
  [
    () => props.spec,
    () => props.nodePositions,
    () => props.selectedNodeId,
    () => props.draggable,
    activeHoverZoneId,
    isDark,
  ],
  () => {
    const activeDragId = draggingNodeId.value
    const livePosMap = new Map(localNodes.value.map(n => [n.id, n.position]))
    localNodes.value = buildNodes().map((n) => {
      if (activeDragId && n.id === activeDragId && livePosMap.has(n.id))
        return { ...n, position: livePosMap.get(n.id)! }
      return n
    })
  },
  { deep: true },
)

const flowEdges = computed<Edge[]>(() => {
  const activeSet = props.activeEdgeIds ? new Set(props.activeEdgeIds) : null
  const neighbors = focusNeighbors.value

  return props.spec.edges.map((e) => {
    const stepActive = !activeSet || activeSet.has(e.id)
    const hoverActive = !neighbors || neighbors.edges.has(e.id)
    const active = stepActive && hoverActive
    const color = resolveEdgeColor(e.tone, active)
    const usesDynamicRoute = movedSet.value.has(e.source) || movedSet.value.has(e.target)
    return {
      id: e.id,
      source: e.source,
      target: e.target,
      sourceHandle: e.sourceHandle || 'r',
      targetHandle: e.targetHandle || 'l',
      type: 'labeledStep',
      label: e.label,
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color,
        width: 13,
        height: 13,
      },
      data: {
        stroke: color,
        active,
        dashed: e.dashed,
        pulse: e.pulse,
        laneY: e.laneY,
        usesDynamicRoute,
      },
      zIndex: active ? 2 : 0,
    }
  })
})

function onNodeDragStart(evt: NodeDragEvent) {
  draggingNodeId.value = evt.node.id
  hoveredNodeId.value = null
}

function onNodeDrag(evt: NodeDragEvent) {
  const item = nodeLookup.value.get(evt.node.id)
  if (!item)
    return
  const cx = evt.node.position.x + (item.width || 184) / 2
  const cy = evt.node.position.y + (item.height || 86) / 2
  activeHoverZoneId.value = getZoneForPoint(cx, cy)
}

function onNodeDragStop(evt: NodeDragEvent) {
  draggingNodeId.value = null
  activeHoverZoneId.value = null
  suppressClickUntil = performance.now() + 180
  const x = Math.round(evt.node.position.x)
  const y = Math.round(evt.node.position.y)
  emit('updatePosition', evt.node.id, { x, y })
}

function onNodeClick(payload: { node: Node }) {
  if (draggingNodeId.value || performance.now() < suppressClickUntil)
    return
  const item = nodeLookup.value.get(payload.node.id)
  if (item)
    emit('selectNode', item)
}

function onNodeKeydown(evt: KeyboardEvent, item: FlowNodeItem) {
  if (evt.key === 'Enter' || evt.key === ' ') {
    evt.preventDefault()
    emit('selectNode', item)
    return
  }
  if (!props.draggable || !evt.altKey)
    return
  const step = evt.shiftKey ? 1 : 16
  const pos = props.nodePositions[item.id] || { x: item.x, y: item.y }
  if (evt.key === 'ArrowLeft') {
    evt.preventDefault()
    emit('updatePosition', item.id, { x: pos.x - step, y: pos.y })
  }
  else if (evt.key === 'ArrowRight') {
    evt.preventDefault()
    emit('updatePosition', item.id, { x: pos.x + step, y: pos.y })
  }
  else if (evt.key === 'ArrowUp') {
    evt.preventDefault()
    emit('updatePosition', item.id, { x: pos.x, y: pos.y - step })
  }
  else if (evt.key === 'ArrowDown') {
    evt.preventDefault()
    emit('updatePosition', item.id, { x: pos.x, y: pos.y + step })
  }
}

function onNodeMouseEnter(payload: { node: Node }) {
  if (payload.node.id.startsWith('__group__'))
    return
  if (!draggingNodeId.value)
    hoveredNodeId.value = payload.node.id
}

function onNodeMouseLeave(payload: { node: Node }) {
  if (hoveredNodeId.value === payload.node.id)
    hoveredNodeId.value = null
}

function onCardEnter(id: string) {
  if (!draggingNodeId.value)
    hoveredNodeId.value = id
}

function onCardLeave(id: string) {
  if (hoveredNodeId.value === id)
    hoveredNodeId.value = null
}
</script>

<template>
  <div class="fd-root relative w-full h-full overflow-hidden" :class="{ 'fd-dark': isDark }">
    <!-- Subtle radial vignette so the eye lands cleanly on the center graph -->
    <div class="fd-vignette pointer-events-none absolute inset-0 z-0" />

    <VueFlow
      :id="flowId"
      v-model:nodes="localNodes"
      :edges="flowEdges"
      :edge-types="edgeTypes"
      :nodes-draggable="draggable"
      :node-drag-threshold="6"
      :snap-to-grid="snapToGrid"
      :snap-grid="[16, 16]"
      :nodes-connectable="false"
      :edges-focusable="false"
      :zoom-on-scroll="false"
      :pan-on-scroll="true"
      :min-zoom="0.16"
      :max-zoom="2.2"
      :fit-view="true"
      :fit-view-options="{ padding: { top: '28px', right: '32px', bottom: '68px', left: '32px' } }"
      class="w-full h-full relative z-1"
      @nodes-initialized="onNodesInitialized"
      @node-click="onNodeClick"
      @node-drag-start="onNodeDragStart"
      @node-drag="onNodeDrag"
      @node-drag-stop="onNodeDragStop"
      @node-mouse-enter="onNodeMouseEnter"
      @node-mouse-leave="onNodeMouseLeave"
      @pane-click="emit('clearSelection')"
    >
      <Background
        :gap="24"
        :size="1.25"
        :color="isDark ? 'rgba(255,255,255,0.11)' : 'rgba(24,24,27,0.12)'"
      />

      <FlowCanvasToolbar
        :fit-trigger="fitTrigger + localFitTrigger"
        :focus-node-id="focusNodeId"
        :focus-trigger="focusTrigger"
        :draggable="draggable"
        :snap-to-grid="snapToGrid"
        :is-layout-dirty="isLayoutDirty"
        :allow-export-layout="allowExportLayout"
        :legend="spec.legend"
        @toggle-draggable="emit('toggleDraggable')"
        @toggle-snap="emit('toggleSnap')"
        @reset-layout="emit('resetLayout')"
        @copy-layout="emit('copyLayout')"
      />

      <!-- Zone Container with Floating Header Pill (top border by default, bottom border for lower warning zone so incoming vertical edges never cross text) -->
      <template #node-groupZone="{ data }">
        <div
          class="relative rounded-2xl border border-dashed select-none pointer-events-none transition-colors duration-200"
          :style="{
            width: `${data.width}px`,
            height: `${data.height}px`,
            backgroundColor: data.highlighted
              ? (isDark ? 'rgba(56,189,248,0.05)' : 'rgba(2,132,199,0.04)')
              : (isDark ? 'rgba(255,255,255,0.02)' : 'rgba(24,24,27,0.018)'),
            borderColor: data.highlighted ? 'var(--fd-info)' : 'hsl(var(--border))',
          }"
        >
          <span
            class="absolute inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10.5px] font-semibold tracking-wide uppercase shadow-xs whitespace-nowrap"
            :class="data.tone === 'warning' ? '-bottom-3.5 right-4' : '-top-3.5 left-4'"
            :style="{
              backgroundColor: 'hsl(var(--background))',
              borderColor: data.highlighted ? 'var(--fd-info)' : 'hsl(var(--border))',
              color: 'hsl(var(--muted-foreground))',
            }"
          >
            <span
              class="size-1.5 rounded-full shrink-0"
              :style="{
                backgroundColor: data.tone === 'warning' ? 'var(--fd-warning)' : (data.tone === 'danger' ? 'var(--fd-danger)' : 'var(--fd-success)'),
              }"
            />
            {{ data.label }}
          </span>
        </div>
      </template>

      <!-- Minimal Linear/Vercel Zinc Node Card -->
      <template #node-archCard="{ data }">
        <div
          role="button"
          tabindex="0"
          class="fd-card group relative rounded-xl border text-left flex flex-col justify-between transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          :class="[
            data.draggable ? (data.isDragging ? 'cursor-grabbing scale-[1.015]' : 'cursor-grab') : 'cursor-pointer',
          ]"
          :style="{
            width: `${data.item.width || 184}px`,
            minHeight: `${data.item.height || 86}px`,
            backgroundColor: 'hsl(var(--card))',
            borderColor: data.isSelected
              ? 'hsl(var(--foreground))'
              : (data.isDragging ? data.accent : 'hsl(var(--border))'),
            borderStyle: data.item.dashed ? 'dashed' : 'solid',
            boxShadow: data.isDragging
              ? `0 12px 28px rgb(0 0 0 / ${isDark ? 0.45 : 0.16}), 0 0 0 2px ${data.ring}`
              : (data.isSelected
                ? `0 0 0 2px ${data.ring}`
                : (isDark ? 'inset 0 1px 0 rgba(255,255,255,0.05)' : '0 1px 2px rgb(0 0 0 / 0.04)')),
            opacity: isNodeActive(data.item.id) ? 1 : 0.25,
          }"
          :aria-label="`Xem chi tiết ${data.item.label}`"
          @keydown="onNodeKeydown($event, data.item)"
          @mouseenter="onCardEnter(data.item.id)"
          @mouseleave="onCardLeave(data.item.id)"
        >
          <!-- Subtle drag affordance pinned bottom-right/top-right without taking title width -->
          <GripVertical
            v-if="data.draggable"
            class="pointer-events-none absolute top-1 right-0.5 size-3 text-muted-foreground opacity-0 group-hover:opacity-55 transition-opacity"
          />

          <!-- Header + Body -->
          <div class="px-2.5 pt-2.5 pb-2 space-y-1.5 min-w-0">
            <div class="flex items-start gap-2 min-w-0">
              <!-- Icon Tile -->
              <span
                class="size-7 rounded-md shrink-0 flex items-center justify-center mt-0.5"
                :style="{ backgroundColor: data.softBg, color: data.accent }"
              >
                <component :is="flowIconMap[data.item.icon as keyof typeof flowIconMap] || flowIconMap.gateway" class="size-3.5" />
              </span>

              <div class="min-w-0 flex-1">
                <div class="flex items-center justify-between gap-1.5 min-w-0">
                  <span class="font-sans text-[12px] font-semibold tracking-tight text-foreground truncate">
                    {{ data.item.label }}
                  </span>
                  <span
                    v-if="data.item.badge"
                    class="shrink-0 text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded-md leading-none"
                    :style="{ color: data.accent, backgroundColor: data.softBg }"
                  >
                    {{ data.item.badge }}
                  </span>
                </div>
                <div v-if="data.item.subtitle" class="font-sans text-[11px] text-muted-foreground leading-snug truncate mt-0.5">
                  {{ data.item.subtitle }}
                </div>
              </div>
            </div>
          </div>

          <!-- Footer Hairline Metadata -->
          <div
            v-if="data.item.meta || data.item.scope"
            class="px-2.5 py-1.5 border-t flex items-center justify-between gap-2 text-[10px] font-mono text-muted-foreground"
            :style="{ borderColor: 'hsl(var(--border) / 0.7)' }"
          >
            <span class="inline-flex items-center gap-1 min-w-0 truncate">
              <Lock v-if="data.item.locked" class="size-2.5 shrink-0" :style="{ color: data.accent }" />
              <span class="truncate">{{ data.item.scope || '' }}</span>
            </span>
            <span
              v-if="data.item.meta"
              class="shrink-0 px-1.5 py-0.5 rounded bg-muted/60 text-foreground/80 leading-none"
            >
              {{ data.item.meta }}
            </span>
          </div>

          <!-- Primary & Offset Handles (prevent parallel edges from collapsing together) -->
          <Handle id="t" type="target" :position="Position.Top" class="fd-handle" />
          <Handle id="t-left" type="target" :position="Position.Top" style="left: 28%;" class="fd-handle" />
          <Handle id="t-right" type="target" :position="Position.Top" style="left: 72%;" class="fd-handle" />
          <Handle id="t-src" type="source" :position="Position.Top" class="fd-handle" />

          <Handle id="r" type="source" :position="Position.Right" class="fd-handle" />
          <Handle id="r-top" type="source" :position="Position.Right" style="top: 30%;" class="fd-handle" />
          <Handle id="r-bottom" type="source" :position="Position.Right" style="top: 72%;" class="fd-handle" />
          <Handle id="r-tgt" type="target" :position="Position.Right" class="fd-handle" />
          <Handle id="r-top-tgt" type="target" :position="Position.Right" style="top: 30%;" class="fd-handle" />
          <Handle id="r-bottom-tgt" type="target" :position="Position.Right" style="top: 72%;" class="fd-handle" />

          <Handle id="b" type="source" :position="Position.Bottom" class="fd-handle" />
          <Handle id="b-left" type="source" :position="Position.Bottom" style="left: 28%;" class="fd-handle" />
          <Handle id="b-right" type="source" :position="Position.Bottom" style="left: 72%;" class="fd-handle" />
          <Handle id="b-tgt" type="target" :position="Position.Bottom" class="fd-handle" />

          <Handle id="l" type="target" :position="Position.Left" class="fd-handle" />
          <Handle id="l-top" type="target" :position="Position.Left" style="top: 30%;" class="fd-handle" />
          <Handle id="l-bottom" type="target" :position="Position.Left" style="top: 72%;" class="fd-handle" />
          <Handle id="l-src" type="source" :position="Position.Left" class="fd-handle" />
        </div>
      </template>
    </VueFlow>
  </div>
</template>

<style scoped>
.fd-root {
  --fd-info: #0284c7;
  --fd-success: #059669;
  --fd-warning: #d97706;
  --fd-danger: #dc2626;
  --fd-muted: #71717a;
  --fd-canvas-bg: hsl(var(--background));
}

.fd-root.fd-dark {
  --fd-info: #38bdf8;
  --fd-success: #34d399;
  --fd-warning: #fbbf24;
  --fd-danger: #f87171;
  --fd-muted: #a1a1aa;
}

.fd-vignette {
  background: radial-gradient(circle at 50% 45%, transparent 45%, hsl(var(--background) / 0.55) 100%);
}

.fd-handle {
  opacity: 0 !important;
  width: 6px !important;
  height: 6px !important;
  pointer-events: none !important;
}

.fd-card:hover {
  box-shadow: 0 6px 18px rgb(0 0 0 / 0.12);
}

:deep(.vue-flow__edges) {
  z-index: 3 !important;
}

:deep(.vue-flow__edgelabel-renderer) {
  z-index: 12 !important;
}

:deep(.vue-flow__nodes) {
  z-index: 6 !important;
}

:deep(.vue-flow__attribution) {
  background: transparent !important;
  opacity: 0.45;
  font-size: 10px;
}

:deep(.vue-flow__attribution a) {
  color: hsl(var(--muted-foreground)) !important;
}
</style>
