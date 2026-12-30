<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { Check, Copy, FlaskConical } from '@lucide/vue'
import { Badge } from '~/components/ui/badge'
import { Button } from '~/components/ui/button'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '~/components/ui/tabs'
import {
  cypherV2Snippet,
  neo4jRiskItems,
  supportGraphSpec,
  systemDiagramSpec,
} from '~/data/diagrams/neo4j-ecommerce-support'
import { isDark } from '~/logics'

useHead({
  title: '[Preview] Neo4j Agentic GraphRAG · Risk-Hardened Architecture',
  meta: [
    { name: 'robots', content: 'noindex, nofollow' },
    { name: 'description', content: 'Bản xem trước nội bộ (unpublished) thử nghiệm @xyflow/vue + reka-ui Dialog cho blog tuquet.com.' },
  ],
})

const riskFilter = ref<'all' | 'sync' | 'perf' | 'ai' | 'ops'>('all')
const filteredRisks = computed(() =>
  neo4jRiskItems.filter(r => riskFilter.value === 'all' || r.cat === riskFilter.value),
)

const copiedCypher = ref(false)
async function copyCypher() {
  try {
    await navigator.clipboard.writeText(cypherV2Snippet)
    copiedCypher.value = true
    setTimeout(() => {
      copiedCypher.value = false
    }, 1500)
  }
  catch {
    // ignore clipboard errors
  }
}

const latencyRows = [
  { step: 'Hydration (Postgres PK / Cache)', p50: '15ms', p95: '45ms', note: 'Khách chưa link Zalo/SĐT → hỏi 1 câu chốt đơn' },
  { step: 'LLM Router nhỏ (structured JSON)', p50: '320ms', p95: '650ms', note: 'JSON lỗi → retry tối đa 1 lần hoặc fallback template' },
  { step: 'Batch Embedding + Vector/BM25', p50: '120ms', p95: '280ms', note: 'Batch tất cả cụm triệu chứng trong 1 HTTP call' },
  { step: 'Neo4j Read Replica (1 template)', p50: '25ms', p95: '80ms', note: 'Timeout cứng 300ms → Circuit Breaker về Postgres', danger: true },
  { step: 'Re-verify Postgres (Order/Policy PK)', p50: '5ms', p95: '15ms', note: 'Chặn CDC lag làm hứa sai chính sách vừa đổi' },
  { step: 'LLM tổng hợp (TTFT stream)', p50: '950ms', p95: '1.9s', note: 'Giới hạn token subgraph + streaming SSE cho khách' },
]
</script>

