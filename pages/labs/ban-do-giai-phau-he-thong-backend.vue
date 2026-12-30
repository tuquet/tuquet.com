<script setup lang="ts">
import type { AnatomyKind, AsyncKind, BackendRuntime, CostKind } from '~/data/diagrams/backend-lab'
import { useHead } from '@unhead/vue'
import { Badge } from '~/components/ui/badge'
import { Button } from '~/components/ui/button'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '~/components/ui/tabs'
import {
  ANATOMY_SCENARIOS,
  backendAsyncNotes,
  backendAsyncSpecs,
  buildBackendFlowSpec,
  COST_SCENARIOS,
  GLOSSARY_ITEMS,
  STACK_ITEMS,
} from '~/data/diagrams/backend-lab'

useHead({
  title: 'Backend Lab — Bản đồ tương tác Request, Concurrency, Queue & Reliability · Nguyen Dinh Tu',
  meta: [
    { name: 'description', content: 'Phần lớn API chậm không phải do ngôn ngữ lập trình, mà do vòng lặp query, kết nối DB và cách ôm tải. Bản đồ gọn giúp đọc vị mọi hệ thống Backend.' },
    { name: 'robots', content: 'index, follow' },
    { property: 'og:title', content: 'Backend Lab — Bản đồ tương tác Request, Concurrency, Queue & Reliability · Nguyen Dinh Tu' },
    { property: 'og:image', content: 'https://tuquet.com/posts/ban-do-giai-phau-he-thong-backend/og.png' },
  ],
  link: [
    { rel: 'canonical', href: 'https://tuquet.com/labs/ban-do-giai-phau-he-thong-backend' },
  ],
})

const rt = ref<BackendRuntime>('java')
const flowSpec = computed(() => buildBackendFlowSpec(rt.value))

const anatKind = ref<AnatomyKind>('rest')
const activeAnat = computed(() => ANATOMY_SCENARIOS[anatKind.value])

const CONNS = [100, 1000, 10000, 25000, 50000]
const connIdx = ref(2)
const connCount = computed(() => CONNS[connIdx.value])
function fmtMB(mb: number) {
  return mb >= 1024 ? `${(mb / 1024).toFixed(1)} GB` : `${Math.round(mb)} MB`
}
const concModels = computed(() => {
  const n = connCount.value
  return [
    { name: 'Thread-per-Request', sub: 'Java/Spring cũ (-Xss1m)', mb: n * 1, note: n >= 10000 ? 'BÙM RAM stack + bão Context Switch!' : n >= 1000 ? 'Căng RAM & OS scheduler.' : 'Ổn ở tải nhỏ, dễ debug.' },
    { name: 'Event Loop (1 thread)', sub: 'Node.js / Nginx / Redis', mb: n * 0.006, note: 'Nhẹ I/O nhưng 1 vòng lặp CPU nặng làm lag mọi kết nối!' },
    { name: 'Goroutines / VThreads', sub: 'Go (~2–4KB) / Java 21', mb: n * 0.003, note: 'Điểm ngọt: viết code tuần tự dễ đọc mà ôm chục nghìn I/O.' },
    { name: 'Tokio Async (Rust)', sub: 'State machine (~1KB)', mb: n * 0.001, note: 'Nhẹ nhất, không GC pause — P99 phẳng cả ở tải cực cao.' },
  ]
})

const asyncKind = ref<AsyncKind>('sync')
const asyncSpec = computed(() => backendAsyncSpecs[asyncKind.value])
const asyncNote = computed(() => backendAsyncNotes[asyncKind.value])

const costKind = ref<CostKind>('crud')
const activeCost = computed(() => COST_SCENARIOS[costKind.value])
const runtimeCols: [BackendRuntime, string, string][] = [
  ['java', 'Java/Spring', 'bg-amber-500'],
  ['node', 'Node.js', 'bg-emerald-500'],
  ['go', 'Go', 'bg-sky-500'],
  ['rust', 'Rust/Axum', 'bg-rose-500'],
]
function costTag(v: number) {
  return v <= 25 ? 'Rất thấp' : v <= 50 ? 'Trung bình' : v <= 75 ? 'Cao' : 'Rất cao'
}

