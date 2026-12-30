import type { FlowDiagramSpec, FlowTone } from '~/types/flow-diagram'

export type BackendRuntime = 'java' | 'node' | 'go' | 'rust'
export type AsyncKind = 'sync' | 'kafka' | 'rabbit'
export type AnatomyKind = 'rest' | 'n1' | 'fast' | 'event'
export type CostKind = 'crud' | 'ws' | 'cpu' | 'pipe' | 'mvp'

const FLOW_RUNTIME_META: Record<BackendRuntime, {
  title: string
  badge: string
  tone: FlowTone
  gateLabel: string
  gateSub: string
  gateInfo: string
}> = {
  java: {
    title: 'Java / Spring Boot (JVM): Thread Pool / Virtual Threads (21+)',
    badge: 'JVM · GC + Tomcat/Netty',
    tone: 'warning',
    gateLabel: 'Thread Pool / Loom',
    gateSub: 'Virtual Thread ~2KB',
    gateInfo: 'Với Tomcat cũ: mỗi request chiếm 1 OS thread ~1MB (dễ cạn pool nếu downstream chậm). Bật Virtual Threads (Java 21+) cho phép ôm chục nghìn I/O chờ nhẹ nhàng.',
  },
  node: {
    title: 'Node.js / NestJS (V8 + libuv): Single-thread Event Loop',
    badge: 'epoll / kqueue + Worker 4',
    tone: 'primary',
    gateLabel: 'Event Loop (1 thread)',
    gateSub: 'epoll / libuv',
    gateInfo: 'Cực nhẹ cho I/O API/WebSocket vì không tốn context switch. BẪY CHẾT NGƯỜI: parse JSON cực lớn hoặc vòng lặp CPU nặng trên luồng chính sẽ đứng hình mọi user!',
  },
  go: {
    title: 'Go / Gin / Echo: Goroutines M:N Scheduler',
    badge: 'Binary tĩnh · ~2KB/task',
    tone: 'success',
    gateLabel: 'Go Scheduler (M:N)',
    gateSub: 'Goroutine (~2KB)',
    gateInfo: 'Mỗi request tạo 1 Goroutine nhẹ (~2KB). Khi chờ DB/HTTP, Go netpoller tự nhường OS thread cho goroutine khác — viết code đồng bộ dễ đọc mà hiệu năng cao!',
  },
  rust: {
    title: 'Rust / Axum (Tokio): Async State Machine không GC',
    badge: 'Work-Stealing · Zero GC',
    tone: 'info',
    gateLabel: 'Tokio Runtime',
    gateSub: 'Future (~vài trăm B)',
    gateInfo: 'Không có GC pause, memory footprint nhỏ nhất. Mỗi task async được compiler biến thành state machine tí hon. Phù hợp nhất cho gateway/proxy/realtime chịu tải cao.',
  },
}

export function buildBackendFlowSpec(rt: BackendRuntime): FlowDiagramSpec {
  const m = FLOW_RUNTIME_META[rt]
  return {
    id: `backend-lab-flow-${rt}`,
    title: m.title,
    subtitle: m.badge,
    lenses: [
      { id: 'all', label: 'Cả 3 nhánh' },
      { id: 'fast', label: 'Fast (Cache HIT)' },
      { id: 'async', label: 'Async (Queue/Broker)' },
      { id: 'cold', label: 'Cold (DB + Downstream)' },
    ],
    nodes: [
      { id: 'c', label: 'Client → TLS', subtitle: 'LB / Gateway', icon: 'shield', tone: 'info', tags: ['fast', 'async', 'cold'], x: 16, y: 160, width: 176, height: 82, role: 'DNS → TLS Termination → L7 Load Balancer / API Gateway kiểm tra Auth JWT, Rate Limit (Token Bucket) trước khi vào app.' },
      { id: 'g', label: m.gateLabel, subtitle: m.gateSub, icon: 'gateway', tone: m.tone, tags: ['fast', 'async', 'cold'], x: 256, y: 160, width: 204, height: 82, role: m.gateInfo },
      { id: 'fast', label: 'Local / Redis HIT', subtitle: 'Trả thẳng < 2–5 ms', icon: 'case', tone: 'success', tags: ['fast'], x: 544, y: 24, width: 212, height: 82, role: 'L1 cache in-process hoặc Redis Cache-Aside HIT. Không chạm đĩa DB, giải phóng worker/task cực nhanh.' },
      { id: 'async', label: 'Queue / Outbox', subtitle: 'Trả 202 Accepted', icon: 'queue', tone: 'warning', tags: ['async'], x: 544, y: 160, width: 212, height: 82, role: 'Việc chậm (email, PDF, AI, đồng bộ OLAP) tách ra Kafka/RabbitMQ. Nhớ ghi Outbox chung transaction DB chống mất event!' },
      { id: 'cold', label: 'Conn Pool → DB', subtitle: '+ External HTTP', icon: 'db', tone: 'danger', tags: ['cold'], x: 544, y: 296, width: 212, height: 82, role: 'Bắt buộc đi qua Connection Pool có giới hạn (10–30 conn/pod) + Timeout + Circuit Breaker chống 1 service chậm treo cả cụm.' },
      { id: 'ser', label: 'Serialize', subtitle: 'JSON / Protobuf · OTel', icon: 'ops', tone: m.tone, tags: ['fast', 'async', 'cold'], x: 832, y: 160, width: 196, height: 82, role: 'Đóng gói response, gắn header trace_id để tra Jaeger/Tempo, ghi log structured + metric RED (Rate/Error/Duration).' },
      { id: 'out', label: 'HTTP 200 / 202', subtitle: 'Send Buffer', icon: 'chat', tone: 'success', tags: ['fast', 'async', 'cold'], x: 1088, y: 160, width: 176, height: 82, role: 'Ghi vào socket Send Buffer → kernel TCP đẩy qua card mạng về Client.' },
    ],
    edges: [
      { id: 'e1', source: 'c', target: 'g', label: 'Route L7', tags: ['fast', 'async', 'cold'] },
      { id: 'e2', source: 'g', target: 'fast', label: 'Cache HIT', sourceHandle: 'r-top', targetHandle: 'l', tags: ['fast'] },
      { id: 'e3', source: 'g', target: 'async', label: 'Tách việc', tone: 'warning', tags: ['async'] },
      { id: 'e4', source: 'g', target: 'cold', label: 'MISS / DB', sourceHandle: 'r-bottom', targetHandle: 'l', tone: 'danger', tags: ['cold'] },
      { id: 'e5', source: 'fast', target: 'ser', label: 'Response', targetHandle: 'l-top', tags: ['fast'] },
      { id: 'e6', source: 'async', target: 'ser', label: 'ACK broker', tone: 'warning', tags: ['async'] },
      { id: 'e7', source: 'cold', target: 'ser', label: 'Commit/Read', targetHandle: 'l-bottom', tone: 'danger', tags: ['cold'] },
      { id: 'e8', source: 'ser', target: 'out', label: 'Flush', tags: ['fast', 'async', 'cold'] },
    ],
  }
}

