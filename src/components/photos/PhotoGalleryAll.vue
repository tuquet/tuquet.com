<script setup lang="ts">
import { LayoutGrid, LayoutList } from '@lucide/vue'
import { Button } from '~/components/ui/button'
import raw from '../../../photos/data'
import { galleryView } from '../../logics'

const props = defineProps<{
  limit?: number
}>()

const photos = computed(() => {
  if (props.limit)
    return raw.slice(0, props.limit)
  return raw
})

function toggleView() {
  galleryView.value = galleryView.value === 'cover' ? 'contain' : 'cover'
}
</script>

<template>
  <div class="flex flex-col gap-1 items-center justify-center absolute sm:fixed left-6 top-20">
    <Button
      type="button"
      variant="ghost"
      size="icon"
      class="rounded-full opacity-40 hover:opacity-100"
      title="Switch view"
      aria-label="Switch view"
      @click="toggleView"
    >
      <LayoutGrid v-if="galleryView === 'cover'" />
      <LayoutList v-else />
    </Button>
  </div>
  <PhotoGrid :photos="photos" :view="galleryView" />
</template>
