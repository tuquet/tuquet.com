import type { FlowDiagramSpec } from '~/types/flow-diagram'

export const systemDiagramSpec: FlowDiagramSpec = {
  id: 'neo4j-system-v2',
  title: 'Sơ đồ hệ thống tổng thể & 6 chốt chặn rủi ro (R1–R6)',
  subtitle: 'Postgres giữ sự thật (SSOT), Vector/BM25 chỉ trả ID, Neo4j chỉ chạy template Cypher trên Read Replica.',
  groups: [
    {
      id: 'read',
      label: 'Luồng đọc realtime (SLA p50 ~1.4s · p95 ~3.0s · Fail-safe về Postgres)',
      x: 0,
      y: 0,
      width: 1280,
      height: 294,
    },
    {
      id: 'async',
      label: 'Luồng đồng bộ & ghi nền (0ms chặn chat · Không cho bot tự duyệt tiền lệ)',
      x: 0,
      y: 332,
      width: 1280,
      height: 228,
    },
  ],
  nodes: [
    {
      id: 'chat',
      label: 'Khách / Chat',
      subtitle: 'Zalo · Web · FB',
      scope: '+ tenant_id',
      x: 24,
      y: 112,
      width: 146,
      height: 76,
      tone: 'info',
      role: 'Nhận tin nhắn mơ hồ từ nhiều kênh chat. Mọi request được gắn tenant_id ngay từ gateway.',
      props: {
        channels: 'Zalo OA, Web Widget, Messenger',
        identity: 'customer_id hoặc anonymous session',
      },
      riskMitigation: 'Nếu khách nhắn từ tài khoản chưa liên kết SĐT đặt hàng, trả 1 câu hỏi chốt thông tin thay vì đoán đơn.',
    },
    {
      id: 'router',
      label: 'API Gateway',
      subtitle: 'Hydration + LLM Router',
      badge: 'R1',
      scope: 'Batch embed N cụm',
      x: 214,
      y: 102,
      width: 184,
      height: 92,
      tone: 'danger',
      role: 'Neo danh tính từ Postgres (~15ms), sau đó dùng LLM nhỏ bóc câu nói vu vơ thành mảng triệu chứng rời.',
      props: {
        routerLatencyP50: '320ms',
        routerLatencyP95: '650ms',
        outputSchema: 'strict JSON (max 1 retry)',
      },
      riskMitigation: 'Không gộp 2 triệu chứng ("rỉ nước" + "kêu rè rè") vào 1 vector làm loãng score. Tách thành mảng rồi batch embed 1 HTTP call.',
      snippetLang: 'json',
      snippet: `{
  "route": "SUPPORT_SUBGRAPH",
  "symptoms": ["rỉ nước ở đáy", "kêu rè rè"],
  "intents": ["troubleshoot_install", "check_warranty"]
}`,
    },
    {
      id: 'vector',
      label: 'Vector + BM25',
      subtitle: 'Qdrant / OpenSearch',
      scope: 'Chỉ trả top-K IDs',
      x: 472,
      y: 48,
      width: 212,
      height: 78,
      tone: 'warning',
      role: 'Tìm ngữ nghĩa + từ khóa trên mô tả triệu chứng/FAQ đời thường. Trả về danh sách symptom_ids thay vì nhồi vector nặng vào Neo4j.',
      props: {
        latencyP50: '15–30ms',
        preFilters: 'tenant_id, is_active = true',
        indexHeapNeo4j: '0 MB (tách riêng)',
      },
      riskMitigation: 'Tránh index Lucene vector của Neo4j tranh RAM với page cache đồ thị gây GC pause stop-the-world 2–10s.',
    },
    {
      id: 'neo4j',
      label: 'Neo4j Read Replica',
      subtitle: 'Template Cypher only',
      badge: 'R2',
      scope: 'Timeout cứng 300ms',
      x: 472,
      y: 174,
      width: 212,
      height: 82,
      tone: 'danger',
      role: 'Chỉ làm multi-hop traversal từ node bậc thấp (Customer → Order → OrderItem → SKU/Batch → KnownIssue → Policy → Precedents).',
      props: {
        latencyP50: '25ms',
        latencyP95: '80ms',
        hardTimeout: '300ms (Circuit Breaker)',
        queryMode: 'Parameterized template only',
      },
      riskMitigation: 'Chặn bẫy supernode (Policy/SKU nối triệu đơn), cấm LLM tự sinh raw Cypher, và tách Read Replica khỏi tải ghi.',
    },
    {
      id: 'dto',
      label: 'Context Guard',
      subtitle: 'Dual DTO + Re-verify',
      badge: 'R3',
      scope: 'Lọc nội bộ',
      x: 756,
      y: 108,
      width: 184,
      height: 84,
      tone: 'danger',
      role: 'Cửa kiểm duyệt bắt buộc trước khi gửi context cho LLM: chiếu thành CustomerView vs MerchantOpsView và verify lại PK Postgres.',
      props: {
        reverifyLatency: '~5ms PK lookup',
        blockedInCustomerView: 'Supplier, defect_rate, EXCEPTION note',
      },
      riskMitigation: 'Chặn AI lỡ miệng khai tên NCC/tỉ lệ lỗi với khách và chặn CDC lag làm hứa sai chính sách vừa cập nhật.',
    },
    {
      id: 'llm',
      label: 'LLM Trả lời',
      subtitle: 'Streaming SSE',
      scope: 'Chỉ đọc CustomerView',
      x: 1054,
      y: 108,
      width: 186,
      height: 84,
      tone: 'success',
      role: 'Tổng hợp câu trả lời rõ ràng gồm cả hướng dẫn tự kiểm tra 30 giây và chính sách đổi trả hợp lệ.',
      props: {
        ttftP50: '950ms',
        ttftP95: '1.9s',
        lowConfidenceBehavior: 'Không đoán — xin video 5s + chuyển CS',
      },
      riskMitigation: 'Chỉ nhận DTO sạch. Khi không khớp KnownIssue hoặc confidence thấp, buộc hướng dẫn cơ bản + thu thập bằng chứng.',
    },
    {
      id: 'postgres',
      label: 'Postgres (SSOT)',
      subtitle: 'Order · Policy · Unit',
      badge: 'R4',
      scope: 'Outbox Table',
      x: 24,
      y: 406,
      width: 184,
      height: 84,
      tone: 'warning',
      role: 'Nguồn sự thật duy nhất (Single Source of Truth) cho giao dịch, tồn kho, trạng thái đơn, và phiên bản chính sách.',
      props: {
        table: 'outbox_events (same TX)',
        fallbackRole: 'Degraded Safe Mode khi Neo4j lỗi',
      },
      riskMitigation: 'Chặn lỗi dual-write (ghi Postgres xong nhưng rớt khi ghi Neo4j) bằng Transactional Outbox.',
    },
    {
      id: 'queue',
      label: 'CDC / Queue',
      subtitle: 'Debezium / BullMQ',
      scope: 'Versioned events',
      x: 282,
      y: 406,
      width: 174,
      height: 84,
      tone: 'warning',
      role: 'Chuyển event có số thứ tự version / updated_at từ Outbox sang Sync Worker và Vector Engine (fan-out song song).',
      props: {
        delivery: 'at-least-once',
        targetLagP95: '< 5s',
      },
    },
    {
      id: 'worker',
      label: 'Sync Worker',
      subtitle: 'Idempotent MERGE',
      badge: 'R5',
      scope: 'Version Guard',
      x: 534,
      y: 406,
      width: 182,
      height: 84,
      tone: 'danger',
      role: 'Đồng bộ node/edge sang Neo4j và tombstone sang Vector Engine mà không chặn luồng chat khách.',
      props: {
        guard: 'WHERE n.version < $eventVersion',
        op: 'MERGE (idempotent)',
      },
      riskMitigation: 'Chặn event sai thứ tự (CANCELLED đến trước CREATED) làm hồi sinh đơn đã hủy.',
      snippetLang: 'cypher',
      snippet: `MERGE (o:Order {tenant_id: $tenantId, id: $orderId})
ON CREATE SET o.status = $status, o.version = $version
ON MATCH SET o.status = CASE WHEN o.version < $version THEN $status ELSE o.status END,
             o.version = CASE WHEN o.version < $version THEN $version ELSE o.version END`,
    },
    {
      id: 'approval',
      label: 'Human/Rule Gate',
      subtitle: 'DRAFT → VERIFIED',
      badge: 'R6',
      scope: 'Chặn bot tự duyệt',
      x: 792,
      y: 356,
      width: 204,
      height: 76,
      tone: 'danger',
      role: 'Duyệt các ca xử lý mới và gắn nhãn STANDARD hay EXCEPTION trước khi quay lại Context Graph.',
      props: {
        botWriteStatus: 'DRAFT only',
        readableByBot: 'VERIFIED + STANDARD',
      },
      riskMitigation: 'Chặn bot tự biến ca đặc cách (voucher 50K cho khách VIP) hoặc output hallucinate thành tiền lệ đại trà.',
    },
    {
      id: 'reconcile',
      label: 'Reconcile Cron',
      subtitle: 'Đối soát mỗi đêm',
      scope: 'Checksum & repair',
      x: 792,
      y: 462,
      width: 204,
      height: 68,
      tone: 'secondary',
      role: 'So sánh số lượng node/edge + checksum version giữa Postgres ↔ Neo4j ↔ Vector mỗi đêm để tự sửa drift.',
      props: {
        slo: 'drift = 0 sau 7 ngày (Exit Gate Pha 1)',
      },
    },
    {
      id: 'merchant',
      label: 'Merchant Ops',
      subtitle: 'Cảnh báo lô lỗi',
      scope: '🔒 OpsView RBAC',
      x: 1084,
      y: 456,
      width: 162,
      height: 78,
      tone: 'info',
      role: 'Dashboard nội bộ cộng dồn khiếu nại theo Batch → Supplier để chủ shop khóa lô lỗi và claim NCC.',
      props: {
        view: 'MerchantOpsView (đầy đủ NCC & defect_rate)',
      },
    },
  ],
  edges: [
    { id: 's1', source: 'chat', target: 'router' },
    { id: 's2', source: 'router', target: 'vector', label: 'N cụm' },
    { id: 's3', source: 'router', target: 'neo4j', label: 'Anchor + IDs' },
    { id: 's4', source: 'vector', target: 'dto', label: 'top-K IDs' },
    { id: 's5', source: 'neo4j', target: 'dto', label: 'Subgraph' },
    { id: 's6', source: 'dto', target: 'llm', label: 'CustomerView', animated: true },
    { id: 's7', source: 'neo4j', target: 'postgres', label: 'Fallback >300ms', sourceHandle: 'b', targetHandle: 't', dashed: true, tone: 'danger' },
    { id: 's8', source: 'dto', target: 'postgres', label: 'Re-verify PK', sourceHandle: 'b', targetHandle: 't', dashed: true, tone: 'danger' },
    { id: 's9', source: 'postgres', target: 'queue', label: 'Outbox', animated: true, tone: 'warning' },
    { id: 's10', source: 'queue', target: 'worker', label: 'Versioned', tone: 'warning' },
    { id: 's11', source: 'worker', target: 'neo4j', label: 'MERGE', sourceHandle: 't-src', targetHandle: 'b-tgt', dashed: true, tone: 'warning' },
    { id: 's12', source: 'worker', target: 'reconcile', label: 'Checksum', tone: 'warning' },
    { id: 's13', source: 'worker', target: 'approval', label: 'DRAFT', tone: 'warning' },
    { id: 's14', source: 'llm', target: 'approval', label: 'Log async', sourceHandle: 'b', targetHandle: 'r-tgt', dashed: true, tone: 'warning' },
    { id: 's15', source: 'approval', target: 'merchant', label: 'OpsView', dashed: true },
  ],
}

