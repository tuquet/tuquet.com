<script setup lang="ts">
import { Bell, BellOff, BellRing } from '@lucide/vue'
import { Button } from '~/components/ui/button'
import { siteLang } from '~/logics'

defineProps<{
  compact?: boolean
}>()

type PushState = 'hidden' | 'default' | 'loading' | 'subscribed' | 'denied' | 'ios-hint'

const apiUrl = (import.meta.env.VITE_PUSH_API_URL || '').replace(/\/+$/, '')
const vapidPublicKey = (import.meta.env.VITE_VAPID_PUBLIC_KEY || '').trim()

const state = ref<PushState>('hidden')
const errorText = ref('')

function isIosNonStandalone(): boolean {
  if (typeof navigator === 'undefined')
    return false
  const ua = navigator.userAgent || ''
  const isIos = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  const isStandalone = window.matchMedia?.('(display-mode: standalone)').matches
    || ('standalone' in navigator && Boolean((navigator as { standalone?: boolean }).standalone))
  return isIos && !isStandalone
}

function urlBase64ToUint8Array(base64String: string): Uint8Array<ArrayBuffer> {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const raw = atob(base64)
  const buffer = new ArrayBuffer(raw.length)
  const out = new Uint8Array(buffer)
  for (let i = 0; i < raw.length; i++)
    out[i] = raw.charCodeAt(i)
  return out
}

async function getReadyRegistration(): Promise<ServiceWorkerRegistration> {
  await navigator.serviceWorker.register('/sw.js', { scope: '/' })
  return navigator.serviceWorker.ready
}

async function syncState() {
  if (typeof window === 'undefined' || !apiUrl || !vapidPublicKey) {
    state.value = 'hidden'
    return
  }
  if (isIosNonStandalone()) {
    state.value = 'ios-hint'
    return
  }
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
    state.value = 'hidden'
    return
  }
  if (Notification.permission === 'denied') {
    state.value = 'denied'
    return
  }
  try {
    const reg = await navigator.serviceWorker.getRegistration('/sw.js')
      || await navigator.serviceWorker.getRegistration('/')
    const sub = await reg?.pushManager.getSubscription()
    state.value = sub ? 'subscribed' : 'default'
  }
  catch {
    state.value = 'default'
  }
}

async function toggleSubscription() {
  if (state.value === 'loading' || state.value === 'denied' || state.value === 'ios-hint')
    return
  errorText.value = ''

  if (state.value === 'subscribed') {
    state.value = 'loading'
    try {
      const reg = await getReadyRegistration()
      const sub = await reg.pushManager.getSubscription()
      if (sub) {
        await fetch(`${apiUrl}/unsubscribe`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ endpoint: sub.endpoint }),
        }).catch(() => undefined)
        await sub.unsubscribe()
      }
      state.value = 'default'
    }
    catch (err) {
      console.error('[web-push] unsubscribe failed', err)
      state.value = 'subscribed'
      errorText.value = siteLang.value === 'vi' ? 'Chưa tắt được, thử lại.' : 'Could not disable, retry.'
    }
    return
  }

  state.value = 'loading'
  try {
    const permission = await Notification.requestPermission()
    if (permission === 'denied') {
      state.value = 'denied'
      return
    }
    if (permission !== 'granted') {
      state.value = 'default'
      return
    }

    const reg = await getReadyRegistration()
    let sub = await reg.pushManager.getSubscription()
    if (!sub) {
      sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
      })
    }

    const subJson = sub.toJSON()
    const res = await fetch(`${apiUrl}/subscribe`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        endpoint: subJson.endpoint,
        keys: subJson.keys,
        lang: 'all',
      }),
    })
    if (!res.ok) {
      const data = await res.json().catch(() => null) as { error?: string } | null
      const serverError = typeof data?.error === 'string' ? data.error : ''
      throw new Error(serverError ? `HTTP ${res.status}: ${serverError}` : `HTTP ${res.status}`)
    }

    state.value = 'subscribed'
  }
  catch (err) {
    console.error('[web-push] subscribe failed', err)
    state.value = 'default'
    errorText.value = siteLang.value === 'vi' ? 'Không bật được thông báo, thử lại sau.' : 'Could not enable notifications.'
  }
}

onMounted(() => {
  void syncState()
})

const buttonLabel = computed(() => {
  if (state.value === 'loading')
    return siteLang.value === 'vi' ? 'Đang xử lý...' : 'Working...'
  if (state.value === 'subscribed')
    return siteLang.value === 'vi' ? 'Đang bật thông báo' : 'Notifications on'
  return siteLang.value === 'vi' ? 'Bật thông báo' : 'Notify new posts'
})
</script>

<template>
  <div v-if="state !== 'hidden'" class="inline-flex flex-wrap items-center gap-2">
    <Button
      v-if="state === 'default' || state === 'loading' || state === 'subscribed'"
      variant="outline"
      :size="compact ? 'xs' : 'sm'"
      :disabled="state === 'loading'"
      class="font-normal text-[12px] h-7 px-2.5 gap-1.5 border-border/80 text-muted-foreground hover:text-foreground"
      @click="toggleSubscription"
    >
      <BellRing v-if="state === 'subscribed'" class="size-3.5 text-foreground" aria-hidden="true" />
      <Bell v-else class="size-3.5" aria-hidden="true" />
      <span>{{ buttonLabel }}</span>
    </Button>

    <span
      v-else-if="state === 'denied'"
      class="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground"
    >
      <BellOff class="size-3.5" aria-hidden="true" />
      <span>{{ siteLang === 'vi' ? 'Đã chặn thông báo trong trình duyệt' : 'Notifications blocked in browser' }}</span>
    </span>

    <span
      v-else-if="state === 'ios-hint'"
      class="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground"
    >
      <Bell class="size-3.5" aria-hidden="true" />
      <span>{{ siteLang === 'vi' ? 'Thêm vào màn hình chính để nhận thông báo' : 'Add to Home Screen to enable alerts' }}</span>
    </span>

    <span v-if="errorText" class="text-[12px] text-destructive">
      {{ errorText }}
    </span>
  </div>
</template>
