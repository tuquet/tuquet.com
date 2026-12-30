---
title: "Thiết kế AI hỗ trợ bán hàng không bịa dữ liệu: Truy xuất ngữ cảnh thời gian thực và các chốt chặn rủi ro"
date: 2026-12-30T06:00:00Z
lang: vi
duration: 10min
type: blog
image: https://tuquet.com/og.png
description: "Cách tách tri thức tĩnh, ngữ cảnh đơn hàng sống và lớp phòng thủ trước LLM để chatbot CSKH thương mại điện tử trả lời câu hỏi mơ hồ nhanh (~1.4s p50) mà không bịa chính sách hay rò dữ liệu nội bộ. Triển khai tham khảo với Neo4j, pgvector, Agentic GraphRAG và Cypher."
---

Khách hàng không bao giờ nhắn tin như đang điền biểu mẫu. Một câu hỏi hỗ trợ thực tế thường vu vơ kiểu:

> *"Shop ơi máy mình mới mua hôm bữa tự nhiên rỉ nước ở đáy với kêu rè rè, có được đổi không?"*

Nếu nhét toàn bộ FAQ, chính sách bảo hành, lịch sử đơn hàng và ghi chú CSKH vào một kho tìm kiếm ngữ nghĩa thuần (kiểu `pgvector` đơn lẻ), hệ thống sẽ nhanh chóng vướng ba nút thắt:

1. **Chậm khi dữ liệu phình ra:** Vừa phải gộp nhiều ý mơ hồ vào một vector làm loãng điểm tương đồng, vừa phải filter + join lại qua nhiều bảng giao dịch và lịch sử xử lý để dựng đủ ngữ cảnh.
2. **Dễ bịa hoặc áp sai chính sách:** Không phân biệt được lô hàng nào đang bị lỗi, phiên bản chính sách nào có hiệu lực đúng ngày khách nhận hàng, hoặc lẫn ca ngoại lệ từng tặng voucher cho khách VIP/KOL vào luật chung.
3. **Rò thông tin nội bộ & không có đường lùi:** Đẩy thẳng dữ liệu vận hành vào prompt khiến bot dễ lỡ miệng khai tên nhà cung cấp, tỉ lệ lỗi lô hàng, hoặc tê liệt cả kênh chat khi kho tri thức gặp sự cố.

Bài viết này trình bày một kiến trúc trung lập về công cụ để giải quyết đúng bài toán trên: tách rõ nguồn sự thật giao dịch, lớp tìm kiếm triệu chứng, đồ thị quan hệ nhiều tầng và **6 chốt chặn rủi ro trước khi LLM mở lời**.

---

## Luồng xử lý chỉ gồm 2 đường tách biệt

Để dễ vận hành và không bắt khách hàng chờ những tác vụ ghi hay học nền, toàn bộ hệ thống chỉ chạy trên hai đường độc lập:

### 1. Đường trả lời khách (Realtime · ~1.4s p50)

1. **Nhận tin + Neo danh tính (Postgres, ~15ms):** Lấy `tenant_id` + `customer_id` để tìm đơn gần nhất trong 365 ngày (phủ cả hạn bảo hành). *Nếu khách chưa liên kết SĐT hoặc đang sở hữu nhiều máy trong kỳ bảo hành → hỏi đúng 1 câu chốt đơn rồi dừng sớm.*
2. **Bóc triệu chứng (LLM Router nhỏ, ~320ms):** Tách câu nói vu vơ thành mảng rời, ví dụ `["rỉ nước ở đáy", "kêu rè rè"]`, ép JSON schema chặt (retry tối đa 1 lần).
3. **Tìm ID triệu chứng (Vector + BM25, ~120ms):** Batch embed cả mảng triệu chứng trong 1 HTTP call rồi chỉ trả về top-K ID (`SYM-102`, `SYM-205`).
4. **Kéo quan hệ nhiều tầng (Read Replica đồ thị, ~25ms):** Chạy 1 template truy vấn tham số hóa có timeout cứng `300ms`: `Customer → Order → OrderItem → SKU/Batch → KnownIssue → Policy → STANDARD + VERIFIED`.
5. **Kiểm tra lại + Lọc sạch (Context Guard, ~5ms):** Re-verify khóa chính (PK) bên Postgres để chặn độ trễ đồng bộ; cắt bỏ `Supplier`, `defect_rate`, ghi chú ngoại lệ voucher → chỉ giữ `CustomerView`.
6. **Trả lời khách (LLM Streaming SSE, ~950ms TTFT):** Đưa hướng dẫn tự kiểm tra 30 giây, nêu đúng chính sách đổi trả còn hiệu lực, và xin video 5 giây nếu độ tin cậy thấp.

