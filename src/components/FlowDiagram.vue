<script setup lang="ts">
import type { Component } from 'vue'
import type { FlowDiagramSpec, FlowNodeItem } from '~/types/flow-diagram'
import { Check, ChevronLeft, ChevronRight, Copy, ExternalLink, Maximize2 } from '@lucide/vue'
import { Badge } from '~/components/ui/badge'
import { Button } from '~/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '~/components/ui/dialog'

const props = withDefaults(defineProps<{
  spec: FlowDiagramSpec
  heightClass?: string
}>(), {
  heightClass: 'h-[430px]',
})

// Lazy-load @xyflow/vue strictly on client inside onMounted (SSR/SSG rule in AGENTS.md)
const canvasComp = shallowRef<Component | null>(null)
const loadError = ref<string | null>(null)

const isFullscreenOpen = ref(false)
const fullscreenFitTrigger = ref(0)

const selectedNode = ref<FlowNodeItem | null>(null)
const isDetailOpen = ref(false)

const currentStepIndex = ref(props.spec.initialStepIndex ?? 0)
const copiedSnippet = ref(false)

const steps = computed(() => props.spec.steps || [])
const activeStep = computed(() => steps.value[currentStepIndex.value] || null)

const activeNodeIds = computed(() => activeStep.value ? activeStep.value.activeNodes : null)
const activeEdgeIds = computed(() => activeStep.value ? activeStep.value.activeEdges : null)

function handleSelectNode(node: FlowNodeItem) {
  selectedNode.value = node
  copiedSnippet.value = false
  isDetailOpen.value = true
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
    // ignore clipboard errors in restricted contexts
  }
}

onMounted(async () => {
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
    <div class="flex flex-wrap items-start justify-between gap-3 px-4 py-3 border-b">
      <div class="min-w-0 space-y-0.5">
        <h3 class="text-sm sm:text-base font-semibold tracking-tight text-foreground">
          {{ spec.title }}
        </h3>
        <p v-if="spec.subtitle" class="text-xs text-muted-foreground leading-relaxed">
          {{ spec.subtitle }}
        </p>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <Badge variant="outline" class="hidden sm:inline-flex font-normal text-muted-foreground">
          Nhấn node để mở Dialog chi tiết
        </Badge>
        <Button variant="outline" size="xs" class="cursor-pointer" @click="openFullscreen">
          <Maximize2 class="size-3.5" />
          Phóng to
        </Button>
      </div>
    </div>

    <!-- Optional Step Tour Controls -->
    <div v-if="steps.length" class="px-4 py-3 border-b bg-muted/30 space-y-2.5">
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

    <!-- Canvas Area -->
    <div class="relative w-full bg-background/60" :class="heightClass">
      <component
        :is="canvasComp"
        v-if="canvasComp"
        :spec="spec"
        :active-node-ids="activeNodeIds"
        :active-edge-ids="activeEdgeIds"
        :selected-node-id="isDetailOpen ? selectedNode?.id : null"
        @select-node="handleSelectNode"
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
        <DialogHeader class="shrink-0">
          <DialogTitle>{{ spec.title }}</DialogTitle>
          <DialogDescription>
            Kéo để di chuyển, dùng nút +/− để zoom, hoặc nhấn vào bất kỳ node nào để mở chi tiết. Nhấn <kbd class="px-1.5 py-0.5 rounded border text-xs font-mono">Esc</kbd> để đóng.
          </DialogDescription>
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

        <div class="flex-1 min-h-0 rounded-lg border bg-background/60 overflow-hidden">
          <component
            :is="canvasComp"
            v-if="canvasComp && isFullscreenOpen"
            :spec="spec"
            :active-node-ids="activeNodeIds"
            :active-edge-ids="activeEdgeIds"
            :selected-node-id="isDetailOpen ? selectedNode?.id : null"
            :fit-trigger="fullscreenFitTrigger"
            @select-node="handleSelectNode"
          />
        </div>
      </DialogContent>
    </Dialog>

    <!-- Node Detail Dialog (stacks cleanly above fullscreen dialog too) -->
    <Dialog v-model:open="isDetailOpen">
      <DialogContent overlay-class="z-120" class="max-w-xl z-121">
        <DialogHeader v-if="selectedNode">
          <div class="flex flex-wrap items-center gap-2 mb-1">
            <Badge v-if="selectedNode.badge" variant="destructive" class="font-mono">
              {{ selectedNode.badge }}
            </Badge>
            <Badge v-if="selectedNode.scope" variant="outline" class="font-mono">
              {{ selectedNode.scope }}
            </Badge>
          </div>
          <DialogTitle>{{ selectedNode.label }}</DialogTitle>
          <DialogDescription v-if="selectedNode.subtitle">
            {{ selectedNode.subtitle }}
          </DialogDescription>
        </DialogHeader>

        <div v-if="selectedNode" class="space-y-4 text-sm min-w-0">
          <div class="space-y-1">
            <div class="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Vai trò trong kiến trúc
            </div>
            <p class="leading-relaxed text-foreground">
              {{ selectedNode.role }}
            </p>
          </div>

          <div v-if="selectedNode.riskMitigation" class="rounded-lg border border-destructive/40 bg-destructive/5 p-3 space-y-1 min-w-0">
            <div class="text-xs font-semibold text-destructive">
              Rủi ro được chặn &amp; Cách phòng vệ
            </div>
            <p class="text-xs leading-relaxed text-foreground">
              {{ selectedNode.riskMitigation }}
            </p>
          </div>

          <div v-if="selectedNode.props && Object.keys(selectedNode.props).length" class="space-y-1.5 min-w-0">
            <div class="text-xs font-medium uppercase tracking-wider text-muted-foreground">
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

          <div v-if="selectedNode.snippet" class="space-y-1.5 min-w-0">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-medium uppercase tracking-wider text-muted-foreground truncate">
                Snippet tham khảo ({{ selectedNode.snippetLang || 'code' }})
              </span>
              <Button variant="outline" size="xs" class="cursor-pointer shrink-0" @click="copySnippet">
                <Check v-if="copiedSnippet" class="size-3.5" />
                <Copy v-else class="size-3.5" />
                {{ copiedSnippet ? 'Đã copy' : 'Copy' }}
              </Button>
            </div>
            <pre class="m-0 max-w-full rounded-lg border bg-muted/40 p-3 text-xs font-mono leading-relaxed overflow-x-auto text-foreground">{{ selectedNode.snippet }}</pre>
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
      </DialogContent>
    </Dialog>
  </div>
</template>
