<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue'
import { Button } from '~/components/ui/button'
import { toggleDark } from '~/logics'
</script>

<template>
  <Button
    variant="ghost"
    size="icon-sm"
    type="button"
    class="select-none opacity-70 hover:opacity-100"
    title="Toggle Color Scheme"
    aria-label="Toggle Color Scheme"
    @click="toggleDark"
  >
    <Sun class="dark:hidden" />
    <Moon class="hidden dark:block" />
  </Button>
</template>