export const supportGraphSpec: FlowDiagramSpec = {
  id: 'neo4j-support-graph-v2',
  title: 'Data Model v2 & Mô phỏng 5 bước cho câu hỏi hỗ trợ vu vơ',
  subtitle: '“Shop ơi, cái máy bữa mua xài được mấy hôm tự nhiên bị rỉ nước ở đáy với kêu rè rè, không biết mình lắp sai hay hàng lỗi, giờ tính sao?”',
  initialStepIndex: 2,
  groups: [
    {
      id: 'kg',
      label: 'Knowledge Graph (tenant_id bắt buộc trên mọi entry & constraint)',
      x: 0,
      y: 0,
      width: 1290,
      height: 298,
    },
    {
      id: 'ctx',
      label: 'Context Graph (chỉ MerchantOpsView hoặc VERIFIED + STANDARD mới đọc)',
      x: 0,
      y: 344,
      width: 1290,
      height: 152,
    },
  ],
  nodes: [
    {
      id: 'customer',
      label: 'Customer',
      subtitle: 'shop_01 · #C-8841',
      scope: 'CustomerView & Ops',
      x: 24,
      y: 114,
      width: 164,
      height: 76,
      tone: 'info',
      role: 'Entry point bậc thấp bắt buộc để tránh scan toàn graph hoặc đụng supernode.',
      props: { tenant_id: 'shop_01', id: 'C-8841', linked_phone: true },
    },
    {
      id: 'order',
      label: 'Order',
      subtitle: '#ORD-9021 (6 ngày)',
      scope: 'CustomerView & Ops',
      x: 274,
      y: 48,
      width: 168,
      height: 76,
      tone: 'info',
      role: 'Phạm vi tìm kiếm 365 ngày (phủ cả hạn bảo hành). Luôn re-verify trạng thái bên Postgres trước khi hứa đổi trả.',
      props: { tenant_id: 'shop_01', status: 'DELIVERED (re-verified)', delivered_at: '2026-12-23' },
    },
    {
      id: 'item',
      label: 'OrderItem',
      subtitle: '#OI-4412 (x1)',
      badge: 'v2',
      scope: 'CustomerView & Ops',
      x: 534,
      y: 48,
      width: 168,
      height: 76,
      tone: 'info',
      role: 'SỬA GRAIN v2: 1 đơn có thể gồm nhiều SKU và nhiều lô nhập khác nhau → cạnh FROM_BATCH phải gắn vào OrderItem.',
      props: { id: 'OI-4412', unit_serial: 'SN-26Q4-991', qty: 1 },
    },
    {
      id: 'sku',
      label: 'SKU',
      subtitle: 'BrewMini X2',
      scope: 'CustomerView & Ops',
      x: 786,
      y: 48,
      width: 160,
      height: 76,
      tone: 'info',
      role: 'Cầu nối sang KnownIssue, Guide tự kiểm tra và Policy bảo hành theo hiệu lực thời gian.',
      props: { sku: 'BMP-X2-WHT', category: 'Coffee Maker' },
    },
    {
      id: 'symptom',
      label: 'Symptom',
      subtitle: 'ID từ Vector+BM25',
      scope: 'Match nội bộ',
      x: 1054,
      y: 48,
      width: 186,
      height: 76,
      tone: 'warning',
      role: 'Nối ngôn ngữ đời thường ("rỉ nước", "kêu rè rè") bằng top-K ID lấy từ Vector+BM25 tách rời.',
      props: { ids: 'SYM-102, SYM-205', source: 'Qdrant/BM25 top-K' },
    },
    {
      id: 'supplier',
      label: 'Supplier',
      subtitle: 'NCC ApexTech',
      scope: '🔒 Chỉ MerchantOps',
      x: 274,
      y: 192,
      width: 168,
      height: 76,
      tone: 'danger',
      role: 'Phục vụ dashboard nội bộ gom lô lỗi để đòi bảo hành ngược nhà cung cấp.',
      riskMitigation: 'Bị chặn cứng khỏi CustomerView để tránh AI vô tình nói tên nhà cung cấp cho khách.',
      props: { id: 'SUP-09', claim_sla_days: 7 },
    },
    {
      id: 'batch',
      label: 'Batch',
      subtitle: 'Lô B-2026-Q4',
      scope: '🔒 Chỉ MerchantOps',
      x: 534,
      y: 192,
      width: 168,
      height: 76,
      tone: 'danger',
      role: 'Phát hiện lỗi tập trung theo lô nhập — giúp merchant không đổ oan khách lắp sai.',
      riskMitigation: 'Ẩn chỉ số defect_rate (6.4%) khỏi prompt trả lời khách cuối.',
      props: { id: 'B-2026-Q4', defect_rate: '6.4%' },
    },
    {
      id: 'policy',
      label: 'Policy v3',
      subtitle: 'Effective range',
      scope: 'CustomerView (OK)',
      x: 786,
      y: 192,
      width: 168,
      height: 76,
      tone: 'success',
      role: 'Lưu theo dải hiệu lực thời gian (effective_from/to) để đơn mua cũ không bị áp nhầm luật mới.',
      props: { version: 3, effective_from: '2026-01-01', effective_to: 'null' },
    },
    {
      id: 'issue',
      label: 'KnownIssue',
      subtitle: 'Lỗi gioăng bơm',
      scope: 'Chỉ trả public_title',
      x: 1054,
      y: 192,
      width: 186,
      height: 76,
      tone: 'warning',
      role: 'Chỉ khớp khi có symptom nằm trong $symptomIds và đúng batch_id (hoặc batch_id IS NULL).',
      props: { id: 'ISS-41', public_title: 'Lỗi gioăng đáy (lô)', status: 'ACTIVE' },
    },
    {
      id: 'newcase',
      label: 'NewCase',
      subtitle: 'DRAFT (async)',
      scope: '🔒 Chờ duyệt',
      x: 112,
      y: 396,
      width: 182,
      height: 76,
      tone: 'warning',
      dashed: true,
      role: 'Ticket draft ghi nền qua Outbox sau khi chat. Cấm bot tự đánh dấu VERIFIED.',
      props: { status: 'DRAFT', write_mode: 'ASYNC_OUTBOX' },
    },
    {
      id: 'paststd',
      label: 'Case (STD)',
      subtitle: 'VERIFIED',
      scope: 'Được phép đọc',
      x: 526,
      y: 396,
      width: 186,
      height: 76,
      tone: 'success',
      role: 'Tiền lệ chuẩn đã qua CS Lead hoặc rule cứng duyệt. Giữ tính nhất quán dịch vụ giữa các ca.',
      props: { decision_type: 'STANDARD', status: 'VERIFIED', action: 'EXCHANGE_1_1' },
    },
    {
      id: 'pastexc',
      label: 'Case (EXC)',
      subtitle: 'Voucher 50K',
      badge: 'BLOCK',
      scope: '🔒 Chặn khỏi bot',
      x: 944,
      y: 396,
      width: 190,
      height: 76,
      tone: 'danger',
      dashed: true,
      role: 'Ca đặc cách riêng cho khách VIP/KOL trước đây.',
      riskMitigation: 'Bị chặn bởi điều kiện Cypher decision_type = STANDARD → hết ngộ độc tiền lệ!',
      props: { decision_type: 'EXCEPTION', note: 'Khách KOL đặc cách' },
    },
  ],
  edges: [
    { id: 'e1', source: 'customer', target: 'order', label: 'PLACED' },
    { id: 'e2', source: 'order', target: 'item', label: 'HAS_ITEM' },
    { id: 'e3', source: 'item', target: 'sku', label: 'OF_SKU' },
    { id: 'e4', source: 'item', target: 'batch', label: 'FROM_BATCH', sourceHandle: 'b', targetHandle: 't' },
    { id: 'e5', source: 'batch', target: 'supplier', label: 'SUPPLIED_BY', sourceHandle: 'l-src', targetHandle: 'r-tgt', tone: 'danger' },
    { id: 'e6', source: 'sku', target: 'issue', label: 'AFFECTED_BY' },
    { id: 'e7', source: 'issue', target: 'symptom', label: 'HAS_SYMPTOM', sourceHandle: 't-src', targetHandle: 'b-tgt' },
    { id: 'e8', source: 'sku', target: 'policy', label: 'COVERED_BY', sourceHandle: 'b', targetHandle: 't' },
    { id: 'e9', source: 'newcase', target: 'order', label: 'ABOUT (async)', sourceHandle: 't-src', targetHandle: 'b-tgt', dashed: true, tone: 'warning' },
    { id: 'e10', source: 'paststd', target: 'issue', label: 'MATCHED (OK)', sourceHandle: 't-src', targetHandle: 'b-tgt', animated: true },
    { id: 'e11', source: 'pastexc', target: 'issue', label: 'BLOCKED', sourceHandle: 't-src', targetHandle: 'b-tgt', dashed: true, tone: 'danger' },
  ],
  steps: [
    {
      id: 'anchor',
      label: '0. Anchor',
      badge: 'Bước 0 · 0 LLM',
      cost: '~15–45ms',
      title: 'Neo Customer + Tenant + kiểm tra liên kết danh tính',
      desc: 'Đọc từ Postgres/Cache bằng tenant_id + customer_id. Nếu phát hiện 2+ máy trong kỳ bảo hành hoặc chưa link SĐT → hỏi lại 1 câu chốt đơn, dừng sớm.',
      output: 'tenantId: "shop_01"\ncustomerId: "C-8841"\nanchorOrderItems: ["OI-4412 (BrewMini X2)"]',
      activeNodes: ['customer', 'order', 'item', 'sku'],
      activeEdges: ['e1', 'e2', 'e3'],
      latencyNote: 'Tích lũy p50: ~20ms',
    },
    {
      id: 'router-vec',
      label: '1. Router + Vec',
      badge: 'Bước 1 · LLM nhỏ + Qdrant',
      cost: '~440ms p50',
      title: 'Tách từng cụm triệu chứng → batch search lấy ID',
      desc: 'Không gộp 1 vector. Tách riêng "rỉ nước đáy" và "kêu rè rè", gọi batch embedding 1 lần rồi bắn Vector+BM25 lấy top-K symptom_ids.',
      output: 'symptoms: ["rỉ nước đáy", "kêu rè rè"]\nvectorTopIds: ["SYM-102", "SYM-205"]\n(Nếu rỗng → bước 2 VẪN giữ OrderItem + Policy!)',
      activeNodes: ['symptom'],
      activeEdges: [],
      latencyNote: 'Tích lũy p50: ~460ms',
    },
    {
      id: 'neo4j-query',
      label: '2. Neo4j Gộp',
      badge: 'Bước 2 · Template Read Replica',
      cost: '~25ms p50 / 80ms p95',
      title: 'Multi-hop bằng subquery cô lập & chặn EXCEPTION',
      desc: 'Chạy 1 template Cypher v2 (timeout cứng 300ms). Đi đúng grain :OrderItem → :Batch. Chặn hẳn Case EXCEPTION (voucher 50K).',
      output: 'MATCH: ISS-41 (khớp batch B-2026-Q4)\nPOLICY: v3 (effective_from 2026-01-01)\nSTANDARD: EXCHANGE_1_1\nBLOCKED: Case(EXC voucher 50K), Supplier, defect_rate',
      activeNodes: ['order', 'item', 'sku', 'batch', 'symptom', 'issue', 'policy', 'paststd'],
      activeEdges: ['e2', 'e3', 'e4', 'e6', 'e7', 'e8', 'e10'],
      latencyNote: 'Tích lũy p50: ~485ms',
    },
    {
      id: 'guard-llm',
      label: '3. Guard + LLM',
      badge: 'Bước 3 · Re-verify + Stream',
      cost: '~950ms TTFT',
      title: 'Re-verify Postgres + chiếu CustomerView sạch',
      desc: 'Kiểm tra nhanh PK Order/Policy bên Postgres (5ms). Chỉ đẩy CustomerView sang LLM streaming (ẩn ApexTech, ẩn 6.4%, ẩn voucher 50K).',
      output: '"Dạ đơn BrewMini X2 chị nhận 6 ngày trước còn hạn đổi mới 1-1. Chị kiểm tra giúp em khớp chữ U ở đáy (30s). Nếu vẫn rỉ, chị gửi video 5s để shop hỗ trợ đổi mới freeship 2 chiều ạ!"',
      activeNodes: ['customer', 'order', 'item', 'issue', 'policy', 'paststd'],
      activeEdges: ['e8', 'e10'],
      latencyNote: 'Tổng p50 ~1.4s · p95 ~3.0s',
    },
    {
      id: 'async-gate',
      label: '4. Async Gate',
      badge: 'Bước 4 · Outbox + Human Gate',
      cost: '0ms chặn chat',
      title: 'Ghi DRAFT chờ duyệt + cảnh báo lô lỗi cho Merchant',
      desc: 'Cấm bot tự chốt tiền lệ. Ghi NewCase ở trạng thái DRAFT qua Outbox. Ở dashboard nội bộ (MerchantOpsView), cộng dồn cảnh báo NCC ApexTech.',
      output: 'WRITE: (:NewCase {status: "DRAFT"})\nMERCHANT ALERT (ẩn với khách):\nLô B-2026-Q4 (ApexTech) vượt ngưỡng lỗi → tạm khóa xuất kho!',
      activeNodes: ['newcase', 'order', 'item', 'batch', 'supplier', 'pastexc'],
      activeEdges: ['e9', 'e4', 'e5', 'e11'],
      latencyNote: 'Khách không phải chờ',
    },
  ],
}

