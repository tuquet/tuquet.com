---
title: "Tổng hợp Kiến thức Backend, Database và Frontend"
date: 2026-12-25T04:38:00Z
lang: vi
duration: 12min
type: blog
art: plum
description: "Sổ tay tra cứu nhanh về giao thức, pipeline thực tế (K8s, Outbox, Camera RTSP, IoT MQTT, Crawler Solr), Storage Engine, xử lý sự cố PostgreSQL, tư duy Backend/Frontend và debug Microservices bằng OpenTelemetry."
---

[[toc]]

## 1. Giao thức giao tiếp

| Giao thức | Bản chất / Đặc điểm | Thường dùng cho bài toán nào |
| --- | --- | --- |
| **HTTP / REST** | Gọi – trả lời (Request/Response), dễ debug, phổ biến nhất | API backend/frontend thông thường, CRUD |
| **gRPC** | Nhị phân (Protobuf), chạy trên HTTP/2, rất nhanh | Các microservices nội bộ trong K8s gọi nhau |
| **WebSocket** | Kết nối 2 chiều mở liên tục qua TCP | Chat realtime, thông báo đẩy, bảng giá chứng khoán |
| **MQTT** | Rất nhẹ, mô hình Pub/Sub, chạy tốt trên mạng yếu | **IoT / Ô tô** bắn mã lỗi (DTC), GPS, trạng thái pin |
| **RTSP** | Chuyên kéo luồng video/audio từ thiết bị | Kéo luồng từ **camera IP** về server FFmpeg/MediaMTX |
| **WebRTC** | Chạy ưu tiên UDP, độ trễ cực thấp (< 0.5 giây) | Gọi video, **xem camera 360° trực tiếp** trên app/trình duyệt |

**Quy tắc chọn nhanh để bạn dễ nhớ:**

* Gửi **JSON nghiệp vụ** → `HTTP` (ngoài) / `gRPC` (nội bộ).
* Thiết bị **IoT/Xe** gửi dữ liệu nhỏ qua mạng yếu → **`MQTT`**.
* **Lưu/kéo video** từ camera về server → **`RTSP`** (vào server) → cắt file lưu **MinIO**.
* **Xem video trực tiếp** không độ trễ trên điện thoại/web → **`WebRTC`**.

---

## 2. Một số luồng kiến trúc thực tế

### 2.1. Web API trên K8s với Primary và Read Replica

```mermaid
flowchart LR
    U["Người dùng"] -->|HTTPS| CF["Cloudflare"]
    CF -->|HTTPS| LB["Cloud LB"]
    LB --> ING["Ingress / Gateway"]
    ING --> SVC["K8s Service"]

    subgraph K8S["Kubernetes Cluster"]
        direction LR
        SVC --> P1["Backend Pod 1"]
        SVC --> P2["Backend Pod 2"]
        SVC --> P3["Backend Pod 3"]
    end

    P1 & P2 & P3 -->|"WRITE_URL"| DBM["DB Primary"]
    P1 & P2 & P3 -->|"READ_URL"| DBR["DB Read Replica"]
    DBM -.->|"WAL / Binlog"| DBR
```

### 2.2. DB Replication và Transactional Outbox

```mermaid
flowchart LR
    subgraph REP["Tầng DB: Replication"]
        direction LR
        P["DB Primary"] -->|"WAL / Binlog (tự động)"| R["DB Replica"]
    end

    subgraph OB["Tầng App: Transactional Outbox"]
        direction LR
        APP["Backend"] -->|"1 Transaction: ghi Order + bảng outbox"| DB["DB Service A"]
        DB -->|"Worker / CDC (Debezium)"| K["Kafka / RabbitMQ"]
        K --> S2["Service B (Gửi mail / Trừ kho)"]
    end
```

### 2.3. Pipeline Camera RTSP, AI và Kafka

```mermaid
flowchart LR
    CAM["Camera (RTSP)"] --> ING["FFmpeg / MediaMTX"]
    ING -->|"Nhánh 1: Cắt segment .mp4"| S3["MinIO (Lưu video gốc)"]
    ING -->|"Nhánh 2: Tách frame (1-5 FPS)"| AI["AI Worker (GPU)"]
    AI -->|"Bóc JSON kết quả"| K["Kafka (event: ai.detection)"]
    K --> DB["PostgreSQL / Alert Service"]
```