export const backendAsyncSpecs: Record<AsyncKind, FlowDiagramSpec> = {
  sync: {
    id: 'backend-lab-async-sync',
    title: 'Sync HTTP/gRPC Chain (dễ dính cascading failure)',
    nodes: [
      { id: 's1', label: 'Client', subtitle: 'Gọi POST /order', icon: 'user', tone: 'secondary', x: 16, y: 48, width: 184, height: 82, role: 'Chờ suốt toàn bộ chuỗi A → B → C!' },
      { id: 's2', label: 'Service A', subtitle: 'Giữ thread mở', icon: 'gateway', tone: 'warning', x: 248, y: 48, width: 184, height: 82, role: 'Đứng chờ Service B phản hồi.' },
      { id: 's3', label: 'Service B', subtitle: 'Giữ thread mở', icon: 'gateway', tone: 'warning', x: 480, y: 48, width: 184, height: 82, role: 'Đứng chờ Service C phản hồi.' },
      { id: 's4', label: 'Service C', subtitle: 'Mail/AI/Bank 3–10s', icon: 'issue', tone: 'danger', x: 712, y: 48, width: 192, height: 82, role: 'Điểm nghẽn chậm kéo kẹt toàn bộ thread pool phía trước.' },
      { id: 's5', label: 'Sập dây chuyền', subtitle: 'Hết pool → 504', icon: 'block', tone: 'danger', x: 952, y: 48, width: 184, height: 82, role: 'Chỉ cần 1 service cuối chậm là toàn bộ hệ thống lỗi 504.' },
    ],
    edges: [
      { id: 'e1', source: 's1', target: 's2', tone: 'danger' },
      { id: 'e2', source: 's2', target: 's3', tone: 'danger' },
      { id: 'e3', source: 's3', target: 's4', tone: 'danger' },
      { id: 'e4', source: 's4', target: 's5', tone: 'danger' },
    ],
  },
  kafka: {
    id: 'backend-lab-async-kafka',
    title: 'Apache Kafka (append-only Log Stream + replay)',
    nodes: [
      { id: 'k1', label: 'Producer', subtitle: 'Order + Outbox', icon: 'order', tone: 'info', x: 16, y: 48, width: 184, height: 82, role: 'Ghi Order và bảng outbox rồi đẩy vào Kafka.' },
      { id: 'k2', label: 'Partition Log', subtitle: 'Giữ 7–30 ngày', icon: 'queue', tone: 'primary', x: 248, y: 48, width: 184, height: 82, role: 'Ghi tuần tự đĩa, né Heap bằng OS PageCache + sendfile.' },
      { id: 'k3', label: 'Group: Billing', subtitle: 'Đọc Offset riêng', icon: 'case', tone: 'success', x: 480, y: 16, width: 184, height: 76, role: 'Trừ tiền độc lập theo offset riêng.' },
      { id: 'k4', label: 'Group: OLAP', subtitle: 'Batch sang Doris', icon: 'ops', tone: 'info', x: 480, y: 112, width: 184, height: 76, role: 'Đồng bộ báo cáo mà không chặn luồng chính.' },
      { id: 'k5', label: 'Group: Replay', subtitle: 'Tua lại Offset', icon: 'sync', tone: 'warning', x: 712, y: 48, width: 184, height: 82, role: 'Sửa bug xong có thể tua lại offset để đọc lại lịch sử.' },
    ],
    edges: [
      { id: 'e1', source: 'k1', target: 'k2' },
      { id: 'e2', source: 'k2', target: 'k3', sourceHandle: 'r-top', targetHandle: 'l' },
      { id: 'e3', source: 'k2', target: 'k4', sourceHandle: 'r-bottom', targetHandle: 'l' },
      { id: 'e4', source: 'k3', target: 'k5', dashed: true },
    ],
  },
  rabbit: {
    id: 'backend-lab-async-rabbit',
    title: 'RabbitMQ (Smart Broker + ACK/NACK + DLQ)',
    nodes: [
      { id: 'r1', label: 'Producer', subtitle: 'Job email / PDF', icon: 'item', tone: 'info', x: 16, y: 48, width: 184, height: 82, role: 'Gửi task vào Exchange.' },
      { id: 'r2', label: 'Exchange', subtitle: 'Direct/Topic/Fanout', icon: 'gateway', tone: 'warning', x: 248, y: 48, width: 192, height: 82, role: 'Định tuyến linh hoạt theo routing key vào đúng queue.' },
      { id: 'r3', label: 'Queue', subtitle: 'Bounded depth', icon: 'queue', tone: 'primary', x: 488, y: 48, width: 180, height: 82, role: 'Giữ việc chờ worker rảnh; nhớ giới hạn độ dài.' },
      { id: 'r4', label: 'Worker + ACK', subtitle: 'Xong mới xóa', icon: 'sync', tone: 'success', x: 716, y: 48, width: 184, height: 82, role: 'Báo ACK khi xử lý thành công, lỗi thì retry.' },
      { id: 'r5', label: 'DLQ', subtitle: 'Retry N lần fail', icon: 'issue', tone: 'danger', x: 948, y: 48, width: 176, height: 82, role: 'Dead Letter Queue giữ message lỗi để điều tra riêng.' },
    ],
    edges: [
      { id: 'e1', source: 'r1', target: 'r2' },
      { id: 'e2', source: 'r2', target: 'r3' },
      { id: 'e3', source: 'r3', target: 'r4' },
      { id: 'e4', source: 'r4', target: 'r5', label: 'N fail', dashed: true, tone: 'danger' },
    ],
  },
}

