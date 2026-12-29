<script setup lang="ts">
import type { Edge, Node } from '@xyflow/vue'
import type { FlowDiagramSpec, FlowNodeItem, FlowTone } from '~/types/flow-diagram'
import {
  Background,
  Handle,
  MarkerType,
  Position,
  VueFlow,
} from '@xyflow/vue'
import { isDark } from '~/logics'
import FlowCanvasToolbar from './FlowCanvasToolbar.vue'
import '@xyflow/vue/dist/style.css'

const props = withDefaults(defineProps<{
  spec: FlowDiagramSpec
  activeNodeIds?: string[] | null
  activeEdgeIds?: string[] | null
  selectedNodeId?: string | null
  fitTrigger?: number
}>(), {
  activeNodeIds: null,
  activeEdgeIds: null,
  selectedNodeId: null,
  fitTrigger: 0,
})

const emit = defineEmits<{
  (e: 'selectNode', node: FlowNodeItem): void
}>()

const flowId = `flow-${props.spec.id}-${Math.random().toString(36).slice(2, 7)}`

const toneColorVar: Record<FlowTone, string> = {
  primary: 'var(--fd-info)',
  secondary: 'var(--fd-muted)',
  info: 'var(--fd-info)',
  warning: 'var(--fd-warning)',
  danger: 'var(--fd-danger)',
  success: 'var(--fd-success)',
}

const nodeLookup = computed(() => new Map(props.spec.nodes.map(n => [n.id, n])))

function resolveEdgeColor(tone: string | undefined, active: boolean) {
  if (!active)
    return isDark.value ? 'rgba(161, 161, 170, 0.35)' : 'rgba(113, 113, 122, 0.4)'
  if (tone === 'danger')
    return 'var(--fd-danger)'
  if (tone === 'warning')
    return 'var(--fd-warning)'
  return 'var(--fd-info)'
}

const flowNodes = computed<Node[]>(() => {
  const activeSet = props.activeNodeIds ? new Set(props.activeNodeIds) : null

  const groupNodes: Node[] = (props.spec.groups || []).map(g => ({
    id: `__group__${g.id}`,
    type: 'groupZone',
    position: { x: g.x, y: g.y },
    data: {
      label: g.label,
      width: g.width,
      height: g.height,
      tone: g.tone || 'default',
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
    const isActive = !activeSet || activeSet.has(n.id)
    const isSelected = props.selectedNodeId === n.id
    return {
      id: n.id,
      type: 'archCard',
      position: { x: n.x, y: n.y },
      data: {
        item: n,
        isActive,
        isSelected,
        accent: toneColorVar[n.tone || 'primary'],
      },
      draggable: false,
      connectable: false,
      selectable: true,
      focusable: true,
      width: n.width || 168,
      height: n.height || 74,
    }
  })

  return [...groupNodes, ...cardNodes]
})

const flowEdges = computed<Edge[]>(() => {
  const activeSet = props.activeEdgeIds ? new Set(props.activeEdgeIds) : null

  return props.spec.edges.map((e) => {
    const active = !activeSet || activeSet.has(e.id)
    const color = resolveEdgeColor(e.tone, active)
    return {
      id: e.id,
      source: e.source,
      target: e.target,
      sourceHandle: e.sourceHandle || 'r',
      targetHandle: e.targetHandle || 'l',
      type: 'smoothstep',
      label: e.label,
      animated: Boolean(e.animated && active),
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color,
        width: 14,
        height: 14,
      },
      style: {
        stroke: color,
        strokeWidth: active ? 2 : 1.3,
        strokeDasharray: e.dashed ? '6 4' : undefined,
        opacity: active ? 1 : 0.45,
      },
      labelStyle: {
        fontSize: '11px',
        fontWeight: active ? 600 : 400,
        fill: active ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))',
      },
      labelBgStyle: {
        fill: 'hsl(var(--card))',
        fillOpacity: active ? 0.96 : 0.72,
      },
      labelBgPadding: [6, 3] as [number, number],
      labelBgBorderRadius: 4,
      zIndex: active ? 2 : 0,
    }
  })
})

function onNodeClick(payload: { node: Node }) {
  const item = nodeLookup.value.get(payload.node.id)
  if (item)
    emit('selectNode', item)
}
</script>