### 2.4. Pipeline Ô tô IoT qua MQTT và Kafka

```mermaid
flowchart LR
    CAR["Ô tô (ECU / TCU - 4G/5G)"] -->|"MQTT + mTLS"| IOT["IoT Broker (EMQX / AWS IoT Core)"]
    IOT -->|"Rule / Bridge"| K["Kafka (topic: vehicle.dtc)"]

    K -->|"Consumer 1"| DB["PostgreSQL (Trạng thái hiện tại của xe)"]
    K -->|"Consumer 2"| TS["TimescaleDB / ClickHouse (Lịch sử & Thống kê lỗi)"]
    K -->|"Consumer 3"| ALT["Alert Service (Lỗi nặng -> Push App / Xưởng dịch vụ)"]
    K -->|"Consumer 4"| S3["MinIO / S3 (Lưu log thô dài hạn)"]
```

### 2.5. Pipeline Crawler đa nền tảng và Apache Solr

Kiến trúc cho hệ thống **crawler số lượng lớn đa nền tảng (Web + Mobile App)** đẩy dữ liệu về **Apache Solr** để tìm kiếm nhanh:

```mermaid
flowchart TD
    SCH["Scheduler (Cron / Seed URLs)"] -->|"Đẩy job"| Q["Message Queue (Kafka / RabbitMQ)"]

    subgraph WORKERS["Tầng Crawler (Scale riêng từng loại)"]
        direction LR
        Q -->|"web_jobs"| WC["Web Crawler (Scrapy / Playwright + Proxy)"]
        Q -->|"mobile_jobs"| MC["Phone Crawler (Device Farm / Emulator + Appium)"]
    end

    WC & MC -->|"Lưu HTML / JSON / Ảnh gốc"| S3["MinIO / S3 (Raw Storage)"]
    WC & MC -->|"Đẩy dữ liệu thô"| RAW["Kafka (topic: crawl.raw)"]

    subgraph ETL["Tầng Làm sạch & Chuẩn hóa"]
        direction LR
        RAW --> PAR["Parser / Cleaner Worker"]
        PAR <-->|"Check trùng URL / nội dung"| RD["Redis (Dedup / Hash)"]
        PAR -->|"JSON chuẩn"| CLEAN["Kafka (topic: crawl.clean)"]
    end

    CLEAN -->|"Batch Indexer (Bulk API)"| SOLR["Apache SolrCloud (Full-text Search)"]
    CLEAN -->|"Metadata / Lịch sử"| DB["PostgreSQL (Source of Truth)"]

    USER["Người dùng / App"] --> API["Search API"]
    API --> SOLR
```

**4 điểm mấu chốt để chạy ổn định ở quy mô lớn:**

* **Tách riêng 2 hàng đợi (Web vs Phone):** Web crawler (HTTP/Scrapy) chạy rất nhanh và rẻ; còn Phone crawler (emulator/thiết bị thật + Appium) chậm và tốn RAM/CPU hơn nhiều. Tách queue giúp autoscale số Pod Web và Phone hoàn toàn độc lập trên K8s.
* **Bắt buộc có Redis khử trùng (Deduplication):** Lưu hash của URL/nội dung (hoặc Bloom Filter) vào Redis để không crawl lặp lại và không đẩy dữ liệu trùng vào Solr gây phình ổ cứng.
* **Luôn ghi vào Solr theo lô (Batch / Bulk Indexing):** Tuyệt đối không bắn từng document lẻ liên tục vào Solr (sẽ làm chậm và quá tải quá trình commit index). Gom **500–1.000 document mỗi batch** rồi đẩy 1 lần.
* **Lưu bản gốc (Raw) ở MinIO trước khi parse:** Khi giao diện Web/App nguồn đổi cấu trúc khiến parser bóc thiếu trường, chỉ cần sửa lại code Parser và chạy lại từ file gốc trong MinIO — **không phải đi crawl lại từ đầu**.

---

## 3. Bên trong Database

### 3.1. Kiến trúc mini Key-Value DB theo mô hình Bitcask

Sơ đồ hoạt động của một **mini Key-Value DB** (dựa trên kiến trúc **Bitcask** — đơn giản, ghi cực nhanh và đọc chỉ tốn 1 lần tra đĩa):

