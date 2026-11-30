<script setup lang="ts">
import { ShikiMagicMove } from '@shikijs/magic-move/vue'
import { Tabs, TabsList, TabsTrigger } from '~/components/ui/tabs'
import { useShikiStore } from '~/store/shiki'
import { code1, code2 } from './ShikiMagicMoveDemoCode'

const index = ref<'1' | '2'>('1')
const code = computed(() => index.value === '1' ? code1 : code2)

let timer: ReturnType<typeof setInterval> | null = null

function clearTimer() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

const shiki = useShikiStore()

onMounted(() => {
  timer = setInterval(() => {
    index.value = index.value === '1' ? '2' : '1'
  }, 3000)
})
</script>

<template>
  <div>
    <Tabs v-model="index" class="w-full" @update:model-value="clearTimer">
      <TabsList class="w-full grid grid-cols-2 rounded-b-none">
        <TabsTrigger value="1">
          Options API
        </TabsTrigger>
        <TabsTrigger value="2">
          Composition API
        </TabsTrigger>
      </TabsList>
    </Tabs>
    <ShikiMagicMove
      v-if="shiki.highlighter"
      :highlighter="shiki.highlighter"
      :code="code"
      lang="vue"
      :theme="shiki.theme"
      :options="{
        duration: 800,
        animateContainer: false,
        stagger: 3,
      }"
      class="h-112 important-p4 border-x border-b border-base important-rounded-t-none important-bg-transparent"
      style="scrollbar-gutter: stable"
    />
    <div
      v-else
      class="h-95 important-p4 border border-base important-rounded-b-none important-bg-transparent flex items-center justify-center"
    >
      Loading...
    </div>
  </div>
</template>