export const backendAsyncNotes: Record<AsyncKind, string> = {
  sync: 'Chuỗi đồng bộ A → B → C → D: độ trễ cộng dồn, chỉ cần service D chậm 5s là cả chuỗi kẹt hết thread pool (Cascading Failure). Chỉ dùng khi bắt buộc cần kết quả ngay.',
  kafka: 'Apache Kafka (Java/Scala nhưng né Heap bằng OS PageCache + sendfile!): ghi nối append-only theo Partition. Nhiều Consumer Group độc lập tự đọc theo Offset — REPLAY lại dữ liệu cũ thoải mái!',
  rabbit: 'RabbitMQ (Erlang/BEAM): Broker thông minh. Exchange định tuyến linh hoạt (Direct/Topic/Fanout) vào từng Queue. Worker xong mới ACK — lỗi đẩy sang Retry Queue rồi Dead Letter Queue (DLQ) để điều tra.',
}

export const ANATOMY_SCENARIOS: Record<AnatomyKind, { title: string, total: string, max: number, note: string, steps: [string, number, string][] }> = {
  rest: {
    title: 'REST JSON chuẩn (TLS Keep-Alive + 1 câu SQL có index)',
    total: '~38 ms',
    max: 40,
    note: 'Code logic của bạn chỉ chiếm ~1 ms! Thời gian chủ yếu là mạng Client↔Server (16 ms) và DB round-trip (14 ms).',
    steps: [
      ['1. TLS + LB / Gateway (Keep-Alive)', 8, 'bg-sky-500'],
      ['2. Auth JWT + Rate Limit', 2, 'bg-emerald-500'],
      ['3. Deserialize JSON + Validate', 1, 'bg-indigo-500'],
      ['4. Business Logic (CPU)', 1, 'bg-teal-500'],
      ['5. DB Query (Conn Pool, có index)', 14, 'bg-amber-500'],
      ['6. Serialize JSON', 1, 'bg-indigo-500'],
      ['7. Network Return về Client', 11, 'bg-sky-500'],
    ],
  },
  n1: {
    title: 'Thảm họa N+1 Query (1 lấy list + 50 query lẻ trong vòng lặp!)',
    total: '~340 ms (chậm 9×!)',
    max: 305,
    note: 'Code vẫn chạy 1 ms! Nhưng ORM lazy-load bắn 50 round-trip nối tiếp xuống DB. Sửa bằng JOIN / WHERE IN gom 1 query.',
    steps: [
      ['1. TLS + LB / Gateway', 8, 'bg-sky-500'],
      ['2. Auth JWT + Rate Limit', 2, 'bg-emerald-500'],
      ['3. Deserialize JSON', 1, 'bg-indigo-500'],
      ['4. Business Logic', 2, 'bg-teal-500'],
      ['5. DB: 1 + 50 queries (N+1!)', 305, 'bg-rose-500'],
      ['6. Serialize JSON lớn', 11, 'bg-amber-500'],
      ['7. Network Return', 11, 'bg-sky-500'],
    ],
  },
  fast: {
    title: 'Nội bộ Service-to-Service: gRPC Protobuf + Redis Pipeline',
    total: '~5.5 ms',
    max: 10,
    note: 'Bỏ TLS ngoài internet (mTLS keep-alive nội bộ), Protobuf siêu gọn, Redis Pipeline gom 10 lệnh thành 1 round-trip.',
    steps: [
      ['1. Internal LB (HTTP/2 mux)', 0.6, 'bg-sky-500'],
      ['2. Service Auth / mTLS', 0.4, 'bg-emerald-500'],
      ['3. Decode Protobuf', 0.2, 'bg-indigo-500'],
      ['4. Business Logic', 0.5, 'bg-teal-500'],
      ['5. Redis Pipeline (1 RTT)', 2.8, 'bg-violet-500'],
      ['6. Encode Protobuf', 0.2, 'bg-indigo-500'],
      ['7. Network Return LAN', 0.8, 'bg-sky-500'],
    ],
  },
  event: {
    title: 'Ghi đơn hàng kiểu chịu tải cao: DB + Outbox → trả 202 ngay',
    total: '~24 ms (tách gửi mail/AI)',
    max: 30,
    note: 'Thay vì bắt user đứng chờ gửi email (800 ms) + gọi AI/payment sync (2 s), ghi DB + outbox trong 1 TX rồi trả kết quả ngay!',
    steps: [
      ['1. TLS + LB / Gateway', 8, 'bg-sky-500'],
      ['2. Auth + Idempotency Key', 2, 'bg-emerald-500'],
      ['3. Deserialize JSON', 1, 'bg-indigo-500'],
      ['4. Validate đơn hàng', 1, 'bg-teal-500'],
      ['5. DB TX: orders + outbox', 7, 'bg-amber-500'],
      ['6. Serialize 202 Accepted', 0.5, 'bg-indigo-500'],
      ['7. Network Return (job chạy sau!)', 4.5, 'bg-sky-500'],
    ],
  },
}