```mermaid
flowchart LR
    subgraph W["Luồng GHI: SET key = value"]
        direction LR
        WC["App gọi SET"] -->|"1. Ghi nối tiếp (append)"| LOG1["data.log (Ổ cứng)"]
        LOG1 -->|"2. Cập nhật vị trí byte"| IDX1["HashMap (RAM: key -> offset)"]
    end

    subgraph R["Luồng ĐỌC: GET key"]
        direction LR
        RC["App gọi GET"] -->|"1. Tra offset"| IDX2["HashMap (RAM)"]
        IDX2 -->|"2. Nhảy thẳng tới byte đó"| LOG2["data.log (Ổ cứng)"]
    end
```

1. **Ghi (`SET "user:1" = "Tu"`):**
   * Không tìm hay ghi đè chỗ cũ trên ổ cứng. DB chỉ **nối thêm 1 dòng** vào cuối file `data.log` (ví dụ tại byte số `1024`).
   * Ngay sau đó, cập nhật vào `HashMap` trên RAM: `"user:1" → offset 1024`.
   * Nếu sau này bạn gọi `SET "user:1" = "Nam"`, nó lại **nối thêm** vào cuối file (byte `2048`) và sửa RAM thành `"user:1" → offset 2048` (dòng cũ ở `1024` coi như rác).
2. **Đọc (`GET "user:1"`):**
   * Tra `"user:1"` trong `HashMap` trên RAM → biết ngay nằm ở byte `2048`.
   * Ra lệnh cho ổ cứng **nhảy thẳng (`seek`)** tới đúng byte `2048` của `data.log` và đọc ra `"Nam"`.
3. **Xóa (`DELETE "user:1"`):**
   * Vì file chỉ ghi nối tiếp, DB không xóa dòng cũ mà ghi thêm 1 dòng đặc biệt gọi là **Tombstone** (`"user:1" = <DELETED>`), đồng thời xóa `"user:1"` khỏi `HashMap` trên RAM.
4. **Khởi động lại (Crash Recovery):**
   * Vì RAM mất sạch khi tắt máy, lúc bật DB lên nó sẽ **đọc lướt `data.log` từ đầu tới cuối** để dựng lại `HashMap` trên RAM. Dòng nào xuất hiện sau (hoặc là Tombstone) sẽ ghi đè dòng cũ.
5. **Dọn rác (Compaction — chạy nền):**
   * Để `data.log` không phình vô hạn vì các bản ghi cũ bị ghi đè/xóa, định kỳ một worker sẽ đọc `data.log`, **chỉ giữ lại giá trị mới nhất của từng key**, ghi sang một file mới gọn gàng rồi xóa file cũ.

Nếu để ý, bạn sẽ thấy **cách nối tiếp file (`append-only`)** ở đây chính là nguyên lý nền tảng đứng sau **Kafka** và **WAL (Write-Ahead Log)** của PostgreSQL — chỉ khác là các hệ thống lớn bổ sung thêm nén dữ liệu, khóa đồng thời, replication và phân mảnh (sharding).

### 3.2. Các trường phái Storage Engine

| Trường phái | Cách lưu trên ổ cứng | Điểm mạnh nhất | Đại diện nổi tiếng |
| --- | --- | --- | --- |
| **1. Hash Index + Log** (Bitcask) | Append-only file + `HashMap` trên RAM | Siêu đơn giản, đọc/ghi `key` cực nhanh (1 lần tra đĩa) | Bitcask, Riak |
| **2. LSM-Tree** | Ghi vào RAM (`MemTable`) → xả thành các file đã sắp xếp (`SSTable`) chỉ đọc + gộp dần (`Compaction`) | **Ghi siêu khủng** (chịu tải write cực lớn), không cần giữ toàn bộ key trong RAM | **Cassandra, ScyllaDB, RocksDB, LevelDB** |
| **3. B-Tree / B+Tree** | Chia ổ cứng thành các trang cố định (4KB–16KB), sắp xếp dạng cây để tìm và sửa tại chỗ *(kèm WAL chống mất điện)* | **Đọc ổn định, tìm theo khoảng (`BETWEEN`, `ORDER BY`) cực tốt** | **PostgreSQL, MySQL (InnoDB), SQLite** |
| **4. Columnar (Theo cột)** | Gom toàn bộ giá trị của **cùng 1 cột** nằm cạnh nhau thay vì theo từng dòng | Nén siêu nhỏ, **thống kê/tính `SUM`/`AVG` hàng tỷ dòng** cực nhanh | **ClickHouse, BigQuery, DuckDB, Parquet** |
| **5. Index chuyên biệt** | **Inverted Index** (từ → danh sách tài liệu) hoặc **Vector Index** (HNSW cho AI) | Tìm kiếm full-text gần đúng, tìm ảnh/văn bản giống nhau cho AI | **Elasticsearch/OpenSearch**, **Qdrant / Milvus / pgvector** |

