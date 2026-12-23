<script setup lang="ts">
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
  <RouterLink
    :to="to"
    class="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground transition-colors no-underline border-none! mb-9 print:hidden select-none"
  >
    <span aria-hidden="true" class="text-[12px] leading-none">↩</span>
    <span>{{ siteLang === 'vi' ? labelVi : label }}</span>
  </RouterLink>
</template>
