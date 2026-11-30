<script setup lang="ts">
import { HeartHandshake } from '@lucide/vue'
import { computed } from 'vue'
import { Button } from '~/components/ui/button'
import { siteLang } from '~/logics'

const copy = computed(() => {
  if (siteLang.value === 'vi') {
    return {
      intro: 'Nếu các dự án mã nguồn mở hoặc bài viết kỹ thuật này hữu ích cho bạn và đội ngũ, rất mong được đồng hành tài trợ cho hệ sinh thái hoặc trao đổi cơ hội hợp tác. Cảm ơn bạn!',
      ecosystem: 'Tài trợ hệ sinh thái',
      howItWorks: 'Cách thức hoạt động',
    }
  }
  return {
    intro: 'If my open-source work or engineering articles help your team, consider sponsoring the ecosystem or reaching out to collaborate. Thank you!',
    ecosystem: 'Sponsor the Ecosystem',
    howItWorks: 'How does this work?',
  }
})
</script>

<template>
  <div>
    <p>{{ copy.intro }}</p>

    <div class="flex flex-wrap items-center gap-3 my-4">
      <Button
        as="a"
        variant="outline"
        href="https://github.com/sponsors/tuquet"
        target="_blank"
        rel="noopener noreferrer"
        class="group no-underline"
      >
        <HeartHandshake data-icon="inline-start" class="text-rose-500 transition-transform group-hover:scale-110" />
        <span>{{ copy.ecosystem }}</span>
      </Button>
      <a
        href="https://github.com/sponsors/tuquet"
        target="_blank"
        rel="noopener noreferrer"
        class="text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        {{ copy.howItWorks }}
      </a>
    </div>
  </div>
</template>