**Mẹo nhớ cực nhanh:**

* Nghiệp vụ thường ngày, cần `JOIN` & giao dịch chuẩn → **B-Tree** (`PostgreSQL`, `MySQL`).
* Ghi log/telemetry cực lớn → **LSM-Tree** (`Cassandra`, `ScyllaDB`).
* Vẽ dashboard, báo cáo dữ liệu khổng lồ → **Columnar** (`ClickHouse`).
* Tìm kiếm chữ / gợi ý sản phẩm → **Inverted Index** (`Elasticsearch`).
* Lưu trí nhớ / tìm kiếm ngữ nghĩa cho AI → **Vector Index** (`Qdrant`, `pgvector`).

### 3.3. Các loại Index trong PostgreSQL

* **`B-Tree` (mặc định):** Tìm chính xác (`=`) và tìm theo khoảng (`>`, `<`, `BETWEEN`, `ORDER BY`).
* **`Hash`:** Chỉ tìm bằng (`=`), gọn và nhanh cho so khớp chính xác.
* **`GIN` (Inverted Index):** Tìm full-text, tìm kiếm trong cột `JSONB` hoặc mảng (`array`).
* **`GiST`:** Tìm dữ liệu không gian/bản đồ (gần vị trí GPS nào nhất).
* **`BRIN`:** Siêu nhẹ cho bảng dữ liệu cực lớn đã được sắp xếp theo thời gian (`created_at`).
* **`HNSW / IVFFlat` (qua extension `pgvector`):** Tìm kiếm vector cho AI.

**Tóm lại:**

* **Storage Engine** quyết định cách DB **ghi và lưu file trên ổ cứng** (theo dòng, theo cột, hay append-only).
* **Index** là **"mục lục"** dựng thêm bên trên dữ liệu đó để tra cứu nhanh — 1 DB như PostgreSQL có thể gắn nhiều loại "mục lục" khác nhau cho cùng 1 bảng.

---

## 4. Xử lý sự cố Database trên Production

Khi DB gặp sự cố trên production, 90% trường hợp rơi vào **4 nhóm lỗi kinh điển** dưới đây.

### 4.1. Deadlock

* **Bản chất:** Transaction A giữ dòng 1 và chờ dòng 2; Transaction B giữ dòng 2 và chờ dòng 1 → cả hai kẹt vĩnh viễn. DB sẽ tự phát hiện sau ~1 giây và **giết 1 trong 2** để giải thoát.
* **Dấu hiệu:** App báo lỗi `ERROR: deadlock detected` ngẫu nhiên khi có nhiều người cùng sửa dữ liệu (ví dụ trừ tồn kho, chuyển tiền).
* **Cách trace:** Bật `log_lock_waits = on` trong Postgres rồi xem **log của DB**. Postgres sẽ in ra chính xác:
  * PID nào đang chờ PID nào
  * Đúng 2 câu lệnh SQL đang cắn nhau.
* **Cách sửa (bên Dev):** Luôn cập nhật các bản ghi theo **cùng một thứ tự cố định** (ví dụ luôn `ORDER BY id ASC` trước khi `UPDATE`/`SELECT FOR UPDATE`).

### 4.2. Process treo, Lock Wait và idle in transaction

* **Bản chất:** Một transaction mở ra, khóa một bảng/dòng nhưng **chưa chịu `COMMIT` hoặc `ROLLBACK`** (thường do code gọi HTTP API bên ngoài hoặc bị lỗi bỏ quên đóng transaction). Các request khác đến sau phải xếp hàng chờ → **cảm giác như cả hệ thống bị treo**.
* **Dấu hiệu:** CPU DB thấp nhưng API timeout hàng loạt, số connection tăng vọt.
* **Cách trace đúng (chạy ngay trong `psql`):**