<template>
  <div class="max-w-5xl mx-auto space-y-6 pb-12">
    <!-- Unpublished Preview Banner -->
    <div class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed bg-muted/40 px-4 py-3 text-xs">
      <div class="flex flex-wrap items-center gap-2 min-w-0">
        <FlaskConical class="size-4 text-foreground shrink-0" />
        <Badge variant="secondary" class="font-mono">UNPUBLISHED PREVIEW · noindex</Badge>
        <span class="text-muted-foreground">
          Thử nghiệm <code class="font-mono">@xyflow/vue</code> + <code class="font-mono">Right Sheet</code> (click node, kéo thả block, hoặc bấm <strong>Phóng to</strong>)
        </span>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <Button variant="outline" size="xs" class="cursor-pointer" @click="isDark = !isDark">
          {{ isDark ? 'Giao diện: Tối' : 'Giao diện: Sáng' }}
        </Button>
        <RouterLink to="/posts" class="underline underline-offset-4 text-muted-foreground hover:text-foreground">
          ← /posts
        </RouterLink>
      </div>
    </div>

    <!-- Header -->
    <header class="space-y-2 border-b pb-5">
      <div class="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        Kiến trúc đề xuất v2 (Production-Hardened) · Tách đồ thị sang Neo4j
      </div>
      <h1 class="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
        Xử lý câu hỏi hỗ trợ “vu vơ” bằng Hybrid Neo4j &amp; 6 chốt chặn rủi ro
      </h1>
      <div class="flex flex-wrap gap-2 pt-1">
        <Badge variant="outline">Postgres = SSOT</Badge>
        <Badge variant="outline">Vector/BM25 = IDs</Badge>
        <Badge variant="default">Neo4j = Graph Traversal</Badge>
      </div>
    </header>

    <!-- Two-Path Step Flow -->
    <section class="rounded-xl border bg-card p-4 sm:p-5 space-y-4 shadow-sm">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h2 class="text-base font-semibold text-foreground">
          Luồng xử lý chỉ gồm 2 đường tách biệt
        </h2>
        <span class="text-xs font-mono text-muted-foreground">Dễ hiểu · Không bắt khách chờ việc ghi/học</span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 text-xs">
        <div class="lg:col-span-7 rounded-lg border bg-background p-3.5 space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="font-semibold text-foreground">1. Đường trả lời khách (Realtime)</span>
            <span class="font-mono font-medium text-emerald-600 dark:text-emerald-400">~1.4s p50</span>
          </div>
          <ol class="space-y-1.5 text-muted-foreground leading-relaxed list-none p-0 m-0">
            <li class="flex gap-2">
              <span class="font-mono font-semibold text-foreground shrink-0">1.</span>
              <span><strong class="text-foreground">Nhận tin + Neo danh tính (Postgres, ~15ms):</strong> Lấy <code class="font-mono">tenant_id</code> + <code class="font-mono">customer_id</code> tìm đơn gần nhất (365 ngày). <em>Thiếu SĐT hoặc trùng nhiều máy → hỏi 1 câu chốt đơn, dừng sớm.</em></span>
            </li>
            <li class="flex gap-2">
              <span class="font-mono font-semibold text-foreground shrink-0">2.</span>
              <span><strong class="text-foreground">Bóc triệu chứng (LLM Router nhỏ, ~320ms):</strong> Tách câu vu vơ thành mảng rời, vd <code class="font-mono">["rỉ nước ở đáy", "kêu rè rè"]</code>.</span>
            </li>
            <li class="flex gap-2">
              <span class="font-mono font-semibold text-foreground shrink-0">3.</span>
              <span><strong class="text-foreground">Tìm ID triệu chứng (Vector + BM25, ~120ms):</strong> Embed 1 lần cả mảng → trả top-K ID (<code class="font-mono">SYM-102</code>, <code class="font-mono">SYM-205</code>).</span>
            </li>
            <li class="flex gap-2">
              <span class="font-mono font-semibold text-foreground shrink-0">4.</span>
              <span><strong class="text-foreground">Kéo quan hệ nhiều tầng (Neo4j Read Replica, ~25ms):</strong> 1 template Cypher (timeout <code class="font-mono">300ms</code>): <code class="font-mono">Customer → Order → OrderItem → SKU/Batch → KnownIssue → Policy → STANDARD+VERIFIED</code>.</span>
            </li>
            <li class="flex gap-2">
              <span class="font-mono font-semibold text-foreground shrink-0">5.</span>
              <span><strong class="text-foreground">Kiểm tra lại + Lọc sạch (Guard, ~5ms):</strong> Re-verify PK Postgres; cắt <code class="font-mono">Supplier</code>, <code class="font-mono">defect_rate</code>, ca ngoại lệ voucher → chỉ giữ <code class="font-mono">CustomerView</code>.</span>
            </li>
            <li class="flex gap-2">
              <span class="font-mono font-semibold text-foreground shrink-0">6.</span>
              <span><strong class="text-foreground">Trả lời khách (LLM Streaming, ~950ms):</strong> Hướng dẫn kiểm tra 30s + đúng chính sách đổi trả + xin video 5s nếu cần.</span>
            </li>
          </ol>
        </div>

        <div class="lg:col-span-5 rounded-lg border bg-background p-3.5 space-y-2.5 flex flex-col justify-between">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="font-semibold text-foreground">2. Đường chạy nền (Async)</span>
              <span class="font-mono text-muted-foreground">0ms chặn chat</span>
            </div>
            <ul class="space-y-2 text-muted-foreground leading-relaxed list-none p-0 m-0">
              <li><strong class="text-foreground">• Ghi đơn / chính sách:</strong> Postgres → <code class="font-mono">outbox_events</code> → Worker sync kèm <code class="font-mono">version</code> + đối soát checksum đêm.</li>
              <li><strong class="text-foreground">• Học tiền lệ mới:</strong> Bot chỉ ghi <code class="font-mono">DRAFT</code> → duyệt thành <code class="font-mono">VERIFIED</code> + gắn nhãn <code class="font-mono">STANDARD</code> / <code class="font-mono">EXCEPTION</code>.</li>
              <li><strong class="text-foreground">• Cảnh báo Merchant:</strong> Dashboard nội bộ dùng <code class="font-mono">MerchantOpsView</code> gom lỗi theo <code class="font-mono">Batch → Supplier</code>.</li>
            </ul>
          </div>
          <div class="pt-2.5 border-t leading-relaxed text-foreground">
            <strong>Tóm 1 câu:</strong> Postgres chốt sự thật &amp; khóa danh tính → Vector chỉ lấy ID → Neo4j nối quan hệ (có timeout) → Guard lọc sạch trước khi LLM nói → Mọi việc ghi/học đẩy xuống nền.
          </div>
        </div>
      </div>
    </section>

    <!-- Main Interactive Tabs -->
    <Tabs default-value="system" class="space-y-4">
      <TabsList class="w-full justify-start overflow-x-auto h-auto flex-wrap sm:flex-nowrap p-1">
        <TabsTrigger value="system" class="cursor-pointer">1. Sơ đồ hệ thống (R1–R6)</TabsTrigger>
        <TabsTrigger value="graph" class="cursor-pointer">2. Data Model &amp; 5 bước</TabsTrigger>
        <TabsTrigger value="risks" class="cursor-pointer">3. Risk Register (8)</TabsTrigger>
        <TabsTrigger value="cypher" class="cursor-pointer">4. Cypher v2 &amp; Latency</TabsTrigger>
        <TabsTrigger value="rollout" class="cursor-pointer">5. Lộ trình 4 pha</TabsTrigger>
      </TabsList>

      <TabsContent value="system">
        <FlowDiagram :spec="systemDiagramSpec" height-class="h-[540px]" :allow-export-layout="true" />
      </TabsContent>

      <TabsContent value="graph">
        <FlowDiagram :spec="supportGraphSpec" height-class="h-[500px]" :allow-export-layout="true" />
      </TabsContent>

      <TabsContent value="risks" class="space-y-4">
        <div class="flex flex-wrap gap-2">
          <Button
            v-for="tab in [
              { id: 'all', label: 'Tất cả (8)' },
              { id: 'sync', label: 'Dữ liệu & Đồng bộ' },
              { id: 'perf', label: 'Hiệu năng Neo4j' },
              { id: 'ai', label: 'Bảo mật & AI' },
              { id: 'ops', label: 'Vận hành & Chi phí' },
            ]"
            :key="tab.id"
            :variant="riskFilter === tab.id ? 'default' : 'outline'"
            size="xs"
            class="cursor-pointer"
            @click="riskFilter = tab.id as typeof riskFilter"
          >
            {{ tab.label }}
          </Button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <article
            v-for="item in filteredRisks"
            :key="item.title"
            class="rounded-xl border bg-card p-4 space-y-2 shadow-sm"
          >
            <div class="flex items-start justify-between gap-2">
              <h3 class="text-sm font-semibold text-foreground">{{ item.title }}</h3>
              <Badge
                :variant="item.sev === 'CAO' ? 'destructive' : 'outline'"
                class="font-mono shrink-0"
              >
                {{ item.sev }}
              </Badge>
            </div>
            <p class="text-xs text-muted-foreground leading-relaxed">
              <strong class="text-foreground">Rủi ro:</strong> {{ item.why }}
            </p>
            <p class="text-xs text-muted-foreground leading-relaxed">
              <strong class="text-foreground">Bổ sung kiến trúc:</strong> {{ item.fix }}
            </p>
            <div class="pt-2 border-t text-xs font-mono text-emerald-600 dark:text-emerald-400">
              SLO / Alert: {{ item.metric }}
            </div>
          </article>
        </div>
      </TabsContent>

      <TabsContent value="cypher" class="space-y-4">
        <div class="rounded-xl border bg-card p-4 sm:p-5 space-y-3 shadow-sm">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="text-base font-semibold text-foreground">Cypher v2 (subquery cô lập, đúng grain :OrderItem, Dual View)</h3>
              <p class="text-xs text-muted-foreground">Nhận sẵn <code class="font-mono">$symptomIds</code> từ Vector+BM25 Engine — không quét vector trong JVM Neo4j.</p>
            </div>
            <Button variant="outline" size="xs" class="cursor-pointer" @click="copyCypher">
              <Check v-if="copiedCypher" class="size-3.5" />
              <Copy v-else class="size-3.5" />
              {{ copiedCypher ? 'Đã copy' : 'Copy Cypher' }}
            </Button>
          </div>
          <pre class="m-0 rounded-lg border bg-background p-4 text-xs font-mono leading-relaxed overflow-x-auto text-foreground">{{ cypherV2Snippet }}</pre>
        </div>

        <div class="rounded-xl border bg-card p-4 sm:p-5 space-y-3 shadow-sm overflow-x-auto">
          <h3 class="text-base font-semibold text-foreground">Ngân sách độ trễ thực tế (p50 vs p95)</h3>
          <table class="w-full text-xs border-collapse">
            <thead>
              <tr class="border-b text-left text-muted-foreground">
                <th class="py-2 pr-3 font-medium">Chặng xử lý</th>
                <th class="py-2 pr-3 font-medium">p50</th>
                <th class="py-2 pr-3 font-medium">p95</th>
                <th class="py-2 font-medium">Rủi ro làm chậm / Timeout guard</th>
              </tr>
            </thead>
            <tbody class="divide-y">
              <tr v-for="row in latencyRows" :key="row.step">
                <td class="py-2 pr-3 font-medium text-foreground">{{ row.step }}</td>
                <td class="py-2 pr-3 font-mono">{{ row.p50 }}</td>
                <td class="py-2 pr-3 font-mono">{{ row.p95 }}</td>
                <td class="py-2" :class="row.danger ? 'text-destructive' : 'text-muted-foreground'">{{ row.note }}</td>
              </tr>
              <tr class="font-semibold bg-muted/40">
                <td class="py-2 pr-3">Tổng (cùng region)</td>
                <td class="py-2 pr-3 font-mono text-emerald-600 dark:text-emerald-400">~1.4s</td>
                <td class="py-2 pr-3 font-mono text-amber-600 dark:text-amber-400">~3.0s</td>
                <td class="py-2 text-muted-foreground font-normal">Đặt Neo4j cùng region với App + Vector Engine!</td>
              </tr>
            </tbody>
          </table>
        </div>
      </TabsContent>

      <TabsContent value="rollout">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="rounded-xl border bg-card p-4 space-y-2 shadow-sm">
            <div class="text-xs font-mono text-muted-foreground">PHA 1 · TUẦN 1–2</div>
            <h3 class="text-base font-semibold text-foreground">Nền móng dữ liệu &amp; Đối soát</h3>
            <ul class="text-xs text-muted-foreground space-y-1.5 list-disc pl-4">
              <li>Chốt grain <code class="font-mono">:OrderItem → :Batch → :Supplier</code> và unique constraint có <code class="font-mono">tenant_id</code>.</li>
              <li>Bảng <code class="font-mono">outbox_events</code> trong Postgres + Sync Worker idempotent (<code class="font-mono">MERGE</code> + version guard).</li>
              <li>Script backfill + cron đối soát checksum đêm. Chưa nối khách hàng.</li>
            </ul>
            <div class="pt-2 border-t text-xs"><strong class="text-foreground">Exit Gate:</strong> Outbox lag p95 &lt; 5s, drift = 0 sau 7 ngày.</div>
          </div>

          <div class="rounded-xl border bg-card p-4 space-y-2 shadow-sm">
            <div class="text-xs font-mono text-muted-foreground">PHA 2 · TUẦN 3–4</div>
            <h3 class="text-base font-semibold text-foreground">Shadow Mode &amp; Merchant Ops trước</h3>
            <ul class="text-xs text-muted-foreground space-y-1.5 list-disc pl-4">
              <li>Mở multi-hop cho CS nội bộ / Merchant dashboard trước.</li>
              <li>Tách Read Replica; chạy <code class="font-mono">PROFILE</code> toàn bộ template Cypher diệt Cartesian product.</li>
              <li>Lưu bộ 100–200 câu hỏi vu vơ thật để chấm điểm match &amp; độ trễ.</li>
            </ul>
            <div class="pt-2 border-t text-xs"><strong class="text-foreground">Exit Gate:</strong> Neo4j p95 &lt; 80ms, 0 query chạm supernode.</div>
          </div>

          <div class="rounded-xl border bg-card p-4 space-y-2 shadow-sm">
            <div class="text-xs font-mono text-muted-foreground">PHA 3 · TUẦN 5–6</div>
            <h3 class="text-base font-semibold text-foreground">Canary khách hàng + Guardrails cứng</h3>
            <ul class="text-xs text-muted-foreground space-y-1.5 list-disc pl-4">
              <li>Bật Dual DTO Projection (<code class="font-mono">CustomerView</code>), Re-verify Gate và Circuit Breaker &gt;300ms.</li>
              <li>Test tự động chống lộ tên NCC, defect rate, exception voucher.</li>
              <li>Mở canary 10% → 50% → 100% traffic chat hỗ trợ.</li>
            </ul>
            <div class="pt-2 border-t text-xs"><strong class="text-foreground">Exit Gate:</strong> 0 sự cố rò tenant/nội bộ, fallback chạy khi kill thử Neo4j.</div>
          </div>

          <div class="rounded-xl border bg-card p-4 space-y-2 shadow-sm">
            <div class="text-xs font-mono text-muted-foreground">PHA 4 · SAU KHI ỔN ĐỊNH</div>
            <h3 class="text-base font-semibold text-foreground">Context Graph &amp; Bounded ReAct cho ca dị</h3>
            <ul class="text-xs text-muted-foreground space-y-1.5 list-disc pl-4">
              <li>Thu thập <code class="font-mono">DRAFT</code> ticket → CS Lead duyệt gắn nhãn <code class="font-mono">STANDARD</code> vs <code class="font-mono">EXCEPTION</code>.</li>
              <li>Chỉ mở Bounded ReAct (<code class="font-mono">max_steps = 3</code>) cho Merchant Ops điều tra sâu.</li>
              <li>Pattern ReAct lặp nhiều → đóng gói thành template Cypher tham số hóa mới.</li>
            </ul>
            <div class="pt-2 border-t text-xs"><strong class="text-foreground">Exit Gate:</strong> Backlog chờ duyệt &lt; 24h, tỉ lệ CS sửa câu trả lời bot giảm dần.</div>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  </div>
</template>