export const COST_SCENARIOS: Record<CostKind, { t: string, m: [string, Record<BackendRuntime, number>][] }> = {
  crud: {
    t: 'CRUD Enterprise (nhiều rule nghiệp vụ, RBAC, transaction, Kafka): Java/Spring Boot và Go dẫn đầu về độ chín và an toàn team lớn. Rust/Node vẫn chạy tốt nhưng khác điểm mạnh.',
    m: [['RAM Footprint', { rust: 12, go: 28, node: 48, java: 78 }], ['CPU Efficiency', { rust: 14, go: 26, node: 58, java: 42 }], ['P99 Tail Latency', { rust: 12, go: 26, node: 52, java: 48 }], ['Dev Speed / Libs', { java: 22, node: 20, go: 32, rust: 70 }], ['Startup / Image', { rust: 14, go: 20, node: 38, java: 74 }]],
  },
  ws: {
    t: 'Realtime WebSocket 100K kết nối đồng thời: Rust (Tokio) & Go (Goroutines) cực tiết kiệm RAM/conn. Node.js ổn nếu nhẹ CPU. Java nên bật Netty hoặc Virtual Threads (21+).',
    m: [['RAM / 100K conn', { rust: 15, go: 28, node: 40, java: 68 }], ['CPU / msg broadcast', { rust: 12, go: 28, node: 55, java: 46 }], ['P99 Tail Latency', { rust: 10, go: 24, node: 62, java: 50 }], ['Dev Speed', { node: 22, go: 26, java: 38, rust: 68 }], ['Rủi ro bị block CPU', { rust: 12, go: 18, java: 22, node: 90 }]],
  },
  cpu: {
    t: 'Reverse Proxy / Crypto / Xử lý ảnh-video / Parser nặng: Rust/C++ thắng tuyệt đối. Node.js dính tử huyệt single-thread blocking — phải đẩy sang Worker/Rust/Go.',
    m: [['RAM Footprint', { rust: 14, go: 34, node: 62, java: 72 }], ['CPU Throughput', { rust: 12, go: 32, node: 78, java: 42 }], ['P99 Tail Latency', { rust: 12, go: 30, node: 88, java: 54 }], ['Dev Speed', { go: 30, rust: 64, java: 38, node: 48 }], ['GC Pause Risk', { rust: 5, go: 28, node: 58, java: 62 }]],
  },
  pipe: {
    t: 'Pipeline xử lý triệu event Kafka / ETL: Java (Kafka/Flink/Spring chín nhất), Go và Rust (rẻ cloud gấp nhiều lần). Chọn theo kỹ năng team & số lượng connector sẵn có.',
    m: [['RAM Footprint', { rust: 15, go: 30, node: 60, java: 80 }], ['CPU / msg', { rust: 14, go: 28, node: 68, java: 42 }], ['P99 Spike', { rust: 12, go: 26, node: 72, java: 58 }], ['Ecosystem Connector', { java: 16, go: 38, node: 45, rust: 56 }], ['Cloud $/TPS', { rust: 15, go: 28, node: 64, java: 52 }]],
  },
  mvp: {
    t: 'Startup ship sản phẩm MVP nhanh nhất (đặc biệt team Fullstack TS): Node.js/NestJS/Fastify hoặc Go ăn điểm mạnh. Đừng premature-optimize bằng Rust khi chưa có PMF!',
    m: [['Thời gian ra MVP', { node: 16, go: 28, java: 44, rust: 78 }], ['Tuyển nhân sự dễ', { node: 18, java: 22, go: 40, rust: 78 }], ['RAM cơ bản', { rust: 12, go: 26, node: 46, java: 74 }], ['Chi phí debug sớm', { node: 28, go: 26, java: 34, rust: 62 }], ['Chịu tải giai đoạn sau', { rust: 10, go: 22, java: 26, node: 44 }]],
  },
}