```sql
-- Tìm các query đang chạy lâu hoặc bị kẹt (idle in transaction)
SELECT pid, state, wait_event_type, wait_event,
       now() - query_start AS duration, query
FROM pg_stat_activity
WHERE state != 'idle'
ORDER BY duration DESC;
```

```sql
-- Xem chính xác PID nào đang CHẶN PID nào
SELECT pid, pg_blocking_pids(pid) AS blocked_by, query
FROM pg_stat_activity
WHERE cardinality(pg_blocking_pids(pid)) > 0;
```

* **Xử lý nóng (cứu hệ thống trước):** Tìm PID thủ phạm (`blocked_by` rỗng nhưng đang chặn hàng loạt người khác) và ngắt an toàn:
  * Nhẹ nhàng (hủy query hiện tại): `SELECT pg_cancel_backend(<PID>);`
  * Dứt khoát (đóng luôn connection): `SELECT pg_terminate_backend(<PID>);`
* **Phòng ngừa:** Đặt `idle_in_transaction_session_timeout = '30s'` và `statement_timeout = '10s'` để không bao giờ bị 1 process treo kéo sập DB.

### 4.3. Slow Query

* **Dấu hiệu:** CPU hoặc Disk I/O vọt lên 100%, một số API chậm đột biến dù lượng user không tăng.
* **Cách trace:**
  1. Bật extension **`pg_stat_statements`** để tìm top các query tốn tổng thời gian nhất.
  2. Lấy câu query nghi phạm ra chạy **`EXPLAIN (ANALYZE, BUFFERS)`** (chỉ chạy thử với `SELECT` hoặc trên staging) để xem nó có bị **`Seq Scan`** (quét toàn bộ bảng vì thiếu index) không.

### 4.4. Hết Connection, đầy ổ cứng và Bloat

* **Hết connection:** App báo `too many clients already` → check `SELECT count(*) FROM pg_stat_activity;` → giải pháp lâu dài là đặt **PgBouncer**.
* **Disk đầy đột ngột:** Thường do **WAL log** bị kẹt (vì Replication Slot chết) hoặc **log DB** không rotate → check `df -h` và `du -sh` trên node DB.

### 4.5. Quy trình phản xạ nhanh

Khi nhận cảnh báo "DB chậm/treo":

1. Xem **Dashboard (Grafana):** Kiểm tra **CPU, Disk I/O, RAM, số Connection**.
2. Chạy **`pg_stat_activity`** tìm query chạy lâu, `idle in transaction`, và `pg_blocking_pids`.
3. Xử lý nóng (cancel/terminate thủ phạm nếu đang làm nghẽn production).
4. Lưu lại câu SQL + log gửi đội Dev tối ưu index hoặc transaction.

### 4.6. Sơ đồ minh họa các nhóm lỗi

#### 4.6.1. Deadlock (Khóa chéo nhau)

```mermaid
flowchart LR
    A["Tx A"] -->|"1. Khóa dòng 1"| R1["Dòng 1"]
    B["Tx B"] -->|"1. Khóa dòng 2"| R2["Dòng 2"]
    A -.->|"2. Chờ dòng 2"| R2
    B -.->|"2. Chờ dòng 1"| R1
    R2 -->|"DB phát hiện ~1s"| KILL["Kill 1 trong 2 Tx"]
```

#### 4.6.2. Process treo (`idle in transaction` / Lock Wait)

```mermaid
flowchart TD
    A["Tx A (Mở Tx, gọi API ngoài / quên COMMIT)"] -->|"Giữ Lock bảng/dòng"| LOCK["Lock đang bị giữ"]
    B["Tx B"] -.->|"Xếp hàng chờ"| LOCK
    C["Tx C"] -.->|"Xếp hàng chờ"| LOCK
    D["Tx D"] -.->|"Xếp hàng chờ"| LOCK
    LOCK --> FIX["Trace: pg_blocking_pids -> Cancel / Terminate PID A"]
```

#### 4.6.3. Slow Query (Thiếu Index → Quét toàn bộ bảng)

```mermaid
flowchart LR
    Q["App gọi SELECT WHERE phone=..."] --> CHK{"Có Index?"}
    CHK -->|"Không"| SEQ["Seq Scan (Đọc 10 triệu dòng -> CPU/IO 100%)"]
    CHK -->|"Có"| IDX["Index Scan (Nhảy thẳng đúng dòng -> vài ms)"]
    SEQ --> FIX["Trace: pg_stat_statements + EXPLAIN ANALYZE"]
```

