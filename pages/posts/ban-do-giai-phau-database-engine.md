---
title: "Lộ trình & Bản đồ giải phẫu mọi loại Database: Cache, Pages, Read, Write và Cost"
date: 2026-12-24T08:00:00Z
lang: vi
duration: 6min
type: blog
art: plum
image: https://tuquet.com/posts/ban-do-giai-phau-database-engine/og.png
description: "Hơn 400 loại database trên đời nhưng đều xoay quanh đúng 5 câu hỏi: xếp byte trên đĩa, ghi, cache, đọc và đánh đổi. Nắm gốc là hiểu bất kỳ DB mới nào."
---

> [!TIP]
> **Bản đồ tương tác 7 tab (sơ đồ rẽ nhánh Cache → Read, bố cục Pages trên Disk, phễu lọc SIMD, 18 Database & 24 thuật ngữ):**
> <a href="/posts/ban-do-giai-phau-database-engine/lab.html" target="_blank" rel="noopener">Mở DB Engine Lab toàn màn hình →</a>

Mục tiêu: **Không học thuộc lòng từng sản phẩm** (trên đời có hơn 400 loại DB). Bạn chỉ cần học **5 câu hỏi vật lý** + **ngôn ngữ/memory model** là bóc trần được bất kỳ DB mới nào trong 5 phút.

---

## Phần 1 — 5 bước để hiểu mọi loại Database

### Bước 1: Định vị "6 tầng tốc độ bộ nhớ"
Mọi kiến trúc DB chỉ xoay quanh 1 sự thật vật lý: **RAM đắt nhưng nhanh hơn SSD ~1.000×, nhanh hơn HDD ~100.000×, nhanh hơn S3 ~1.000.000×**.
Toàn bộ phát minh trong ngành DB (B+Tree, LSM, ZoneMap, PageCache, Compression, Bloom Filter) đều nhằm 1 việc: **đừng đọc Disk nếu tránh được, và nếu buộc phải đọc thì đọc ít byte nhất có thể**.

### Bước 2: Dùng "Khung 5 câu hỏi" soi mọi DB mới
Mỗi khi nghe tên 1 DB lạ (Doris, ScyllaDB, DuckDB, Qdrant, CockroachDB...), hãy tự hỏi đúng 5 câu:

1. **Pages (Nó xếp byte trên Disk kiểu gì?)**
   - Theo dòng (`Row`: MySQL, Postgres, MongoDB) → thắng lấy nguyên 1 bản ghi.
   - Theo cột (`Columnar`: Doris, ClickHouse, DuckDB) → thắng `SUM`/`GROUP BY` ít cột.
   - Theo chỉ mục ngược (`Inverted Index`: ES, Solr, Quickwit) → thắng tìm keyword + BM25.
   - Theo mảng vector (`HNSW / IVF`: Qdrant, Milvus) → thắng tìm hàng xóm gần nhất (ANN).
   - Theo đồ thị con trỏ (`Index-free adjacency`: Neo4j) → thắng đi sâu nhiều bước `A→B→C→D`.

2. **Write (Nó ghi xuống Disk theo kiểu nào?)**
   - **In-place (Sửa tại chỗ):** Redo Log/WAL + B+Tree (MySQL, Postgres). Mạnh ghi lẻ & ACID, yếu khi write random cực lớn.
   - **Append-only / LSM-Tree (Chỉ ghi nối + Compaction nền):** Doris, ClickHouse, Cassandra, RocksDB, Kafka, ES. Ghi tuần tự cực nhanh, nhưng phải trả giá bằng **Compaction nền** và xử lý update khó hơn.

3. **Cache (Nó giữ gì trên RAM & có tách cache không?)**
   - **1 pool chung** (InnoDB Buffer Pool) → dễ bị full-scan làm bẩn RAM (cache pollution).
   - **Tách Index Cache vs Data Cache** (Apache Doris BE) → scan lớn không đuổi index nóng.
   - **Nhờ OS PageCache + file nén** (ClickHouse, Kafka, Postgres, ES data) → tránh copy kép, nhét được gấp nhiều lần lượng dòng vào cùng 1 GB RAM.
   - **Coi chừng JVM Heap:** đặt dữ liệu thô quá lớn trên Heap là dính **GC Pause**.

4. **Read (Từ Cache rẽ nhánh xuống Disk & chạy CPU kiểu gì?)**
   - Có **Sparse Index / ZoneMap / Bloom Filter / Delete Bitmap** để bỏ qua cả block file không?
   - Có **Late Materialization** (lọc xong mới lấy cột nặng) không?
   - CPU chạy **Volcano** (`next()` từng dòng — MySQL) hay **Vectorized SIMD** (lô 4.096 giá trị — Doris, ClickHouse, DuckDB)?

5. **Cost & Ngôn ngữ (Nó đánh đổi cái gì và viết bằng gì?)**
   - Kiểm tra xem **bộ nhớ do lập trình viên tự quản (C/C++/Rust)** hay **Garbage Collector quản (Java/Go)** — từ đó đoán ngay rủi ro P99 latency.