<template>
  <div class="fd-root relative w-full h-full" :class="{ 'fd-dark': isDark }">
    <VueFlow
      :id="flowId"
      :nodes="flowNodes"
      :edges="flowEdges"
      :nodes-draggable="false"
      :nodes-connectable="false"
      :edges-focusable="false"
      :zoom-on-scroll="false"
      :pan-on-scroll="true"
      :min-zoom="0.32"
      :max-zoom="2.2"
      :fit-view="true"
      :fit-view-options="{ padding: 0.12 }"
      class="w-full h-full"
      @node-click="onNodeClick"
    >
      <Background :gap="22" :size="1" :color="isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.09)'" />
      <FlowCanvasToolbar :fit-trigger="fitTrigger" />

      <template #node-groupZone="{ data }">
        <div
          class="rounded-xl border border-dashed px-3 pt-2 text-[11px] font-semibold tracking-wide uppercase select-none pointer-events-none"
          :style="{
            width: `${data.width}px`,
            height: `${data.height}px`,
            backgroundColor: isDark ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.02)',
            borderColor: 'hsl(var(--border))',
            color: 'hsl(var(--muted-foreground))',
          }"
        >
          {{ data.label }}
        </div>
      </template>

      <template #node-archCard="{ data }">
        <button
          type="button"
          class="fd-card group relative w-full h-full rounded-lg border text-left px-3 py-2 flex flex-col justify-center gap-0.5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          :style="{
            width: `${data.item.width || 168}px`,
            minHeight: `${data.item.height || 74}px`,
            backgroundColor: 'hsl(var(--card))',
            borderColor: data.isSelected
              ? 'hsl(var(--foreground))'
              : (data.isActive ? data.accent : 'hsl(var(--border))'),
            borderWidth: data.isSelected ? '2px' : '1.5px',
            borderStyle: data.item.dashed ? 'dashed' : 'solid',
            opacity: data.isActive ? 1 : 0.42,
          }"
          :aria-label="`Xem chi tiết ${data.item.label}`"
        >
          <span
            class="absolute left-1.5 top-2 bottom-2 w-1 rounded-full"
            :style="{ backgroundColor: data.accent }"
          />
          <div class="pl-2 flex items-center justify-between gap-1.5 min-w-0">
            <span class="text-xs font-semibold text-foreground truncate">{{ data.item.label }}</span>
            <span
              v-if="data.item.badge"
              class="shrink-0 text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded border"
              :style="{
                color: data.accent,
                borderColor: data.accent,
                backgroundColor: 'hsl(var(--background))',
              }"
            >
              {{ data.item.badge }}
            </span>
          </div>
          <div v-if="data.item.subtitle" class="pl-2 text-[11px] text-muted-foreground truncate">
            {{ data.item.subtitle }}
          </div>
          <div v-if="data.item.scope" class="pl-2 text-[10px] font-mono text-muted-foreground/90 truncate">
            {{ data.item.scope }}
          </div>

          <Handle id="t" type="target" :position="Position.Top" class="fd-handle" />
          <Handle id="r" type="source" :position="Position.Right" class="fd-handle" />
          <Handle id="b" type="source" :position="Position.Bottom" class="fd-handle" />
          <Handle id="l" type="target" :position="Position.Left" class="fd-handle" />
          <!-- Mirror source/target on opposite sides for flexible routing -->
          <Handle id="t-src" type="source" :position="Position.Top" class="fd-handle" />
          <Handle id="b-tgt" type="target" :position="Position.Bottom" class="fd-handle" />
          <Handle id="r-tgt" type="target" :position="Position.Right" class="fd-handle" />
          <Handle id="l-src" type="source" :position="Position.Left" class="fd-handle" />
        </button>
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
}

.fd-root.fd-dark {
  --fd-info: #38bdf8;
  --fd-success: #34d399;
  --fd-warning: #fbbf24;
  --fd-danger: #f87171;
  --fd-muted: #a1a1aa;
}

.fd-handle {
  opacity: 0 !important;
  width: 6px !important;
  height: 6px !important;
  pointer-events: none !important;
}

.fd-card:hover {
  box-shadow: 0 4px 14px rgb(0 0 0 / 0.12);
  transform: translateY(-1px);
}

:deep(.vue-flow__attribution) {
  background: transparent !important;
  opacity: 0.55;
  font-size: 10px;
}

:deep(.vue-flow__attribution a) {
  color: hsl(var(--muted-foreground)) !important;
}
</style>