#### 4.6.4. Hết Connection và đầy Disk (WAL bị kẹt)

```mermaid
flowchart TD
    subgraph CONN["Hết Connection"]
        direction LR
        K8S["K8s autoscale 50 Pods"] -->|"Mỗi Pod 20 conn"| DB1["DB max_conn=500 -> Lỗi too many clients"]
        DB1 --> PGB["Giải pháp: Đặt PgBouncer ở giữa"]
    end

    subgraph DISK["Đầy Disk do WAL"]
        direction LR
        REP["Replica bị tắt/lỗi"] -->|"Slot giữ WAL cũ"| WAL["Ổ cứng Primary đầy 100% -> Sập DB"]
        WAL --> LIM["Giải pháp: max_slot_wal_keep_size + Alert"]
    end
```

---

## 5. Tư duy cốt lõi về Backend và System Design

Khi phỏng vấn hoặc trao đổi kỹ thuật về Backend / System Design, không có một đáp án duy nhất đúng cho mọi hệ thống. Những nguyên tắc dưới đây giúp trả lời **chắc, thực tế và đúng tầm** trước gần như mọi câu hỏi.

### 5.1. Sáu nguyên tắc cốt lõi

1. **Mở đầu bằng "Tùy thuộc vào bài toán & đánh đổi (Trade-off)"**
   Đừng vội chọn công nghệ. Hãy hỏi ngược lại hoặc chốt giả định: *lượng traffic bao nhiêu (RPS), đọc nhiều hay ghi nhiều (Read/Write ratio), độ trễ chấp nhận được là bao nhiêu, và có cho phép mất/lệch dữ liệu tạm thời không?*
2. **Bắt đầu đơn giản, chỉ phức tạp khi có điểm nghẽn thật**
   Luôn ưu tiên: *Monolith sạch + 1 PostgreSQL + Redis + Index chuẩn* trước khi nghĩ tới *Microservices, Kafka hay Sharding*. Câu nói ghi điểm mạnh: *"Mình sẽ đo đạc (benchmark/profiling) để tìm đúng bottleneck thay vì tối ưu sớm."*
3. **Mặc định mạng và dịch vụ bên ngoài sẽ luôn lỗi**
   Với bất kỳ lời gọi nào ra ngoài (DB, Redis, API bên thứ 3), luôn nhắc tới **4 lớp phòng vệ**: *Timeout*, *Retry (Exponential Backoff + Jitter)*, *Circuit Breaker / Fallback*, và *Idempotency* (gọi lại không làm sai dữ liệu).
4. **Tách rõ Compute (Stateless) và Data (Stateful)**
   * **Stateless (Backend / Worker):** dễ nhân bản ngang bằng K8s.
   * **Stateful (DB / Kafka / Cache):** scale khó hơn nhiều → luôn cân nhắc *Connection Pooling (PgBouncer)*, *Read Replica*, *Caching* và *Backup/PITR*.
5. **Tác vụ nặng thì đẩy sang bất đồng bộ (Async)**
   Bất cứ việc gì không cần trả kết quả ngay cho user (gửi email, xuất file, xử lý ảnh/AI, đồng bộ sang hệ thống khác) thì trả về `202 Accepted` và đẩy vào **Queue (Kafka / RabbitMQ)** cho worker xử lý ngầm.
6. **Bảo mật & Quan sát được (Observability) ngay từ đầu**
   Luôn khép câu trả lời bằng việc làm sao biết hệ thống đang sống hay chết: *Structured Logging (kèm `request_id`/`trace_id`), Metrics (Prometheus/Grafana), Healthcheck (`/healthz`, `/readyz`), và không hardcode secret.*

### 5.2. Công thức trả lời 4 bước

`Chốt yêu cầu & quy mô` → `Vẽ luồng cơ bản (Happy Path)` → `Chỉ ra điểm nghẽn & cách scale` → `Xử lý khi lỗi + cách giám sát (Monitoring/Alert)`.

---

## 6. Tư duy cốt lõi về Frontend

Các câu hỏi phỏng vấn hay thảo luận kiến trúc về Frontend đều xoay quanh trải nghiệm người dùng, hiệu năng trình duyệt và quản lý trạng thái.