export const STACK_ITEMS = [
  { name: 'REST / HTTP/1.1 & HTTP/2', cat: 'Protocol / API', lang: 'JSON · OpenAPI', mech: 'Request/response, Keep-Alive, HTTP/2 multiplex', when: 'API public, web/mobile client', trap: 'N+1 query, offset pagination sâu' },
  { name: 'gRPC / Protobuf', cat: 'Protocol / API', lang: 'Binary · HTTP/2', mech: 'Schema chặt, stream 2 chiều, decode cực nhanh', when: 'Service-to-service nội bộ tải cao', trap: 'Khó debug trực tiếp bằng curl/browser' },
  { name: 'WebSocket / SSE', cat: 'Protocol / API', lang: 'TCP Upgrade / HTTP', mech: 'Push realtime 2 chiều (WS) / 1 chiều (SSE)', when: 'Chat, live dashboard, token streaming AI', trap: 'Stateful conn; cần sticky/Redis PubSub' },
  { name: 'Nginx / OpenResty', cat: 'Proxy / Gateway', lang: 'C (epoll)', mech: 'Reverse proxy L7, TLS, static, cache', when: 'Đầu vào chuẩn cho hầu hết VPS/server', trap: 'Default limit worker_connections quá thấp' },
  { name: 'Envoy / Traefik / Cloudflare', cat: 'Proxy / Gateway', lang: 'C++ / Go / Rust', mech: 'Dynamic routing, mTLS, retry, rate limit, WAF', when: 'K8s ingress, Service Mesh, edge global', trap: 'Cấu hình retry chồng tầng gây bão tải' },
  { name: 'Spring Boot (Java 21+)', cat: 'Runtime', lang: 'Java / Kotlin (JVM)', mech: 'DI, Security, TX, Virtual Threads (Loom)', when: 'Hệ nghiệp vụ lớn, banking, enterprise', trap: 'Heap sai hoặc quên timeout HTTP client' },
  { name: 'Node.js / NestJS / Fastify', cat: 'Runtime', lang: 'TS/JS (V8 + libuv)', mech: '1-thread Event Loop non-blocking I/O', when: 'API BFF, MVP nhanh, chung type FE', trap: 'CPU-bound block toàn bộ người dùng' },
  { name: 'Go (Gin / Echo / Fiber)', cat: 'Runtime', lang: 'Go (Goroutine)', mech: 'M:N scheduler nhẹ, binary tĩnh', when: 'Microservice, gateway, CLI, cloud infra', trap: 'Leak goroutine khi quên đóng context' },
  { name: 'Rust (Axum / Actix)', cat: 'Runtime', lang: 'Rust (Tokio)', mech: 'Zero-GC async state machine, an toàn bộ nhớ', when: 'Edge/proxy, high-QPS, tối ưu cloud cost', trap: 'Dùng cho MVP vội gây chậm tiến độ' },
  { name: 'Redis', cat: 'Cache / Broker', lang: 'C (jemalloc)', mech: 'In-memory dict/zset/Lua, single-thread', when: 'Cache, rate limit, session, lock, queue nhẹ', trap: 'KEYS *, hot key, stampede khi hết TTL' },
  { name: 'Apache Kafka', cat: 'Cache / Broker', lang: 'Java/Scala (OS Cache)', mech: 'Commit log partition, offset, replay, sendfile', when: 'Event streaming, CDC, đệm batch lớn', trap: 'Quá nhiều partition nhỏ, consumer lag' },
  { name: 'RabbitMQ', cat: 'Cache / Broker', lang: 'Erlang (BEAM)', mech: 'Exchange/Queue routing, ACK/NACK, DLQ', when: 'Task queue, retry linh hoạt, SLA từng job', trap: 'Nhồi triệu message dài hạn thay vì Kafka' },
  { name: 'Debezium (CDC)', cat: 'Cache / Broker', lang: 'Java (Kafka Connect)', mech: 'Đọc binlog/WAL DB đẩy thành stream Kafka', when: 'Đồng bộ MySQL/PG → Doris/ES/Cache (Outbox)', trap: 'Mất slot WAL Postgres làm đầy đĩa!' },
  { name: 'JWT / OAuth2 / OIDC', cat: 'Auth / Security', lang: 'RSA/EdDSA · HTTP', mech: 'Token có chữ ký + Access ngắn / Refresh dài', when: 'SSO, đăng nhập API stateless, mobile', trap: 'JWT sống 30 ngày không thu hồi được' },
  { name: 'Rate Limit (Token Bucket)', cat: 'Auth / Security', lang: 'Redis Lua / Envoy', mech: 'Giới hạn theo user/IP/API key chống DDoS', when: 'Mọi API public, login, thanh toán', trap: 'Check-then-inc không atomic bị race!' },
  { name: 'OpenTelemetry + Prometheus', cat: 'Obs / Infra', lang: 'Spec + Go/Rust', mech: 'Logs + Metrics (RED/P99) + Distributed Trace', when: 'Biết chính xác service/SQL nào gây chậm', trap: 'Label cardinality cao nổ RAM Prometheus' },
  { name: 'Docker / Kubernetes', cat: 'Obs / Infra', lang: 'Go (containerd/K8s)', mech: 'Đóng gói, autoscaling, Readiness/Liveness', when: 'Deploy lặp lại, multi-instance HA', trap: 'Gắn DB vào Liveness gây restart bão' },
  { name: 'Terraform / CI-CD / Secrets', cat: 'Obs / Infra', lang: 'Go / YAML / Vault', mech: 'IaC, test gate, deploy Canary/Blue-Green', when: 'Quản lý infra & secret tách khỏi git', trap: 'Để .env lộ key hoặc deploy không rollback' },
]

