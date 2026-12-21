<script setup lang="ts">
import type { CopilotMessage } from '~/data/copilot-knowledge'
import { Maximize2, Minimize2, SendHorizontal, X } from '@lucide/vue'
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { Avatar, AvatarFallback, AvatarImage } from '~/components/ui/avatar'
import { Badge } from '~/components/ui/badge'
import { Button } from '~/components/ui/button'
import { Card, CardFooter, CardHeader } from '~/components/ui/card'
import { Input } from '~/components/ui/input'
import {
  formatCopilotMarkdown,
  getCopilotChips,
  getWelcomeGreeting,
  queryCopilotKnowledge,
} from '~/data/copilot-knowledge'
import { cn } from '~/lib/utils'
import { siteLang } from '~/logics'

const isOpen = ref(false)
const isExpanded = ref(false)
const inputQuery = ref('')
const chatBodyRef = ref<HTMLDivElement>()
const inputRef = ref<InstanceType<typeof Input>>()

function focusInput() {
  const el = inputRef.value?.$el
  if (el instanceof HTMLInputElement)
    el.focus()
}

const welcomeGreeting = computed(() => getWelcomeGreeting(siteLang.value))

const messages = ref<CopilotMessage[]>([
  {
    role: 'bot',
    text: welcomeGreeting.value,
  },
])

watch(siteLang, () => {
  if (messages.value.length === 1 && messages.value[0].role === 'bot')
    messages.value[0].text = welcomeGreeting.value
})

const chips = computed(() => getCopilotChips(siteLang.value))

function scrollToBottom() {
  nextTick(() => {
    if (chatBodyRef.value)
      chatBodyRef.value.scrollTop = chatBodyRef.value.scrollHeight
  })
}

function handleSend(text?: string) {
  const query = (text || inputQuery.value).trim()
  if (!query)
    return

  inputQuery.value = ''
  messages.value.push({
    role: 'user',
    text: query,
  })
  scrollToBottom()

  setTimeout(() => {
    const response = queryCopilotKnowledge(query, siteLang.value)
    messages.value.push({
      role: 'bot',
      text: response,
    })
    scrollToBottom()
  }, 180)
}

function toggleOpen() {
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    nextTick(() => {
      scrollToBottom()
      focusInput()
    })
  }
}

function handleOpenCopilot(e: Event) {
  const customEvent = e as CustomEvent<{ query?: string }>
  isOpen.value = true
  if (customEvent.detail?.query) {
    handleSend(customEvent.detail.query)
  }
  nextTick(() => {
    scrollToBottom()
    focusInput()
  })
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('open-portfolio-copilot', handleOpenCopilot)
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('open-portfolio-copilot', handleOpenCopilot)
  }
})
</script>