### 6.1. Sáu nguyên tắc cốt lõi

1. **Tách rõ Server State và Client State**
   * **Server State (dữ liệu từ API):** Quản lý bằng công cụ chuyên dụng (*TanStack Query / SWR*) để tự lo caching, refetch, deduplicate và sync thay vì nhét bừa vào global store.
   * **Client State (trạng thái UI như modal, filter, theme):** Giữ cục bộ nhất có thể (*local state / URL query params*), chỉ đưa lên store toàn cục (*Pinia / Zustand*) khi thật sự nhiều nơi cùng dùng.
2. **Luôn xử lý đủ 4 trạng thái của giao diện**
   Mỗi màn hình/component gọi API phải tính trước đủ: **Loading (skeleton/spinner)**, **Empty (không có dữ liệu)**, **Error (có nút retry)**, và **Success**. Kèm theo **Optimistic UI** cho các thao tác tương tác nhanh (like, toggle) nếu muốn app có cảm giác mượt tức thì.
3. **Tối ưu hiệu năng dựa trên đo đạc (Core Web Vitals)**
   Không tối ưu bừa bằng `memo` khắp nơi. Hãy đo bằng Lighthouse/DevTools và bám vào điểm nghẽn thật:
   * Giảm kích thước JS bundle (*code splitting, lazy loading, tree-shaking*).
   * Tối ưu ảnh & asset (*WebP/AVIF, lazy load ảnh, CDN*).
   * Tránh render lại thừa và dùng **virtualization** khi hiển thị danh sách hàng nghìn dòng.
4. **Chọn đúng chiến lược render theo loại trang**
   * **Static / CDN (SSG / SPA):** Trang giới thiệu, dashboard nội bộ không cần SEO → build tĩnh đẩy thẳng lên CDN (rẻ, nhanh nhất).
   * **SSR / Streaming:** Trang thương mại điện tử, tin tức cần **SEO** và hiển thị nội dung đầu trang nhanh (LCP tốt).
5. **Mặc định mạng yếu và user sẽ thao tác liên tục**
   Luôn nhắc tới **Debounce / Throttle** (ô search, scroll), **AbortController** (hủy request cũ tránh race condition khi user gõ nhanh), **Pagination / Infinite Scroll**, và **Error Boundary** (1 widget lỗi không làm trắng cả trang).
6. **Bảo mật & Accessibility (A11y) cơ bản**
   Không tin dữ liệu từ client (validate ở cả FE lẫn BE), phòng chống **XSS** (tránh render HTML thô không sanitize), lưu token an toàn (**HttpOnly Cookie** khi có thể), dùng semantic HTML và hỗ trợ bàn phím cơ bản.

### 6.2. Công thức trả lời 4 bước

`Chốt luồng UI & 4 trạng thái` → `Chọn chỗ đặt State (URL / Local / Server)` → `Tối ưu tải & render (Bundle / Lazy / Virtualize)` → `Chống lỗi (Debounce / Cancel / Error Boundary)`.

### 6.3. So sánh nhanh React và Vue 3 (Composition API)

| Mục đích | React | Vue 3 (Composition API) | Ghi chú |
| :--- | :--- | :--- | :--- |
| **State cục bộ** | `useState` | `ref` / `reactive` | Đều lưu trong RAM, đổi giá trị sẽ cập nhật UI |
| **Cache giá trị tính toán** | `useMemo` | `computed` | `computed` tự bắt dependency, không cần truyền mảng deps |
| **Cache tham chiếu hàm** | `useCallback` | Không cần | `<script setup>` chỉ chạy 1 lần nên hàm không bị tạo lại mỗi lần update |
| **Chặn render lại component** | `React.memo` | Mặc định / `v-memo` | Vue tự bỏ qua update nhờ reactivity; `v-memo` dùng khi cần tối ưu tay |
| **Theo dõi & side effect** | `useEffect` | `watch` / `watchEffect` | `watch` chỉ định nguồn cụ thể; `watchEffect` tự theo dõi biến dùng bên trong |
| **Truy cập DOM / biến không render** | `useRef` | `useTemplateRef` / biến `let` thường | Biến thường trong `<script setup>` sống xuyên suốt mà không kích hoạt render |
| **Chia sẻ state theo cây component** | `useContext` | `provide` / `inject` | Dùng để tránh truyền props qua quá nhiều tầng |
| **Global store** | Zustand / Redux | Pinia | Đều là stateful trong RAM, muốn giữ sau F5 phải dùng persist |