### 2. Đường chạy nền (Async · 0ms chặn chat)

- **Ghi đơn / chính sách:** Giao dịch trên Postgres ghi kèm `outbox_events` trong cùng transaction → worker đồng bộ kèm `version` guard + job đối soát checksum mỗi đêm.
- **Học tiền lệ mới:** Bot chỉ được ghi `DRAFT` → con người/rule engine duyệt thành `VERIFIED` và gắn rõ nhãn `STANDARD` hoặc `EXCEPTION`.
- **Cảnh báo vận hành (Merchant Ops):** Dashboard nội bộ dùng view riêng `MerchantOpsView` để gom lỗi theo `Batch → Supplier` mà không bao giờ trộn vào luồng chat khách hàng.

> **Tóm 1 câu:** Postgres chốt sự thật & khóa danh tính → Vector chỉ lấy ID → Đồ thị nối quan hệ (có timeout) → Guard lọc sạch trước khi LLM nói → Mọi việc ghi/học đẩy xuống nền.

---

## 1. Sơ đồ hệ thống tổng thể & 6 chốt chặn rủi ro (R1–R6)

Bấm vào từng khối để mở bảng chi tiết bên phải (**Right Sheet**), dùng bộ lọc theo luồng (Realtime / Ghi nền / Fallback / Chỉ R1–R6), hoặc kéo thả/phóng to để soi từng đường nối.

<SupportFlowDiagram kind="system" height-class="h-[540px]" />

Vai trò ngắn gọn của 6 chốt chặn trên sơ đồ:

- **R1 · Tách triệu chứng & batch embed (`API Gateway`):** Không dồn nhiều triệu chứng vào một vector làm tụt điểm khớp. Tách mảng rồi embed 1 lượt.
- **R2 · Read Replica + template cố định (`Graph DB`):** Cấm LLM tự sinh truy vấn thô. Mọi câu đọc đi từ node bậc thấp (`tenant_id` + `customer_id`), timeout cứng `300ms`.
- **R3 · Dual DTO + Re-verify PK (`Context Guard`):** Tách cứng `CustomerView` và `MerchantOpsView`, kiểm tra lại trạng thái đơn và phiên bản chính sách trực tiếp ở Postgres trước khi trả lời.
- **R4 · Transactional Outbox (`Postgres`):** Loại bỏ lỗi ghi hai nơi (dual-write) làm mất hoặc lệch dữ liệu giữa hệ giao dịch và đồ thị.
- **R5 · Idempotent `MERGE` có `version` guard (`Sync Worker`):** Ngăn event đến sai thứ tự (ví dụ `CANCELLED` tới trước `CREATED`) vô tình hồi sinh đơn đã hủy.
- **R6 · Human/Rule Gate (`DRAFT → VERIFIED`):** Chặn bot tự lấy câu trả lời cũ hoặc ca đặc cách làm tiền lệ chung cho toàn bộ khách hàng.

---

## 2. Mô hình dữ liệu & 5 bước truy vết từ câu hỏi mơ hồ

Sơ đồ dưới đây minh họa cách một câu hỏi chứa 2 triệu chứng được ánh xạ vào đúng dòng sản phẩm (`:OrderItem`), đúng lô hàng (`:Batch`), lọc bỏ tiền lệ ngoại lệ (`EXCEPTION`) và giữ kín cảnh báo nhà cung cấp cho Merchant.

<SupportFlowDiagram kind="graph" height-class="h-[500px]" />

Hai nguyên tắc mô hình hóa đáng giữ dù bạn chọn bất kỳ công nghệ đồ thị nào:

- **Đúng grain `:OrderItem` (hoặc `:Serial`), không nối lô vào `:Order`:** Một đơn hàng có thể gồm nhiều SKU thuộc các lô và thời hạn bảo hành khác nhau. Nối thẳng `:Order → :Batch` sẽ vỡ ngay ở đơn 2 món trở lên.
- **Chính sách có mốc thời gian (`effective_from` / `effective_to`):** Tránh ghi đè luật mới lên luật cũ làm khách mua từ 6 tháng trước bị áp sai điều khoản bảo hành.

---

## 3. Danh mục 8 rủi ro production (Risk Register)

