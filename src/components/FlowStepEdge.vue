<script setup lang="ts">
import type { EdgeProps } from '@xyflow/vue'
import { BaseEdge, EdgeLabelRenderer, getSmoothStepPath } from '@xyflow/vue'

interface CustomEdgeData {
  stroke: string
  active: boolean
  dashed?: boolean
  pulse?: boolean
  laneY?: number
  usesDynamicRoute?: boolean
  labelXOffset?: number
  labelYOffset?: number
}

const props = defineProps<EdgeProps<any>>()

function buildLanePath(
  sx: number,
  sy: number,
  tx: number,
  ty: number,
  laneY: number,
  radius = 12,
): [string, number, number] {
  const dx = tx - sx
  if (Math.abs(dx) < 2)
    return [`M ${sx} ${sy} L ${tx} ${ty}`, sx, (sy + ty) / 2]

  const d1 = Math.sign(laneY - sy)
  const d2 = Math.sign(dx)
  const d3 = Math.sign(ty - laneY)

  if (d1 === 0 || d3 === 0)
    return [`M ${sx} ${sy} L ${tx} ${ty}`, (sx + tx) / 2, (sy + ty) / 2]

  const r = Math.max(0, Math.min(radius, Math.abs(dx) / 2, Math.abs(laneY - sy), Math.abs(ty - laneY)))
  const path = [
    `M ${sx} ${sy}`,
    `L ${sx} ${laneY - d1 * r}`,
    `Q ${sx} ${laneY} ${sx + d2 * r} ${laneY}`,
    `L ${tx - d2 * r} ${laneY}`,
    `Q ${tx} ${laneY} ${tx} ${laneY + d3 * r}`,
    `L ${tx} ${ty}`,
  ].join(' ')

  return [path, (sx + tx) / 2, laneY]
}

const edgeData = computed<CustomEdgeData>(() => ({
  stroke: props.data?.stroke || 'var(--fd-info)',
  active: props.data?.active !== false,
  dashed: Boolean(props.data?.dashed),
  pulse: Boolean(props.data?.pulse),
  laneY: props.data?.laneY,
  usesDynamicRoute: Boolean(props.data?.usesDynamicRoute),
  labelXOffset: Number(props.data?.labelXOffset || 0),
  labelYOffset: Number(props.data?.labelYOffset || 0),
}))

const computedPath = computed(() => {
  const d = edgeData.value
  if (!d.usesDynamicRoute && d.laneY != null) {
    return buildLanePath(props.sourceX, props.sourceY, props.targetX, props.targetY, d.laneY, 12)
  }
  const [path, labelX, labelY] = getSmoothStepPath({
    sourceX: props.sourceX,
    sourceY: props.sourceY,
    sourcePosition: props.sourcePosition,
    targetX: props.targetX,
    targetY: props.targetY,
    targetPosition: props.targetPosition,
    borderRadius: 12,
    offset: 18,
  })
  return [path, labelX, labelY] as [string, number, number]
})

const edgePath = computed(() => computedPath.value[0])
const labelX = computed(() => computedPath.value[1] + (edgeData.value.labelXOffset || 0))
const labelY = computed(() => computedPath.value[2] + (edgeData.value.labelYOffset || 0))

const edgeStyle = computed(() => ({
  stroke: edgeData.value.stroke,
  strokeWidth: edgeData.value.active ? 1.85 : 1.25,
  strokeDasharray: edgeData.value.dashed ? '5 4' : undefined,
  opacity: edgeData.value.active ? 1 : 0.25,
  transition: 'opacity 160ms ease, stroke 160ms ease',
}))
</script>

<template>
  <!-- Halo bridge creates a clean PCB gap wherever perpendicular edges cross -->
  <path
    :d="edgePath"
    fill="none"
    stroke="var(--fd-canvas-bg)"
    stroke-width="7"
    stroke-linecap="round"
    stroke-linejoin="round"
    :style="{ opacity: edgeData.active ? 0.92 : 0.35 }"
    class="pointer-events-none"
  />

  <BaseEdge
    :id="id"
    :path="edgePath"
    :marker-end="markerEnd"
    :style="edgeStyle"
  />

  <!-- Smooth travelling pulse dot (disabled under prefers-reduced-motion) -->
  <circle
    v-if="edgeData.pulse && edgeData.active"
    r="3"
    :fill="edgeData.stroke"
    class="fd-pulse-dot pointer-events-none"
  >
    <animateMotion :path="edgePath" dur="2.6s" repeatCount="indefinite" />
  </circle>

  <EdgeLabelRenderer v-if="label">
    <div
      class="nodrag nopan pointer-events-none absolute z-20 rounded-full border px-2.5 py-1 text-[10.5px] font-medium leading-none tracking-tight shadow-sm whitespace-nowrap transition-opacity duration-150"
      :style="{
        transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
        backgroundColor: 'hsl(var(--card))',
        borderColor: edgeData.active ? 'hsl(var(--border))' : 'hsl(var(--border) / 0.5)',
        color: edgeData.active ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))',
        opacity: edgeData.active ? 1 : 0.35,
      }"
    >
      {{ label }}
    </div>
  </EdgeLabelRenderer>
</template>

<style scoped>
@media (prefers-reduced-motion: reduce) {
  .fd-pulse-dot {
    display: none;
  }
}
</style>