Khác biệt lớn nhất là cơ chế hoạt động: **React** chạy lại toàn bộ hàm component mỗi khi state đổi nên phải tự tay cache bằng `useMemo`, `useCallback`, `React.memo`; còn **Vue** dùng Proxy để theo dõi chính xác biến nào đang gắn với phần DOM nào nên phần lớn việc tránh vẽ lại thừa đã được làm tự động.

---

## 7. Debug và theo dõi hệ thống Microservices

### 7.1. Ý tưởng cốt lõi

Debug Microservices khó nhất là một request chạy qua nhiều service khác nhau, không biết nó chết ở đâu. Cách giải đơn giản giống như **mã vận đơn**:

> **Ngay khi request bước vào cửa (API Gateway), sinh 1 mã `trace_id` duy nhất → truyền mã này đi qua *mọi* service → in kèm vào *mọi* dòng log.**

Khi có lỗi, chỉ cần gõ đúng mã đó vào một màn hình tìm kiếm chung là thấy trọn hành trình request: đi qua service nào, dừng ở đâu, tốn bao nhiêu mili-giây.

```mermaid
flowchart TD
    U["Người dùng báo lỗi (kèm mã abc-123)"] --> GW["API Gateway (tạo trace_id: abc-123)"]
    GW -->|"HTTP header: traceparent"| O["Order Service (ghi log kèm abc-123)"]
    O -->|"HTTP header: traceparent"| I["Inventory Service (ghi log kèm abc-123)"]
    O -->|"Kafka header: abc-123"| P["Payment Service (ghi log kèm abc-123)"]

    O & I & P -.-> COL["Thu gom log/trace (Fluent Bit / OpenTelemetry)"]
    COL --> UI["1 màn hình tra cứu (Grafana Loki / OpenSearch / Jaeger)"]
    UI --> FIX["Tìm abc-123 -> thấy ngay service lỗi và thời gian chạy"]
```

### 7.2. Bốn thói quen giúp tìm lỗi nhanh

1. **Ghi log dạng JSON thay vì chữ thường (`console.log`)**
   Chữ thường rất khó lọc khi có hàng triệu dòng. Log JSON cho phép lọc thẳng theo `trace_id`, `level` hay `order_id`:
   ```json
   {"level":"error","trace_id":"abc-123","order_id":42,"msg":"OUT_OF_STOCK"}
   ```
2. **Trả mã `X-Request-Id` về cho Frontend**
   Khi người dùng chụp màn hình báo lỗi hoặc gửi ticket kèm mã này, đội kỹ thuật tra ra đúng request trong vài giây thay vì hỏi lại *"anh bấm lúc mấy giờ?"*.
3. **Dùng OpenTelemetry (OTel) để khỏi viết tay từng chỗ**
   Thay vì tự tay chép `trace_id` vào từng lời gọi API, Kafka hay query DB, gắn thư viện **OpenTelemetry** để nó tự động truyền và đính kèm mã qua HTTP, Kafka và PostgreSQL.
4. **Gom log về một chỗ duy nhất**
   Không SSH vào từng container/pod đọc file rời rạc. Dùng collector (`Fluent Bit` / `OpenTelemetry Collector`) đẩy toàn bộ về một giao diện tập trung (`Grafana Loki`, `OpenSearch`, `Jaeger`).

### 7.3. Ba cột trụ khi debug (Metrics, Traces, Logs)

| Cột trụ | Trả lời câu hỏi | Ví dụ | Công cụ phổ biến |
| :--- | :--- | :--- | :--- |
| **Metrics** | Hệ thống **có đang gặp vấn đề không?** | CPU vọt 95%, tỷ lệ lỗi 5xx tăng đột biến | Prometheus, Grafana |
| **Traces** | Request **đang chậm hoặc chết ở service nào?** | Đi qua Gateway 5ms → Order 20ms → Inventory treo 3s | Jaeger, Grafana Tempo |
| **Logs** | **Dòng code / dữ liệu cụ thể nào** gây lỗi? | `order_id: 42`, `OUT_OF_STOCK`, stack trace | Grafana Loki, OpenSearch |