| Rủi ro | Mức | Vấn đề thực tế | Chốt chặn kiến trúc | SLO / Alert |
| --- | --- | --- | --- | --- |
| **1. Split-brain & Event sai thứ tự** | `CAO` | Sửa đơn/policy ở Postgres nhưng rớt event hoặc `CANCELLED` đến trước `CREATED` → bot hứa sai. | Transactional Outbox + `MERGE` kèm `WHERE n.version < $eventVersion` + Re-verify PK + đối soát checksum đêm. | Outbox lag p95 `< 5s` · Drift `= 0` |
| **2. Bẫy Supernode & Timeout** | `CAO` | 1 Policy chung hoặc SKU bán chạy nối hàng triệu dòng; đi ngược từ Policy → OrderItem làm cạn CPU/RAM. | Neo từ node bậc thấp (`Tenant + Customer + OrderItem`), subquery có `LIMIT`, Read Replica, timeout cứng `300ms`. | Query p95 `< 80ms` · Timeout `< 0.5%` |
| **3. Rò chéo Tenant & lộ nội bộ** | `CAO` | Thiếu `tenant_id` (đặc biệt khi LLM tự viết truy vấn) làm lộ đơn shop khác hoặc khai tên NCC, tỉ lệ lỗi. | Cấm LLM sinh raw query; repo tự tiêm `$tenantId`. Tách cứng `CustomerView` và `MerchantOpsView`. | `0` leak trên bộ red-team đa tenant |
| **4. Ngộ độc tiền lệ (Bad Precedent)** | `CAO` | Ca tặng voucher 50K cho VIP/KOL hoặc output hallucinate lọt vào Context Graph → bot hứa đại trà. | Bắt buộc có `decision_type` (`STANDARD`/`EXCEPTION`) + `status` (`DRAFT`/`VERIFIED`) + `expires_at`. | 100% tiền lệ mới qua Human/Rule Gate |
| **5. Lệch ID Vector ↔ Graph** | `TB` | Vector trả `symptom_id` chưa sync kịp hoặc điểm `< 0.78` làm câu query cũ rỗng cả `Order` lẫn `Policy`. | Fan-out từ cùng Outbox + cờ `is_active`. Neo `OrderItem` trước, gọi subquery triệu chứng riêng. | Fallback graceful `100%` khi `symptom = []` |
| **6. Nhồi Vector vào JVM Heap đồ thị** | `TB` | Index Lucene vector tranh RAM với page cache đồ thị gây GC pause stop-the-world `2–10s`. | Tách Vector/BM25 ra engine riêng; đồ thị chỉ nhận top-K ID để duyệt quan hệ. | JVM GC pause p99 `< 200ms` |
| **7. Sai grain & mất lịch sử Policy** | `TB` | Nối `:Batch` thẳng vào `:Order`; cập nhật đè lên Policy cũ làm sai lịch sử giao dịch. | Grain `:OrderItem` (hoặc `:Serial`), `effective_from`/`effective_to`, migration schema quản lý trong Git. | Versioned migrations trên Git |
| **8. SPOF cụm đồ thị & chi phí on-call** | `CAO` | Một bản Community đơn lẻ restart/backup là rớt cả kênh CSKH nếu thiếu đường lùi. | Circuit Breaker `> 300ms` hạ cấp về Postgres + chuyển CS người thật; cân nhắc HA khi quy mô lớn. | Chat uptime `≥ 99.9%` khi kill thử Graph DB |

---

## 4. Ngân sách độ trễ thực tế (p50 vs p95)

Mốc dưới đây giả định App, Vector Engine và Graph Read Replica đặt **cùng một region mạng**:

| Chặng xử lý | p50 | p95 | Lưu ý / Ngưỡng cắt |
| --- | --- | --- | --- |
| Hydration (Postgres PK / Cache) | `15ms` | `45ms` | Chưa link SĐT / trùng nhiều máy → hỏi 1 câu chốt đơn |
| LLM Router nhỏ (structured JSON) | `320ms` | `650ms` | JSON lỗi → retry tối đa 1 lần hoặc fallback template |
| Batch Embedding + Vector/BM25 | `120ms` | `280ms` | Batch tất cả cụm triệu chứng trong 1 HTTP call |
| Graph Read Replica (1 template) | `25ms` | `80ms` | **Timeout cứng `300ms` → Circuit Breaker về Postgres** |
| Re-verify Postgres (Order/Policy PK) | `5ms` | `15ms` | Chặn độ trễ CDC làm hứa sai chính sách vừa đổi |
| LLM tổng hợp (TTFT stream) | `950ms` | `1.9s` | Giới hạn token subgraph + streaming SSE cho khách |
| **Tổng (cùng region)** | **`~1.4s`** | **`~3.0s`** | Tránh gọi chéo region giữa App, Vector và Graph |

Điểm dễ hiểu nhầm nhất là **phần đồ thị hiếm khi là nút thắt độ trễ lớn nhất** khi đã tách đúng vai trò: 85–90% thời gian thực tế nằm ở LLM Router và TTFT của LLM tổng hợp. Đổi lại, nếu không đặt timeout cứng ở tầng đồ thị thì một câu query chạm supernode vẫn đủ kéo sập cả tail latency (`p99`).

---

