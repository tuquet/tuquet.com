<script setup lang="ts">
import { CornerUpLeft } from '@lucide/vue'
import { Button } from '~/components/ui/button'
import { siteLang } from '~/logics'

withDefaults(defineProps<{
  to?: string
  label?: string
  labelVi?: string
}>(), {
  to: '/',
  label: 'return',
  labelVi: 'quay lại',
})
</script>

<template>
  <Button
    variant="ghost"
    size="xs"
    as-child
    class="group -ml-1.5 mb-8 font-normal text-muted-foreground hover:text-foreground no-underline border-none! print:hidden select-none"
  >
    <RouterLink :to="to">
      <CornerUpLeft
        data-icon="inline-start"
        aria-hidden="true"
        class="transition-transform duration-150 group-hover:-translate-x-0.5"
      />
      <span>{{ siteLang === 'vi' ? labelVi : label }}</span>
    </RouterLink>
  </Button>
</template>
