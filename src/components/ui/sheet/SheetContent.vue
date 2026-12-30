<script setup lang="ts">
import type { DialogContentEmits, DialogContentProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { X } from '@lucide/vue'
import { reactiveOmit } from '@vueuse/core'
import { cn } from 'cn'
import {
  DialogClose,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  useForwardPropsEmits,
} from 'reka-ui'

defineOptions({
  inheritAttrs: false,
})

const props = withDefaults(defineProps<DialogContentProps & {
  side?: 'right' | 'left'
  showOverlay?: boolean
  showCloseButton?: boolean
  overlayClass?: HTMLAttributes['class']
  class?: HTMLAttributes['class']
}>(), {
  side: 'right',
  showOverlay: true,
  showCloseButton: true,
})

const emits = defineEmits<DialogContentEmits>()

const delegatedProps = reactiveOmit(props, 'side', 'showOverlay', 'showCloseButton', 'overlayClass', 'class')
const forwarded = useForwardPropsEmits(delegatedProps, emits)
</script>

<template>
  <DialogPortal>
    <DialogOverlay
      v-if="showOverlay"
      data-slot="sheet-overlay"
      :class="cn('fixed inset-0 z-120 bg-black/45 backdrop-blur-[2px] sheet-overlay-in', props.overlayClass)"
    />
    <DialogContent
      data-slot="sheet-content"
      v-bind="{ ...$attrs, ...forwarded }"
      :class="
        cn(
          'fixed inset-y-0 z-121 flex flex-col w-[92vw] sm:w-[500px] max-w-full bg-background text-foreground shadow-2xl outline-none overflow-hidden min-w-0',
          side === 'right' ? 'right-0 border-l sheet-in-right' : 'left-0 border-r sheet-in-left',
          props.class,
        )
      "
    >
      <slot />

      <DialogClose
        v-if="showCloseButton"
        data-slot="sheet-close"
        class="absolute top-3.5 right-3.5 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
        aria-label="Đóng bảng chi tiết"
      >
        <X class="size-4" />
      </DialogClose>
    </DialogContent>
  </DialogPortal>
</template>

<style scoped>
@keyframes sheet-slide-in-right {
  from {
    opacity: 0.6;
    transform: translateX(28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes sheet-slide-in-left {
  from {
    opacity: 0.6;
    transform: translateX(-28px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes sheet-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

.sheet-in-right {
  animation: sheet-slide-in-right 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.sheet-in-left {
  animation: sheet-slide-in-left 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.sheet-overlay-in {
  animation: sheet-fade-in 160ms ease-out;
}

@media (prefers-reduced-motion: reduce) {
  .sheet-in-right,
  .sheet-in-left,
  .sheet-overlay-in {
    animation: none;
  }
}
</style>
