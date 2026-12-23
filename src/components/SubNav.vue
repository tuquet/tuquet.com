<script setup lang="ts">
import { useRoute } from 'vue-router'
import { siteLang } from '~/logics'

const inactiveStyle = 'text-muted-foreground hover:text-foreground'
const activeStyle = 'text-foreground font-semibold'

const route = useRoute()
</script>

<template>
  <div class="max-w-[620px] mx-auto mb-6 select-none">
    <div class="flex items-baseline gap-4">
      <RouterLink to="/posts" class="text-[15px] no-underline border-none! transition-colors" :class="route.path === '/posts' ? activeStyle : inactiveStyle">
        {{ siteLang === 'vi' ? 'Bài viết' : 'Writing' }}
      </RouterLink>
      <RouterLink to="/notes" class="text-[15px] no-underline border-none! transition-colors" :class="route.path === '/notes' ? activeStyle : inactiveStyle">
        {{ siteLang === 'vi' ? 'Ghi chú' : 'Notes' }}
      </RouterLink>
    </div>
    <p class="text-[14px] text-muted-foreground m-0 mt-1">
      {{ siteLang === 'vi' ? 'Phân tích kiến trúc, hệ thống dữ liệu và tự động hóa.' : 'Architecture notes, telemetry systems, and tooling deep-dives.' }}
    </p>
  </div>
</template>