const stackCats = ['all', 'Protocol / API', 'Proxy / Gateway', 'Runtime', 'Cache / Broker', 'Auth / Security', 'Obs / Infra']
const stackCat = ref('all')
const stackSearch = ref('')
const filteredStack = computed(() => {
  const kw = stackSearch.value.trim().toLowerCase()
  return STACK_ITEMS.filter(d =>
    (stackCat.value === 'all' || d.cat === stackCat.value)
    && (!kw || `${d.name} ${d.cat} ${d.lang} ${d.mech} ${d.when}`.toLowerCase().includes(kw)),
  )
})

const glossCats = ['all', 'OS & Concurrency', 'Mạng & Protocol', 'Resilience & Data', 'Auth & Obs']
const glossCat = ref('all')
const glossSearch = ref('')
const filteredGloss = computed(() => {
  const kw = glossSearch.value.trim().toLowerCase()
  return GLOSSARY_ITEMS.filter(g =>
    (glossCat.value === 'all' || g.cat === glossCat.value)
    && (!kw || `${g.term} ${g.cat} ${g.analogy} ${g.tech} ${g.where} ${g.pitfall}`.toLowerCase().includes(kw)),
  )
})

const reliabilityItems = [
  { t: '1. Timeout Budget', d: 'Mọi I/O đều có deadline nhỏ dần: Gateway 3s → A 2s → B 800ms.' },
  { t: '2. Retry + Backoff + Jitter', d: 'Đợi tăng dần + ngẫu nhiên chống Thundering Herd; chỉ retry hàm idempotent.' },
  { t: '3. Circuit Breaker', d: 'Downstream lỗi liên tục → ngắt ngay (fail-fast) trả fallback.' },
  { t: '4. Idempotency Key', d: 'User bấm thanh toán 3 lần vẫn chỉ xử lý đúng 1 giao dịch.' },
  { t: '5. Transactional Outbox', d: 'Ghi DB + bảng outbox chung 1 transaction chống mất event Kafka.' },
  { t: '6. Rate Limit + Backpressure', d: 'Bounded queue + Token Bucket (429/503) chống OOM khi spike.' },
  { t: '7. Graceful Shutdown', d: 'Tắt Readiness trước → xử lý nốt request đang bay → rồi mới đóng DB pool.' },
]

const ioLayers = [
  { n: '1. Client / Mạng', h: 'DNS + TCP + TLS', d: '10–150 ms RTT · Keep-Alive / HTTP/2 bỏ handshake lặp' },
  { n: '2. Phần cứng', h: 'NIC (Card mạng)', d: 'DMA đẩy gói tin lên Ring Buffer → ngắt IRQ / NAPI' },
  { n: '3. Kernel OS', h: 'TCP/IP & Socket', d: 'Receive/Send Buffer · SYN / Accept queue có giới hạn' },
  { n: '4. Báo hiệu', h: 'epoll / io_uring', d: '1 thread theo dõi chục nghìn fd không cần poll mù' },
  { n: '5. User Space', h: 'App Runtime', d: 'Parse HTTP/JSON · Thread / Loop / Goroutine' },
  { n: '6. Hạ tầng đích', h: 'Pool → DB / Queue', d: 'Redis · Kafka · DB — nơi chiếm 80–95% latency' },
]
</script>

