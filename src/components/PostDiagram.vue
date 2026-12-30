<script setup lang="ts">
import type { FlowDiagramSpec } from '~/types/flow-diagram'
import { diagramRegistry } from '~/data/diagrams/registry'

const props = withDefaults(defineProps<{
  id: string
  heightClass?: string
  compact?: boolean
  allowExportLayout?: boolean
}>(), {
  heightClass: '',
  compact: false,
  allowExportLayout: false,
})

const spec = shallowRef<FlowDiagramSpec | null>(null)
const errorMsg = ref<string | null>(null)

const resolvedHeight = computed(() =>
  props.heightClass || (props.compact ? 'h-[320px]' : 'h-[480px]'),
)

async function loadSpec(id: string) {
  errorMsg.value = null
  spec.value = null
  const loader = diagramRegistry[id]
  if (!loader) {
    errorMsg.value = `Không tìm thấy sơ đồ "${id}".`
    return
  }
  try {
    spec.value = await loader()
  }
  catch (err) {
    errorMsg.value = err instanceof Error ? err.message : 'Không tải được dữ liệu sơ đồ.'
  }
}

onMounted(() => loadSpec(props.id))
watch(() => props.id, id => loadSpec(id))
</script>

<template>
  <FlowDiagram
    v-if="spec"
    :key="spec.id"
    :spec="spec"
    :height-class="resolvedHeight"
    :compact="compact"
    :allow-export-layout="allowExportLayout"
    class="my-5"
  />
  <div
    v-else-if="errorMsg"
    class="not-prose my-4 rounded-xl border border-destructive/40 bg-destructive/5 px-4 py-3 text-xs text-destructive"
  >
    {{ errorMsg }}
  </div>
  <div
    v-else
    class="not-prose my-4 rounded-xl border bg-card/50 flex items-center justify-center text-xs text-muted-foreground"
    :class="resolvedHeight"
  >
    Đang tải sơ đồ…
  </div>
</template>