## 5. Triển khai tham khảo (Neo4j, Vector/BM25 và Cypher v2)

Một bộ stack tham khảo dễ dựng để hiện thực hóa kiến trúc trên:

- **SSOT & Outbox:** PostgreSQL (bảng `outbox_events` trong cùng transaction).
- **Đồng bộ nền:** Debezium CDC hoặc BullMQ fan-out song song kèm `version`.
- **Tìm triệu chứng (ID-only):** Qdrant / OpenSearch (hoặc `pgvector` tối ưu `halfvec` nếu lượng FAQ vừa phải).
- **Duyệt quan hệ nhiều tầng:** Neo4j Read Replica (hoặc engine đồ thị tương thích Cypher/Bolt như Memgraph, FalkorDB nếu phù hợp hạ tầng).

Dưới đây là template **Cypher v2** (subquery cô lập theo chuẩn Neo4j 5.23+, bản cũ dùng `CALL { WITH s, b ... }`) đã xử lý đủ khóa `$tenantId`, grain `:OrderItem`, mốc thời gian chính sách và lọc tiền lệ:

```cypher
// Bắt buộc: App repository tự tiêm $tenantId; cấm LLM tự sinh raw Cypher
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

// 3) Subquery cô lập: Vector rỗng vẫn giữ đủ OrderItem + Policy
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

// 4) Policy theo hiệu lực thời gian (effective_from / effective_to)
CALL (s, o) {
  OPTIONAL MATCH (s)-[:COVERED_BY]->(p:Policy)
  WHERE p.tenant_id = $tenantId
    AND p.effective_from <= o.delivered_at
    AND (p.effective_to IS NULL OR p.effective_to > o.delivered_at)
  RETURN collect(DISTINCT CASE WHEN p IS NOT NULL
    THEN {id: p.id, rule: p.customer_summary, version: p.version}
  END)[0..2] AS policies
}

// 5) Context Graph: CHỈ lấy STANDARD + VERIFIED còn hạn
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
       matchedIssues, policies, stdPrecedents
```

---

## 6. Lộ trình triển khai 4 pha (có Exit Gate rõ ràng)

Không bật toàn bộ cho khách hàng ngay từ tuần đầu. Mỗi pha cần đạt ngưỡng thoát cụ thể trước khi bước tiếp:

1. **Pha 1 (Tuần 1–2) · Nền móng dữ liệu & đối soát**
   - Chốt grain `:OrderItem → :Batch → :Supplier` và unique constraint có `tenant_id`.
   - Dựng `outbox_events` trong Postgres + Sync Worker idempotent + cron đối soát checksum đêm. Chưa nối khách.
   - *Exit Gate:* Outbox lag p95 `< 5s`, drift `= 0` sau 7 ngày.
2. **Pha 2 (Tuần 3–4) · Shadow Mode & Merchant Ops trước**
   - Mở truy vấn nhiều tầng cho CS nội bộ và dashboard Merchant trước.
   - Tách Read Replica, chạy `PROFILE` toàn bộ template để triệt Cartesian product; gom 100–200 câu hỏi vu vơ thật để chấm điểm.
   - *Exit Gate:* Graph query p95 `< 80ms`, `0` query chạm supernode.
3. **Pha 3 (Tuần 5–6) · Canary khách hàng + Guardrails cứng**
   - Bật `CustomerView`, Re-verify Gate và Circuit Breaker `> 300ms`; thêm test tự động chống lộ tên NCC, `defect_rate`, voucher ngoại lệ.
   - Mở canary `10% → 50% → 100%` lưu lượng chat.
   - *Exit Gate:* `0` sự cố rò tenant/nội bộ, fallback chạy mượt khi chủ động kill thử Graph DB.
4. **Pha 4 (Sau khi ổn định) · Context Graph & Bounded ReAct cho ca dị**
   - Thu thập ticket `DRAFT` để CS Lead duyệt nhãn `STANDARD` vs `EXCEPTION`.
   - Chỉ mở Bounded ReAct (`max_steps = 3`) cho Merchant Ops điều tra ca hiếm; pattern nào lặp nhiều thì đóng gói thành template tham số hóa mới.
   - *Exit Gate:* Backlog chờ duyệt `< 24h`, tỉ lệ CS phải sửa câu trả lời của bot giảm dần.

---

Bài toán AI hỗ trợ bán hàng khó không nằm ở việc chọn model thông minh hơn hay mua đúng một cái database hợp thời. Phần đáng tiền nhất nằm ở **kỷ luật ranh giới**: khóa danh tính từ hệ giao dịch, ép mỗi tầng chỉ làm đúng một việc, mặc định không tin dữ liệu trễ, và luôn chuẩn bị sẵn đường lùi khi bất kỳ mảnh ghép nào gặp sự cố.