<template>
  <div class="max-w-5xl mx-auto space-y-6 pb-12">
    <header class="space-y-2 border-b pb-5">
      <div class="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <RouterLink to="/posts/ban-do-giai-phau-he-thong-backend" class="underline underline-offset-4 hover:text-foreground">
          ← Quay lại bài viết
        </RouterLink>
        <span>·</span>
        <RouterLink to="/posts" class="hover:text-foreground">Tất cả bài viết</RouterLink>
        <Badge variant="outline" class="font-mono ml-auto">Vue Flow Pilot · 7 tab</Badge>
      </div>
      <h1 class="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
        Hiểu bản chất mọi hệ thống Backend: Request · Concurrency · Async · Cost
      </h1>
      <p class="text-xs sm:text-sm text-muted-foreground leading-relaxed">
        Từ gói tin mạng → LB/Gateway → Thread/Event Loop → Cache/Queue/DB, so sánh runtime (Java, Node.js, Go, Rust) và từ điển 24 thuật ngữ kiểu giáo viên.
      </p>
    </header>

    <Tabs default-value="flow" class="space-y-4">
      <TabsList class="w-full justify-start overflow-x-auto h-auto flex-wrap sm:flex-nowrap p-1">
        <TabsTrigger value="flow" class="cursor-pointer">1. Request → Rẽ nhánh</TabsTrigger>
        <TabsTrigger value="anatomy" class="cursor-pointer">2. Anatomy 7 tầng</TabsTrigger>
        <TabsTrigger value="conc" class="cursor-pointer">3. Concurrency C10K</TabsTrigger>
        <TabsTrigger value="async" class="cursor-pointer">4. Async &amp; Reliability</TabsTrigger>
        <TabsTrigger value="cost" class="cursor-pointer">5. Cost 5 trục</TabsTrigger>
        <TabsTrigger value="map" class="cursor-pointer">6. Stack (18)</TabsTrigger>
        <TabsTrigger value="glossary" class="cursor-pointer">7. Thuật ngữ (24)</TabsTrigger>
      </TabsList>

      <!-- Tab 1: Request Branching (Vue Flow) -->
      <TabsContent value="flow" class="space-y-4">
        <div class="flex flex-wrap items-center gap-2 rounded-xl border bg-card px-4 py-3">
          <span class="text-xs font-medium text-muted-foreground mr-1">Runtime:</span>
          <Button
            v-for="item in [
              { id: 'java', label: 'Java / Spring (JVM)' },
              { id: 'node', label: 'Node.js / NestJS' },
              { id: 'go', label: 'Go / Gin' },
              { id: 'rust', label: 'Rust / Axum' },
            ]"
            :key="item.id"
            :variant="rt === item.id ? 'default' : 'outline'"
            size="xs"
            class="cursor-pointer"
            @click="rt = item.id as BackendRuntime"
          >
            {{ item.label }}
          </Button>
        </div>

        <FlowDiagram :key="rt" :spec="flowSpec" height-class="h-[460px]" />

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <article class="rounded-xl border bg-card p-3.5 space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <strong class="text-foreground">Java / Spring Boot</strong>
              <Badge variant="outline" class="font-mono text-[10px]">JVM</Badge>
            </div>
            <p class="text-muted-foreground">Thread Pool hoặc Virtual Threads (21+). Hệ transaction/Kafka chín, cần canh Heap/GC.</p>
          </article>
          <article class="rounded-xl border bg-card p-3.5 space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <strong class="text-foreground">Node.js / NestJS</strong>
              <Badge variant="outline" class="font-mono text-[10px]">V8</Badge>
            </div>
            <p class="text-muted-foreground">1-thread Event Loop cực nhẹ cho I/O. Một vòng lặp CPU nặng treo toàn bộ server.</p>
          </article>
          <article class="rounded-xl border bg-card p-3.5 space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <strong class="text-foreground">Go (Gin / Echo)</strong>
              <Badge variant="outline" class="font-mono text-[10px]">M:N</Badge>
            </div>
            <p class="text-muted-foreground">Goroutines ~2 KB/task, binary tĩnh, khởi động nhanh — cân bằng nhất cho API.</p>
          </article>
          <article class="rounded-xl border bg-card p-3.5 space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <strong class="text-foreground">Rust / Axum</strong>
              <Badge variant="outline" class="font-mono text-[10px]">Tokio</Badge>
            </div>
            <p class="text-muted-foreground">Async state machine, không GC pause, P99 phẳng nhất nhưng dev MVP lâu hơn.</p>
          </article>
        </div>
      </TabsContent>

      <!-- Tab 2: Anatomy 7 Layers -->
      <TabsContent value="anatomy" class="space-y-4">
        <div class="flex flex-wrap items-center gap-2 rounded-xl border bg-card px-4 py-3">
          <Button
            v-for="item in [
              { id: 'rest', label: 'REST chuẩn (1 DB query)' },
              { id: 'n1', label: 'Thảm họa N+1 (50×)' },
              { id: 'fast', label: 'Redis Pipeline + gRPC' },
              { id: 'event', label: 'Async Outbox + Kafka' },
            ]"
            :key="item.id"
            :variant="anatKind === item.id ? 'default' : 'outline'"
            size="xs"
            class="cursor-pointer"
            @click="anatKind = item.id as AnatomyKind"
          >
            {{ item.label }}
          </Button>
        </div>

        <div class="rounded-xl border bg-card p-4 sm:p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-base font-semibold text-foreground">{{ activeAnat.title }}</h2>
            <Badge variant="secondary" class="font-mono">Tổng: {{ activeAnat.total }}</Badge>
          </div>
          <div class="space-y-2.5">
            <div v-for="[name, ms, color] in activeAnat.steps" :key="name" class="rounded-lg border bg-muted/30 px-3 py-2.5 space-y-1.5">
              <div class="flex items-center justify-between text-xs">
                <span class="font-medium text-foreground">{{ name }}</span>
                <span class="font-mono font-semibold text-foreground">{{ ms }} ms</span>
              </div>
              <div class="h-2 w-full rounded-full bg-muted overflow-hidden">
                <div class="h-full rounded-full transition-all" :class="color" :style="{ width: `${Math.min(100, Math.max(2, (ms / activeAnat.max) * 100))}%` }" />
              </div>
            </div>
          </div>
          <p class="text-xs text-muted-foreground border-t pt-3 leading-relaxed">
            <strong class="text-foreground">Bài học cốt lõi:</strong> {{ activeAnat.note }}
          </p>
        </div>
      </TabsContent>

      <!-- Tab 3: Concurrency C10K -->
      <TabsContent value="conc" class="space-y-4">
        <div class="rounded-xl border bg-card p-4 sm:p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-base font-semibold text-foreground">Mô phỏng C10K: RAM stack/task ước tính</h2>
              <p class="text-xs text-muted-foreground">Chưa tính OS TCP buffer / TLS.</p>
            </div>
            <label class="flex items-center gap-3 text-xs">
              <span class="text-muted-foreground">Kết nối</span>
              <input v-model.number="connIdx" type="range" min="0" max="4" class="w-36 accent-primary cursor-pointer">
              <span class="font-mono font-bold text-foreground w-16 text-right">{{ connCount.toLocaleString('vi-VN') }}</span>
            </label>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <article v-for="m in concModels" :key="m.name" class="rounded-xl border bg-background p-3.5 space-y-1.5">
              <div class="text-sm font-semibold text-foreground">{{ m.name }}</div>
              <div class="text-[11px] text-muted-foreground">{{ m.sub }}</div>
              <div
                class="font-mono text-xl font-bold pt-1"
                :class="m.mb >= 4096 ? 'text-destructive' : m.mb >= 512 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'"
              >
                {{ fmtMB(m.mb) }}
              </div>
              <p class="text-[11px] text-muted-foreground border-t pt-2 leading-relaxed">{{ m.note }}</p>
            </article>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <article class="rounded-xl border bg-card p-4 space-y-2">
            <h3 class="font-semibold text-foreground">Kiểu cũ: Blocking (1 thread = 1 khách chờ)</h3>
            <p class="text-muted-foreground leading-relaxed">Mỗi thread chiếm ~1 MB stack; 95% thời gian ngồi chờ DB/mạng nhưng CPU vẫn phải đốt chu kỳ cho Context Switch.</p>
          </article>
          <article class="rounded-xl border bg-card p-4 space-y-2">
            <h3 class="font-semibold text-foreground">Kiểu mới: <code>epoll</code> / <code>io_uring</code> + Task nhẹ</h3>
            <p class="text-muted-foreground leading-relaxed">Kernel chỉ báo đúng socket sẵn dữ liệu cho 4–8 OS core, ôm hàng chục nghìn task chỉ vài KB/task.</p>
          </article>
        </div>
      </TabsContent>

      <!-- Tab 4: Async, Queue & Reliability (Vue Flow) -->
      <TabsContent value="async" class="space-y-4">
        <div class="flex flex-wrap items-center gap-2 rounded-xl border bg-card px-4 py-3">
          <Button
            v-for="item in [
              { id: 'sync', label: 'Sync HTTP/gRPC Chain' },
              { id: 'kafka', label: 'Apache Kafka (Log Stream)' },
              { id: 'rabbit', label: 'RabbitMQ (Smart Broker)' },
            ]"
            :key="item.id"
            :variant="asyncKind === item.id ? 'default' : 'outline'"
            size="xs"
            class="cursor-pointer"
            @click="asyncKind = item.id as AsyncKind"
          >
            {{ item.label }}
          </Button>
        </div>

        <FlowDiagram :key="asyncKind" :spec="asyncSpec" height-class="h-[280px]" compact />

        <div class="rounded-xl border bg-card px-4 py-3 text-xs text-muted-foreground leading-relaxed">
          {{ asyncNote }}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          <div v-for="r in reliabilityItems" :key="r.t" class="rounded-xl border bg-card p-3.5 space-y-1">
            <div class="font-semibold text-foreground">{{ r.t }}</div>
            <p class="text-muted-foreground leading-relaxed">{{ r.d }}</p>
          </div>
        </div>
      </TabsContent>

      <!-- Tab 5: Cost 5 Axis -->
      <TabsContent value="cost" class="space-y-4">
        <div class="flex flex-wrap items-center gap-2 rounded-xl border bg-card px-4 py-3">
          <Button
            v-for="item in [
              { id: 'crud', label: 'Enterprise CRUD' },
              { id: 'ws', label: 'Realtime WS C100K' },
              { id: 'cpu', label: 'CPU Heavy / Proxy' },
              { id: 'pipe', label: 'Kafka Pipeline' },
              { id: 'mvp', label: 'Startup MVP' },
            ]"
            :key="item.id"
            :variant="costKind === item.id ? 'default' : 'outline'"
            size="xs"
            class="cursor-pointer"
            @click="costKind = item.id as CostKind"
          >
            {{ item.label }}
          </Button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <article v-for="[metric, vals] in activeCost.m" :key="metric" class="rounded-xl border bg-card p-4 space-y-2.5">
            <h3 class="text-sm font-semibold text-foreground">{{ metric }}</h3>
            <div v-for="[key, label, barCls] in runtimeCols" :key="key" class="space-y-1 text-xs">
              <div class="flex items-center justify-between">
                <span class="font-medium text-foreground">{{ label }}</span>
                <span class="font-mono text-muted-foreground">{{ costTag(vals[key]) }}</span>
              </div>
              <div class="h-1.5 rounded-full bg-muted overflow-hidden">
                <div class="h-full rounded-full transition-all" :class="barCls" :style="{ width: `${vals[key]}%` }" />
              </div>
            </div>
          </article>
        </div>

        <div class="rounded-xl border-l-4 border-primary bg-card p-4 text-xs sm:text-sm text-foreground leading-relaxed">
          <strong>Chốt thực tế:</strong> {{ activeCost.t }}
        </div>
      </TabsContent>

      <!-- Tab 6: Stack 18 Items -->
      <TabsContent value="map" class="space-y-4">
        <div class="rounded-xl border bg-card p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-base font-semibold text-foreground">18 mảnh ghép cốt lõi của Backend hiện đại</h2>
            <input
              v-model="stackSearch"
              type="search"
              placeholder="Tìm Nginx, Kafka, Rust, gRPC..."
              class="rounded-md border bg-background px-3 py-1.5 text-xs w-full sm:w-64 outline-none focus:border-primary"
            >
          </div>
          <div class="flex flex-wrap gap-1.5">
            <Button
              v-for="cat in stackCats"
              :key="cat"
              :variant="stackCat === cat ? 'default' : 'outline'"
              size="xs"
              class="cursor-pointer"
              @click="stackCat = cat"
            >
              {{ cat === 'all' ? 'Tất cả (18)' : cat }}
            </Button>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-xs border-collapse">
              <thead>
                <tr class="border-b text-left text-muted-foreground">
                  <th class="py-2 pr-3 font-medium">Thành phần</th>
                  <th class="py-2 pr-3 font-medium">Lớp</th>
                  <th class="py-2 pr-3 font-medium">Ngôn ngữ / Chuẩn</th>
                  <th class="py-2 pr-3 font-medium">Cơ chế</th>
                  <th class="py-2 pr-3 font-medium">Dùng khi</th>
                  <th class="py-2 font-medium">Bẫy hay gặp</th>
                </tr>
              </thead>
              <tbody class="divide-y">
                <tr v-for="item in filteredStack" :key="item.name">
                  <td class="py-2 pr-3 font-semibold text-foreground whitespace-nowrap">{{ item.name }}</td>
                  <td class="py-2 pr-3"><Badge variant="outline" class="font-normal whitespace-nowrap">{{ item.cat }}</Badge></td>
                  <td class="py-2 pr-3 font-mono text-[11px] whitespace-nowrap">{{ item.lang }}</td>
                  <td class="py-2 pr-3 text-muted-foreground">{{ item.mech }}</td>
                  <td class="py-2 pr-3 text-muted-foreground">{{ item.when }}</td>
                  <td class="py-2 text-muted-foreground">{{ item.trap }}</td>
                </tr>
                <tr v-if="!filteredStack.length">
                  <td colspan="6" class="py-6 text-center text-muted-foreground">Không có mục nào khớp bộ lọc.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </TabsContent>

      <!-- Tab 7: Glossary 24 Terms -->
      <TabsContent value="glossary" class="space-y-4">
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-[11px]">
          <div v-for="layer in ioLayers" :key="layer.n" class="rounded-lg border bg-card p-2.5 space-y-1">
            <div class="font-mono text-[10px] text-muted-foreground uppercase">{{ layer.n }}</div>
            <div class="font-semibold text-foreground">{{ layer.h }}</div>
            <div class="text-muted-foreground leading-snug">{{ layer.d }}</div>
          </div>
        </div>

        <div class="rounded-xl border bg-card p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-base font-semibold text-foreground">Từ điển Backend (24 thuật ngữ kiểu giáo viên)</h2>
            <input
              v-model="glossSearch"
              type="search"
              placeholder="Tìm epoll, Outbox, Saga, JWT..."
              class="rounded-md border bg-background px-3 py-1.5 text-xs w-full sm:w-64 outline-none focus:border-primary"
            >
          </div>
          <div class="flex flex-wrap gap-1.5">
            <Button
              v-for="cat in glossCats"
              :key="cat"
              :variant="glossCat === cat ? 'default' : 'outline'"
              size="xs"
              class="cursor-pointer"
              @click="glossCat = cat"
            >
              {{ cat === 'all' ? 'Tất cả (24)' : cat }}
            </Button>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <article v-for="g in filteredGloss" :key="g.term" class="rounded-xl border bg-card p-4 space-y-1.5">
            <div class="flex items-start justify-between gap-2">
              <h3 class="text-sm font-semibold text-foreground">{{ g.term }}</h3>
              <Badge variant="outline" class="shrink-0 font-normal">{{ g.cat }}</Badge>
            </div>
            <p class="text-muted-foreground leading-relaxed"><strong class="text-foreground">Hiểu nôm na:</strong> {{ g.analogy }}</p>
            <p class="text-muted-foreground leading-relaxed"><strong class="text-foreground">Bản chất:</strong> {{ g.tech }}</p>
            <p class="text-muted-foreground leading-relaxed"><strong class="text-foreground">Gặp ở đâu:</strong> {{ g.where }}</p>
            <p class="text-amber-700 dark:text-amber-400 leading-relaxed pt-1 border-t"><strong>Mẹo / Lỗi hay gặp:</strong> {{ g.pitfall }}</p>
          </article>
        </div>
      </TabsContent>
    </Tabs>
  </div>
</template>