---

## Phần 2 — Tại sao ngôn ngữ lập trình quyết định "tính cách" của Database?

| Nhóm Runtime | Ngôn ngữ | Quản lý RAM | Ưu điểm | Điểm đau cần canh chừng | DB tiêu biểu |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Native (không GC)** | `C`, `C++`, `Rust` | Tự quản (`malloc`, `jemalloc`, arena, borrow checker) | Latency P99 rất đều, SIMD tối đa, dùng sát CPU cache | Code khó hơn (Rust giúp an toàn bộ nhớ mà vẫn không GC) | MySQL (`C/C++`), Postgres (`C`), Redis (`C`), SQLite (`C`), ClickHouse (`C++`), DuckDB (`C++`), RocksDB (`C++`), ScyllaDB (`C++`), Qdrant (`Rust`), Quickwit (`Rust`) |
| **Managed GC** | `Java / Scala (JVM)`, `Go` | Garbage Collector tự dọn rác | Làm distributed consensus, API, plugin, parser rất nhanh & an toàn | Nhét nhiều object dữ liệu lên Heap → **Stop-The-World GC pause** (đứng hình vài trăm ms đến vài giây) | Elasticsearch (`Java`), Cassandra (`Java`), Neo4j (`Java`), Kafka (`Java/Scala`), CockroachDB (`Go`) |
| **Kiến trúc Lai (Tách Plane)** | `Java/Go` (Control) + `C++/Rust` (Data) | Control nhẹ ở GC; data nặng ở Native | Vừa phát triển hệ phân tán nhanh, vừa giữ tốc độ C++/Rust & không GC ở tầng data | Vận hành hiểu cả 2 runtime (FE/BE riêng) | **Apache Doris** (`Java` FE + `C++` BE), **StarRocks** (`Java` FE + `C++` BE), **TiDB** (`Go` + `Rust`/`C++` TiKV), **Milvus** (`Go` + `C++`) |

> **Mẹo phỏng vấn cực đắt:** Không phải cứ viết bằng Java là chậm! **Apache Kafka** viết bằng Java/Scala nhưng vẫn bay vút nhờ **né JVM Heap hoàn toàn trên đường dữ liệu** (ghi thẳng xuống OS PageCache và đọc bằng `sendfile()` zero-copy). Ngược lại, nếu một hệ Java nhét hàng chục triệu object vào Heap để `GROUP BY` (như Elasticsearch cardinality cao), GC sẽ hành bạn ngay.

---

## Phần 3 — Thứ tự học khuyên dùng (từ gốc lên ngọn)

1. **Tuần 1 — Gốc rễ OLTP:** `MySQL InnoDB` & `PostgreSQL` (hiểu Page 16KB/8KB, B+Tree, Redo/WAL, Buffer Pool, Covering Index, Bookmark Lookup).
2. **Tuần 2 — Gốc rễ In-Memory & Log:** `Redis` (C, RAM thuần, `jemalloc`, single-threaded) + `Apache Kafka` (Append-only Log, OS PageCache, Zero-Copy `sendfile`).
3. **Tuần 3 — LSM & NoSQL:** `RocksDB` / `Cassandra` / `ScyllaDB` (Memtable → SSTable → Bloom Filter → Compaction, hiểu vì sao C++ Seastar bỏ được JVM GC).
4. **Tuần 4 — Search Engine:** `Elasticsearch` / `Lucene` (FST, Posting List, BM25, `Doc Values`, `_source`, JVM Heap vs OS PageCache).
5. **Tuần 5 — Real-time OLAP:** `Apache Doris` vs `ClickHouse` vs `DuckDB` (Columnar Segment, ZoneMap, Short Key, Dict/RLE, Delete Bitmap MoW, Late Materialization, Vectorized SIMD).
6. **Tuần 6 — NewSQL / Vector / Graph:** `TiDB` / `CockroachDB`, `Qdrant` / `Milvus`, `Neo4j` — đến lúc này áp **5 câu hỏi** là đọc hiểu trong 5 phút!

---

## Cùng series & đọc thêm

- Bài thực chiến liên quan: [Kiến trúc telemetry cho 100.000 xe điện](/posts/telemetry-architecture-100k-evs) · Ôn trắc nghiệm SQL / Redis / Kafka / RabbitMQ tại [quiz.tuquet.com](https://quiz.tuquet.com/)
- [Backend: Request, Concurrency, Queue và Reliability](/posts/ban-do-giai-phau-he-thong-backend)
- [Frontend & Browser Engine: Render, Event Loop, SSR và 60fps](/posts/ban-do-giai-phau-frontend-browser-engine)
- [Hạ tầng Linux, Docker và Kubernetes](/posts/ban-do-giai-phau-ha-tang-linux-docker-k8s)
- [AI Agent & LLM Harness: Context, KV Cache, RAG và Guardrails](/posts/ban-do-giai-phau-ai-agent-harness)