export interface RiskItem {
  cat: 'sync' | 'perf' | 'ai' | 'ops'
  sev: 'CAO' | 'TB'
  title: string
  why: string
  fix: string
  metric: string
}

export const neo4jRiskItems: RiskItem[] = [
  {
    cat: 'sync',
    sev: 'CAO',
    title: '1. Split-brain & Event sai thứ tự (Dual-Write)',
    why: 'Sửa đơn/policy bên Postgres nhưng rớt event hoặc CANCELLED đến trước CREATED khi đồng bộ sang Neo4j → AI trả lời sai trạng thái.',
    fix: 'Transactional Outbox trong Postgres + MERGE idempotent kèm WHERE n.version < $eventVersion + Re-verify PK Postgres trước khi cam kết + cron đối soát đêm.',
    metric: 'Outbox-to-Neo4j lag p95 < 5s · Drift = 0',
  },
  {
    cat: 'perf',
    sev: 'CAO',
    title: '2. Bẫy Supernode & Timeout kéo sập Cluster',
    why: '1 Policy chung hoặc SKU best-seller nối hàng triệu OrderItem. Đi ngược từ Policy → OrderItem làm Neo4j ăn 100% CPU/RAM dù nhanh hơn Recursive CTE.',
    fix: 'Khóa entry từ node bậc thấp (Tenant + Customer + OrderItem), dùng subquery có LIMIT, Read Replica tách tải Merchant, timeout cứng 300ms.',
    metric: 'Neo4j query p95 < 80ms · Timeout < 0.5%',
  },
  {
    cat: 'ai',
    sev: 'CAO',
    title: '3. Rò chéo Tenant & Lộ bí mật nội bộ',
    why: 'Thiếu tenant_id khi query (nhất là nếu cho LLM tự sinh Cypher) làm rò đơn shop khác; đẩy thẳng Supplier/defect_rate vào prompt khiến bot lỡ miệng khai với khách.',
    fix: 'Cấm LLM viết raw Cypher (chỉ gọi parameterized template qua Repo tự tiêm $tenantId). Dual DTO: tách cứng CustomerView và MerchantOpsView.',
    metric: '0 leak trên bộ eval test đa tenant & red-team',
  },
  {
    cat: 'ai',
    sev: 'CAO',
    title: '4. Ngộ độc tiền lệ (Bad Precedent / Bot tự học)',
    why: 'Lưu lẫn ca ngoại lệ (voucher 50K cho khách VIP/KOL) hoặc output hallucinate của bot vào Context Graph → bot hứa tặng đại trà, thủng margin.',
    fix: 'Bắt buộc gắn decision_type (STANDARD|EXCEPTION) + status (DRAFT|VERIFIED) + expires_at. Realtime chỉ đọc VERIFIED + STANDARD.',
    metric: '100% tiền lệ mới đi qua Human/Rule Gate',
  },
  {
    cat: 'sync',
    sev: 'TB',
    title: '5. Lệch ID Vector Engine ↔ Neo4j & rớt ngưỡng',
    why: 'Vector trả symptom_id chưa sync sang Neo4j hoặc điểm tương đồng < 0.78 làm câu Cypher cũ trả về rỗng toàn bộ (mất cả Order + Policy).',
    fix: 'Fan-out từ cùng Outbox + cờ is_active. Trong Cypher neo OrderItem trước rồi mới gọi subquery symptom (fail vector vẫn giữ đủ đơn/chính sách).',
    metric: 'Fallback graceful rate = 100% khi symptom = []',
  },
  {
    cat: 'perf',
    sev: 'TB',
    title: '6. Nhồi Vector nặng vào JVM Heap Neo4j',
    why: 'Index vector Lucene trong Neo4j tranh RAM trực tiếp với page cache đồ thị; phình to dễ gây GC pause stop-the-world 2–10s.',
    fix: 'Tách vector/BM25 sang Qdrant/OpenSearch (hoặc pgvector tối ưu halfvec); Neo4j chỉ nhận top-K ID để traverse quan hệ.',
    metric: 'JVM GC pause p99 < 200ms',
  },
  {
    cat: 'sync',
    sev: 'TB',
    title: '7. Sai grain & mất lịch sử chính sách',
    why: 'Nối Batch thẳng vào Order vỡ ngay khi đơn có 2 SKU khác lô; ghi đè Policy cũ làm ca mua 6 tháng trước bị áp sai luật mới.',
    fix: 'Dùng grain :OrderItem (hoặc :Serial). Gắn effective_from/effective_to trên Policy và cấm agent tự đẻ label/relationship ngoài schema registry.',
    metric: 'Versioned Cypher migrations trong Git',
  },
  {
    cat: 'ops',
    sev: 'CAO',
    title: '8. Neo4j Community SPOF & chi phí On-call',
    why: 'Bản Community không có cluster/read-replica/multi-db. Một lần restart hoặc backup là chết luôn kênh CSKH nếu không có đường lùi.',
    fix: 'Cài Circuit Breaker >300ms hạ cấp về Postgres + chuyển CS người thật. Cân nhắc AuraDB/Enterprise nếu cần HA + multi-DB từ ngày đầu.',
    metric: 'Chat uptime ≥ 99.9% kể cả khi kill thử Neo4j',
  },
]

