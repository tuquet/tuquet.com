<script setup lang="ts">
import {
  supportGraphSpec,
  systemDiagramSpec,
} from '~/data/diagrams/neo4j-ecommerce-support'

const props = withDefaults(defineProps<{
  kind: 'system' | 'graph'
  heightClass?: string
}>(), {
  heightClass: 'h-[500px]',
})

const activeSpec = computed(() =>
  props.kind === 'system' ? systemDiagramSpec : supportGraphSpec,
)
</script>

<template>
  <FlowDiagram :spec="activeSpec" :height-class="heightClass" />
</template>