<template>
  <div class="portfolio-ai-container fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 print:hidden">
    <!-- Trigger Floating Action Button -->
    <Button
      type="button"
      size="sm"
      class="rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
      :aria-label="siteLang === 'vi' ? 'Hỏi Tú Quét AI' : 'Ask Nguyen Dinh Tu'"
      @click="toggleOpen"
    >
      <Avatar class="size-4.5">
        <AvatarImage src="https://avatars.githubusercontent.com/u/20990824?v=4" alt="Nguyen Dinh Tu" />
        <AvatarFallback>TQ</AvatarFallback>
      </Avatar>
      <span>{{ siteLang === 'vi' ? 'Hỏi Tú Quét' : 'Ask Nguyen Dinh Tu' }}</span>
      <Badge variant="secondary" class="px-1.5 py-0 text-[10px]">AI</Badge>
    </Button>

    <!-- Chat Drawer Dialog -->
    <Card
      v-if="isOpen"
      :class="cn(
        'fixed bottom-[60px] md:bottom-20 left-3 right-3 md:left-auto md:right-6 py-0 gap-0 rounded-2xl shadow-2xl overflow-hidden transition-all duration-200 ease-out',
        isExpanded
          ? 'w-auto md:w-[580px] h-[calc(100dvh-75px)] md:h-[680px]'
          : 'w-auto md:w-[390px] h-[calc(100dvh-75px)] md:h-[530px] max-h-[580px]',
      )"
      role="dialog"
      :aria-label="siteLang === 'vi' ? 'Trợ lý AI Tú Quét' : 'Nguyen Dinh Tu AI Assistant'"
    >
      <!-- Dialog Header -->
      <CardHeader class="shrink-0 flex flex-row items-center justify-between px-4 py-3 border-b bg-muted/40 gap-2">
        <div class="flex items-center gap-2.5">
          <Avatar class="size-8 border">
            <AvatarImage src="https://avatars.githubusercontent.com/u/20990824?v=4" alt="Nguyen Dinh Tu" />
            <AvatarFallback>TQ</AvatarFallback>
          </Avatar>
          <div>
            <div class="text-[13px] font-semibold text-foreground tracking-tight flex items-center gap-1.5">
              <span>{{ siteLang === 'vi' ? 'Tú Quét AI' : 'Nguyen Dinh Tu AI' }}</span>
              <Badge variant="secondary" class="text-[10px] px-1.5 py-0 font-normal">
                {{ siteLang === 'vi' ? 'Trực tuyến' : 'Online' }}
              </Badge>
            </div>
            <div class="text-[11px] text-muted-foreground">
              {{ siteLang === 'vi' ? 'Hệ thống phân tán & Mức độ phù hợp' : 'Distributed systems & role fit' }}
            </div>
          </div>
        </div>

        <div class="flex items-center gap-1">
          <!-- Expand / Collapse button -->
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            :title="isExpanded ? (siteLang === 'vi' ? 'Thu gọn' : 'Collapse') : (siteLang === 'vi' ? 'Mở rộng' : 'Expand')"
            :aria-label="isExpanded ? (siteLang === 'vi' ? 'Thu gọn' : 'Collapse') : (siteLang === 'vi' ? 'Mở rộng' : 'Expand')"
            @click="isExpanded = !isExpanded"
          >
            <Minimize2 v-if="isExpanded" />
            <Maximize2 v-else />
          </Button>

          <!-- Close button -->
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            :title="siteLang === 'vi' ? 'Đóng' : 'Close'"
            :aria-label="siteLang === 'vi' ? 'Đóng' : 'Close'"
            @click="isOpen = false"
          >
            <X />
          </Button>
        </div>
      </CardHeader>

      <!-- Messages Body -->
      <div
        ref="chatBodyRef"
        class="flex-1 min-h-0 overflow-y-auto p-4 flex flex-col gap-3 text-[13px] leading-relaxed text-foreground"
      >
        <div
          v-for="(msg, idx) in messages"
          :key="idx"
          :class="cn(
            'max-w-[92%] p-3 rounded-xl text-[13px] leading-relaxed break-words',
            msg.role === 'user'
              ? 'self-end bg-primary text-primary-foreground'
              : 'self-start bg-muted text-foreground border',
          )"
        >
          <!-- eslint-disable-next-line vue/no-v-html -->
          <div v-html="formatCopilotMarkdown(msg.text)" />
        </div>
      </div>

      <!-- Quick Action Chips -->
      <div class="shrink-0 flex items-center gap-1.5 px-3 py-2 border-t bg-muted/30 overflow-x-auto no-scrollbar">
        <Button
          v-for="chip in chips"
          :key="chip.q"
          type="button"
          variant="outline"
          size="xs"
          class="shrink-0 rounded-full"
          @click="handleSend(chip.q)"
        >
          {{ chip.label }}
        </Button>
      </div>

      <!-- Input Footer -->
      <CardFooter class="shrink-0 flex items-center gap-2 p-3 border-t bg-card">
        <Input
          ref="inputRef"
          v-model="inputQuery"
          type="text"
          class="flex-1 text-[13px]"
          :placeholder="siteLang === 'vi' ? 'Đặt câu hỏi về Tú Quét...' : 'Ask a question about Nguyen Dinh Tu...'"
          @keydown.enter="handleSend()"
        />
        <Button
          type="button"
          size="sm"
          class="shrink-0"
          @click="handleSend()"
        >
          <span>{{ siteLang === 'vi' ? 'Gửi' : 'Send' }}</span>
          <SendHorizontal data-icon="inline-end" />
        </Button>
      </CardFooter>
    </Card>
  </div>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