export const cypherV2Snippet = `// Bắt buộc: App repository tự tiêm $tenantId; cấm LLM tự sinh raw Cypher
// Đầu vào: $tenantId, $customerId, $symptomIds (top-K ID từ Vector+BM25), $now

// 1) Neo từ node bậc THẤP nhất (Tenant + Customer) — tránh supernode & rò chéo shop
MATCH (:Customer {tenant_id: $tenantId, id: $customerId})-[:PLACED]->(o:Order)
WHERE o.tenant_id = $tenantId
  AND o.delivered_at >= $now - duration('P365D') // phủ cả hạn bảo hành
ORDER BY o.delivered_at DESC
LIMIT 5

// 2) Đúng grain :OrderItem (1 đơn có thể nhiều SKU & nhiều lô khác nhau)
MATCH (o)-[:HAS_ITEM]->(oi:OrderItem)-[:OF_SKU]->(s:SKU)
OPTIONAL MATCH (oi)-[:FROM_BATCH]->(b:Batch)

// 3) Subquery cô lập (Neo4j 5.23+; bản cũ dùng CALL { WITH s, b ... })
CALL (s, b) {
  OPTIONAL MATCH (s)-[:AFFECTED_BY]->(iss:KnownIssue)-[:HAS_SYMPTOM]->(sym:Symptom)
  WHERE size($symptomIds) > 0
    AND iss.tenant_id = $tenantId
    AND sym.id IN $symptomIds
    AND iss.status = 'ACTIVE'
    AND (iss.batch_id IS NULL OR (b IS NOT NULL AND iss.batch_id = b.id))
  RETURN collect(DISTINCT CASE WHEN iss IS NOT NULL
    THEN {id: iss.id, title: iss.public_title, conf: iss.confidence}
  END)[0..2] AS matchedIssues
}

// 4) Policy theo hiệu lực thời gian (effective_from/to)
CALL (s, o) {
  OPTIONAL MATCH (s)-[:COVERED_BY]->(p:Policy)
  WHERE p.tenant_id = $tenantId
    AND p.effective_from <= o.delivered_at
    AND (p.effective_to IS NULL OR p.effective_to > o.delivered_at)
  RETURN collect(DISTINCT CASE WHEN p IS NOT NULL
    THEN {id: p.id, rule: p.customer_summary, version: p.version}
  END)[0..2] AS policies
}

// 5) Context Graph: CHỈ lấy STANDARD + VERIFIED
CALL (matchedIssues) {
  OPTIONAL MATCH (iss:KnownIssue)<-[:MATCHED_ISSUE]-(pc:Case)-[:DECIDED]->(out:Outcome)
  WHERE size(matchedIssues) > 0
    AND iss.tenant_id = $tenantId
    AND iss.id IN [mi IN matchedIssues | mi.id]
    AND pc.tenant_id = $tenantId
    AND out.status = 'VERIFIED'
    AND out.decision_type = 'STANDARD'
    AND (out.expires_at IS NULL OR out.expires_at > $now)
  RETURN collect(DISTINCT CASE WHEN pc IS NOT NULL
    THEN {caseId: pc.id, action: out.action}
  END)[0..3] AS stdPrecedents
}

// 6) CustomerView: TUYỆT ĐỐI KHÔNG trả Supplier, defect_rate, exception note
RETURN o.id AS orderId, oi.id AS orderItemId, s.name AS skuName,
       matchedIssues, policies, stdPrecedents`