export const GLOSSARY_ITEMS = [
  { term: 'Event Loop', cat: 'OS & Concurrency', analogy: '1 anh bồi bàn cực nhanh: ghi order đưa bếp rồi chạy bàn khác ngay; bếp bấm chuông mới quay lại bê ra.', tech: 'Vòng lặp đơn luồng nhận sự kiện socket sẵn sàng từ OS (epoll/kqueue) rồi chạy callback.', where: 'Node.js (libuv), Nginx, Redis, Python asyncio.', pitfall: 'Chạy việc nặng CPU ngay trên loop sẽ treo TOÀN BỘ user!' },
  { term: 'epoll / kqueue / io_uring', cat: 'OS & Concurrency', analogy: 'Bảng đèn báo ở quầy bếp — OS tự bật đèn đúng bàn có dữ liệu thay vì đi gõ cửa hỏi từng bàn.', tech: 'Cơ chế I/O multiplexing của kernel Linux (epoll, io_uring) và macOS (kqueue).', where: 'Nginx, Netty, Node.js, Go netpoller, Rust Tokio.', pitfall: 'Chính nó giúp 1 server rẻ ôm 10.000+ kết nối cùng lúc.' },
  { term: 'Virtual Thread / Goroutine', cat: 'OS & Concurrency', analogy: 'OS thread là nhân viên ngồi ghế tốn ~1 MB; Goroutine là tờ phiếu việc tí hon ~2 KB ai rảnh thì nhặt.', tech: 'Mô hình M:N scheduler ánh xạ hàng trăm nghìn task nhẹ lên vài OS thread.', where: 'Go Goroutines, Java 21+ Virtual Threads, Kotlin Coroutines.', pitfall: 'Đừng quên giới hạn concurrency khi gọi DB (pool vẫn có hạn!).' },
  { term: 'Context Switch', cat: 'OS & Concurrency', analogy: 'Cứ làm 2 dòng lại cất hồ sơ, lấy hồ sơ khác đọc lại từ đầu — đổi liên tục thì hết ngày chẳng xong gì.', tech: 'CPU lưu/khôi phục thanh ghi, stack và làm nguội L1/L2 cache khi đổi thread.', where: 'Mọi OS đa nhiệm khi đặt số thread vượt xa CPU core.', pitfall: 'Tăng Tomcat maxThreads lên 5.000 không làm API nhanh hơn!' },
  { term: 'Connection Pool & Keep-Alive', cat: 'OS & Concurrency', analogy: 'Thuê sẵn 20 xe taxi đỗ sảnh thay vì mỗi chuyến giao hàng lại mua xe mới (TCP + TLS + DB auth).', tech: 'Tái sử dụng kết nối TCP/HTTP/DB đã bắt tay sẵn.', where: 'HikariCP, pgxpool, OkHttp, Envoy, Nginx upstream.', pitfall: '50 Pod × 50 conn = 2.500 conn làm DB ngạt thở; pool nhỏ vừa đủ thường nhanh hơn.' },
  { term: 'Backpressure (Áp ngược)', cat: 'OS & Concurrency', analogy: 'Quán kín chỗ thì bảo vệ phát số chờ ở cửa thay vì nhồi hết 500 khách vào bếp.', tech: 'Báo ngược cho bên gửi giảm tốc khi downstream quá tải (429/503, bounded channel).', where: 'Kafka pull, Reactive Streams, Go buffered channel, Gateway.', pitfall: 'Queue không giới hạn trong RAM là vé 1 chiều tới OOM!' },
  { term: 'Race Condition & Distributed Lock', cat: 'OS & Concurrency', analogy: '2 người cùng nhìn thấy còn 1 vé cuối rồi cùng bán cho 2 khách khác nhau.', tech: 'Cạnh tranh ghi đồng thời; giải bằng DB atomic update, Mutex hoặc Redis Redlock/SET NX + fencing token.', where: 'Tồn kho, ví tiền, trừ coupon, rate limit.', pitfall: 'Check-then-act ở app không atomic luôn thua race condition!' },
  { term: 'TLS Handshake', cat: 'Mạng & Protocol', analogy: '2 người trao đổi mật mã khóa két an toàn trước khi gửi thư thật.', tech: 'Đàm phán mã hóa bất đối xứng → đối xứng (TLS 1.3 rút còn 1 RTT).', where: 'HTTPS ở Cloudflare / Nginx / ALB (TLS termination).', pitfall: 'Không bật Keep-Alive/HTTP2 khiến mọi request tốn thêm cú bắt tay.' },
  { term: 'L4 vs L7 Load Balancer', cat: 'Mạng & Protocol', analogy: 'L4 chỉ nhìn địa chỉ IP/Port trên vỏ hộp; L7 mở phong bì đọc URL, Header, Cookie để chia luồng.', tech: 'L4 chuyển tiếp TCP/UDP cực nhanh; L7 hiểu HTTP/gRPC để route/retry/rate-limit.', where: 'L4: NLB/IPVS; L7: Nginx/Envoy/Traefik/ALB.', pitfall: 'Dùng L7 cho tải khổng lồ tốn CPU giải mã TLS hơn L4.' },
  { term: 'JSON vs Protobuf', cat: 'Mạng & Protocol', analogy: 'JSON là thư tay viết rõ tên từng ô; Protobuf là mã số hành chính siêu gọn máy đọc rất nhanh.', tech: 'Text serialization dễ debug vs Binary schema chặt chẽ (gRPC).', where: 'JSON cho API public; Protobuf cho nội bộ microservice.', pitfall: 'Trả JSON dư thừa 50 field không dùng tốn băng thông & CPU.' },
  { term: 'N+1 Query Problem', cat: 'Mạng & Protocol', analogy: 'Đi chợ mua 50 quả trứng nhưng chạy về nhà 50 chuyến, mỗi chuyến cầm đúng 1 quả.', tech: '1 query lấy danh sách rồi vòng lặp bắn thêm N query con xuống DB.', where: 'ORM (Hibernate, Prisma, TypeORM) lazy loading.', pitfall: 'Sửa bằng JOIN / WHERE id IN (...) / DataLoader batch.' },
  { term: 'P50 / P95 / P99 (Tail Latency)', cat: 'Mạng & Protocol', analogy: 'Trung bình che giấu bi kịch: P99 = 800 ms nghĩa là cứ 100 request có 1 request cực chậm.', tech: 'Phân vị độ trễ. 1 trang gọi 10 API song song P99 → ~9.6% user sẽ dính ít nhất 1 API chậm!', where: 'SLA, Prometheus histogram, Grafana.', pitfall: 'Đừng bao giờ tối ưu bằng mỗi chỉ số avg (mean)!' },
  { term: 'Timeout Budget', cat: 'Resilience & Data', analogy: 'Khách chỉ cho bạn 2 giây, đừng gọi hỏi phòng bên và cho nó quyền chờ 30 giây.', tech: 'Hạn chờ giảm dần từ ngoài vào trong (Gateway 3s → A 2s → B 800ms).', where: 'HTTP client, gRPC deadline, DB statement_timeout.', pitfall: '1 cú call không có timeout đủ sức treo toàn bộ thread pool.' },
  { term: 'Retry + Backoff + Jitter', cat: 'Resilience & Data', analogy: 'Máy bận thì gọi lại sau 1s → 2s → 4s + lệch ngẫu nhiên kẻo 10.000 người bấm gọi cùng 1 giây.', tech: 'Tránh Thundering Herd khi service vừa phục hồi.', where: 'HTTP client, Kafka consumer retry, AWS SDK.', pitfall: 'CHỈ retry thao tác idempotent (không retry thanh toán không có key!).' },
  { term: 'Circuit Breaker', cat: 'Resilience & Data', analogy: 'Đường dây chập thì cầu dao tự ngắt để khỏi cháy cả nhà; vài chục giây sau thử đóng lại.', tech: '3 trạng thái Closed → Open (fail fast) → Half-Open (dò lại).', where: 'Resilience4j, Envoy, Polly, Service Mesh.', pitfall: 'Không trả fallback rõ ràng làm UX tưởng hệ thống mất dữ liệu.' },
  { term: 'Idempotency Key', cat: 'Resilience & Data', analogy: 'Mã phiếu duy nhất trên lệnh chuyển tiền: mạng lag bấm 3 lần vẫn chỉ trừ tiền 1 lần.', tech: 'Unique key lưu ở DB/Redis đảm bảo xử lý lặp vẫn cho đúng 1 kết quả.', where: 'Stripe/payment, webhook, Kafka consumer (at-least-once).', pitfall: 'Kafka mặc định là at-least-once nên consumer BẮT BUỘC phải idempotent.' },
  { term: 'Transactional Outbox Pattern', cat: 'Resilience & Data', analogy: 'Bỏ luôn phiếu gọi shipper vào cùng két hóa đơn trong 1 lần khóa, khỏi sợ lưu xong quên gọi.', tech: 'Ghi bảng nghiệp vụ + bảng outbox chung 1 DB TX, rồi relay/Debezium đẩy Kafka.', where: 'Microservice cần tránh lỗi dual-write giữa DB và Broker.', pitfall: 'Cần job dọn bảng outbox cũ kẻo phình đĩa DB.' },
  { term: 'Saga Pattern', cat: 'Resilience & Data', analogy: 'Đặt vé máy bay xong mà hết phòng khách sạn → gọi hủy vé (bù trừ), không rollback DB hãng bay được.', tech: 'Chuỗi local TX + compensating TX thay cho 2PC khóa xuyên mạng.', where: 'Đặt vé, e-commerce, fintech đa microservice.', pitfall: 'Bù trừ cũng phải thiết kế idempotent & có log kiểm toán.' },
  { term: 'CQRS', cat: 'Resilience & Data', analogy: 'Tách riêng quầy nhận đơn (Write) khỏi bảng điện tử tra cứu báo cáo (Read).', tech: 'Write vào OLTP (MySQL/Postgres); Read từ Redis/ES/Apache Doris đồng bộ qua event.', where: 'Hệ đọc nhiều hơn ghi 10–100×, cần dashboard realtime.', pitfall: 'Chấp nhận eventual consistency (chậm vài trăm ms–vài giây).' },
  { term: 'Token Bucket (Rate Limit)', cat: 'Auth & Obs', analogy: 'Xô tối đa 100 xu (burst), mỗi giây nhỏ thêm 10 xu; hết xu thì tạm từ chối 429.', tech: 'Thuật toán giới hạn lưu lượng mượt, cho phép burst ngắn.', where: 'Nginx, Cloudflare, API Gateway, Redis Lua script.', pitfall: 'Chạy trên nhiều pod cần store tập trung (Redis) hoặc gateway.' },
  { term: 'JWT vs Stateful Session', cat: 'Auth & Obs', analogy: 'Session là thẻ gửi xe ghi trong sổ; JWT là vé có dấu đóng sẵn (khó thu hồi ngay nếu lỡ mất).', tech: 'Access JWT ngắn hạn (5–15 phút) + Refresh Token lưu Redis/DB để revoke được.', where: 'Đăng nhập API, mobile app, SSO.', pitfall: 'Đừng nhét dữ liệu nhạy cảm vào payload JWT (chỉ Base64, KHÔNG mã hóa!).' },
  { term: 'OAuth2 / OIDC', cat: 'Auth & Obs', analogy: 'Valet key xe ô tô: cho bảo vệ lái xe ra bãi nhưng không mở được cốp đồ riêng.', tech: 'OAuth2 = ủy quyền truy cập (authorization); OIDC = xác thực danh tính (authentication).', where: 'Login Google/GitHub, Keycloak, Auth0, enterprise SSO.', pitfall: 'Quên kiểm tra state/PKCE dễ dính lỗ hổng CSRF / đánh cắp code.' },
  { term: 'Liveness vs Readiness Probe', cat: 'Auth & Obs', analogy: 'Readiness = "quán mở cửa đón khách chưa?"; Liveness = "đầu bếp còn tỉnh không để gọi cấp cứu?".', tech: 'Readiness fail → rút khỏi Load Balancer; Liveness fail → K8s restart container.', where: 'Kubernetes, Docker healthcheck, deploy zero-downtime.', pitfall: 'Gắn check DB vào Liveness khiến DB hơi lag làm K8s restart sạch toàn bộ Pod!' },
  { term: 'OpenTelemetry (3 trụ Obs)', cat: 'Auth & Obs', analogy: 'Metrics là nhiệt kế báo sốt, Logs là lời khai chi tiết, Traces là phim X-quang chỉ đúng chỗ đau.', tech: 'Chuẩn thống nhất phát tán trace_id từ Gateway → Service → Redis → SQL.', where: 'Jaeger, Tempo, Grafana, Prometheus, Loki.', pitfall: 'Không truyền trace_id xuyên HTTP/Kafka header thì debug microservice như mò kim.' },
]
