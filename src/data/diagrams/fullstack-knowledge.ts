import type { FlowDiagramSpec } from '~/types/flow-diagram'

export const fullstackDiagrams: Record<string, FlowDiagramSpec> = {
  'fk-k8s-request': {
    id: 'fk-k8s-request',
    title: 'Luồng request từ người dùng đến DB trong Kubernetes',
    groups: [
      { id: 'k8s', label: 'Kubernetes Cluster', x: 752, y: 0, width: 256, height: 320, tone: 'accent' },
    ],
    nodes: [
      { id: 'u', label: 'Người dùng', subtitle: 'Browser / App', icon: 'user', tone: 'secondary', x: 16, y: 120, width: 160, height: 80, role: 'Điểm phát sinh HTTPS request.' },
      { id: 'cf', label: 'Cloudflare', subtitle: 'CDN / WAF', icon: 'shield', tone: 'info', x: 208, y: 120, width: 160, height: 80, role: 'Chống DDoS, SSL termination và cache tĩnh.' },
      { id: 'lb', label: 'Cloud LB', subtitle: 'L4/L7 Balancer', icon: 'gateway', tone: 'info', x: 400, y: 120, width: 156, height: 80, role: 'Phân phối tải vào cụm Ingress.' },
      { id: 'ing', label: 'Ingress', subtitle: 'API Gateway', icon: 'gateway', tone: 'primary', x: 584, y: 120, width: 144, height: 80, role: 'Định tuyến host/path đến K8s Service.' },
      { id: 'p1', label: 'Backend Pod 1', subtitle: 'Stateless', icon: 'item', tone: 'primary', x: 784, y: 32, width: 192, height: 74, role: 'Xử lý request ngang hàng qua K8s Service.' },
      { id: 'p2', label: 'Backend Pod 2', subtitle: 'Stateless', icon: 'item', tone: 'primary', x: 784, y: 124, width: 192, height: 74, role: 'Xử lý request ngang hàng qua K8s Service.' },
      { id: 'p3', label: 'Backend Pod 3', subtitle: 'Stateless', icon: 'item', tone: 'primary', x: 784, y: 216, width: 192, height: 74, role: 'Xử lý request ngang hàng qua K8s Service.' },
      { id: 'dbm', label: 'DB Primary', subtitle: 'WRITE_URL', icon: 'db', tone: 'warning', x: 1088, y: 64, width: 184, height: 82, role: 'Tiếp nhận toàn bộ câu lệnh ghi.' },
      { id: 'dbr', label: 'DB Replica', subtitle: 'READ_URL', icon: 'db', tone: 'success', x: 1088, y: 192, width: 184, height: 82, role: 'Giảm tải đọc cho Primary.' },
    ],
    edges: [
      { id: 'e1', source: 'u', target: 'cf', label: 'HTTPS' },
      { id: 'e2', source: 'cf', target: 'lb', label: 'HTTPS' },
      { id: 'e3', source: 'lb', target: 'ing' },
      { id: 'e4', source: 'ing', target: 'p1', sourceHandle: 'r-top', targetHandle: 'l' },
      { id: 'e5', source: 'ing', target: 'p2' },
      { id: 'e6', source: 'ing', target: 'p3', sourceHandle: 'r-bottom', targetHandle: 'l' },
      { id: 'e7', source: 'p1', target: 'dbm', label: 'WRITE' },
      { id: 'e8', source: 'p3', target: 'dbr', label: 'READ' },
      { id: 'e9', source: 'dbm', target: 'dbr', label: 'WAL / Binlog', sourceHandle: 'b', targetHandle: 't', dashed: true, tone: 'warning' },
    ],
  },

  'fk-replication-outbox': {
    id: 'fk-replication-outbox',
    title: 'DB Replication vs Transactional Outbox',
    groups: [
      { id: 'rep', label: 'Tầng DB · Replication', x: 0, y: 0, width: 528, height: 144, tone: 'accent' },
      { id: 'ob', label: 'Tầng App · Transactional Outbox', x: 0, y: 176, width: 1040, height: 144, tone: 'warning' },
    ],
    nodes: [
      { id: 'p', label: 'DB Primary', subtitle: 'Master write', icon: 'db', tone: 'warning', x: 24, y: 40, width: 184, height: 78, role: 'Ghi dữ liệu gốc và phát WAL/Binlog.' },
      { id: 'r', label: 'DB Replica', subtitle: 'Read copy', icon: 'db', tone: 'success', x: 320, y: 40, width: 184, height: 78, role: 'Tự động đồng bộ từ WAL/Binlog.' },
      { id: 'app', label: 'Backend', subtitle: '1 TX: Order+Outbox', icon: 'gateway', tone: 'primary', x: 24, y: 216, width: 196, height: 78, role: 'Ghi nghiệp vụ và event outbox trong cùng 1 transaction.' },
      { id: 'db', label: 'DB Service A', subtitle: 'outbox_events', icon: 'db', tone: 'warning', x: 296, y: 216, width: 184, height: 78, role: 'Lưu event bền vững trước khi đẩy sang queue.' },
      { id: 'k', label: 'Kafka / RabbitMQ', subtitle: 'Broker', icon: 'queue', tone: 'info', x: 560, y: 216, width: 196, height: 78, role: 'Worker hoặc CDC Debezium đọc outbox và publish.' },
      { id: 's2', label: 'Service B', subtitle: 'Mail / Kho', icon: 'sync', tone: 'success', x: 832, y: 216, width: 184, height: 78, role: 'Xử lý tác vụ phụ an toàn, idempotent.' },
    ],
    edges: [
      { id: 'e1', source: 'p', target: 'r', label: 'WAL / Binlog' },
      { id: 'e2', source: 'app', target: 'db', label: '1 TX' },
      { id: 'e3', source: 'db', target: 'k', label: 'CDC' },
      { id: 'e4', source: 'k', target: 's2' },
    ],
  },

  'fk-camera-ai': {
    id: 'fk-camera-ai',
    title: 'Luồng xử lý Camera RTSP + AI Worker',
    nodes: [
      { id: 'cam', label: 'Camera', subtitle: 'RTSP stream', icon: 'symptom', tone: 'info', x: 16, y: 96, width: 176, height: 80, role: 'Phát luồng video RTSP liên tục.' },
      { id: 'ing', label: 'FFmpeg / MediaMTX', subtitle: 'Ingest splitter', icon: 'gateway', tone: 'primary', x: 248, y: 96, width: 204, height: 80, role: 'Tách thành 2 nhánh: lưu trữ gốc và lấy frame AI.' },
      { id: 's3', label: 'MinIO', subtitle: 'Segment .mp4', icon: 'db', tone: 'success', x: 544, y: 16, width: 192, height: 80, role: 'Lưu trữ video gốc theo đoạn .mp4.' },
      { id: 'ai', label: 'AI Worker', subtitle: 'GPU · 1–5 FPS', icon: 'llm', tone: 'warning', x: 544, y: 160, width: 192, height: 80, role: 'Nhận diện đối tượng/hành vi trên frame đã giảm tần suất.' },
      { id: 'k', label: 'Kafka', subtitle: 'ai.detection', icon: 'queue', tone: 'info', x: 800, y: 160, width: 176, height: 80, role: 'Đẩy JSON kết quả detection bất đồng bộ.' },
      { id: 'db', label: 'Postgres / Alert', subtitle: 'Save & Notify', icon: 'issue', tone: 'danger', x: 1032, y: 160, width: 192, height: 80, role: 'Ghi sự kiện và phát cảnh báo realtime.' },
    ],
    edges: [
      { id: 'e1', source: 'cam', target: 'ing' },
      { id: 'e2', source: 'ing', target: 's3', label: '.mp4', sourceHandle: 'r-top', targetHandle: 'l' },
      { id: 'e3', source: 'ing', target: 'ai', label: '1-5 FPS', sourceHandle: 'r-bottom', targetHandle: 'l' },
      { id: 'e4', source: 'ai', target: 'k', label: 'JSON' },
      { id: 'e5', source: 'k', target: 'db' },
    ],
  },

  'fk-ev-dtc': {
    id: 'fk-ev-dtc',
    title: 'Luồng sự kiện lỗi xe (vehicle.dtc) qua Kafka fan-out',
    nodes: [
      { id: 'car', label: 'Ô tô (ECU / TCU)', subtitle: '4G / 5G', icon: 'batch', tone: 'info', x: 16, y: 160, width: 192, height: 80, role: 'Gửi mã lỗi DTC từ thiết bị trên xe qua kết nối bảo mật.' },
      { id: 'iot', label: 'IoT Broker', subtitle: 'EMQX / AWS IoT', icon: 'gateway', tone: 'primary', x: 280, y: 160, width: 192, height: 80, role: 'Xác thực mTLS và chuyển tiếp rule vào Kafka.' },
      { id: 'k', label: 'Kafka', subtitle: 'topic: vehicle.dtc', icon: 'queue', tone: 'warning', x: 544, y: 160, width: 192, height: 80, role: 'Tách 4 consumer độc lập, không chặn nhau.' },
      { id: 'db', label: 'PostgreSQL', subtitle: 'Trạng thái hiện tại', icon: 'db', tone: 'success', x: 832, y: 16, width: 204, height: 74, role: 'Consumer 1: Cập nhật trạng thái mới nhất của xe.' },
      { id: 'ts', label: 'Timescale / CH', subtitle: 'Lịch sử & thống kê', icon: 'ops', tone: 'info', x: 832, y: 112, width: 204, height: 74, role: 'Consumer 2: Tổng hợp lịch sử lỗi theo thời gian.' },
      { id: 'alt', label: 'Alert Service', subtitle: 'Lỗi nặng → Push', icon: 'issue', tone: 'danger', x: 832, y: 208, width: 204, height: 74, role: 'Consumer 3: Đẩy thông báo tới App hoặc xưởng dịch vụ.' },
      { id: 's3', label: 'MinIO / S3', subtitle: 'Log thô dài hạn', icon: 'item', tone: 'secondary', x: 832, y: 304, width: 204, height: 74, role: 'Consumer 4: Lưu trữ lạnh phục vụ đối chiếu.' },
    ],
    edges: [
      { id: 'e1', source: 'car', target: 'iot', label: 'MQTT+mTLS' },
      { id: 'e2', source: 'iot', target: 'k', label: 'Bridge' },
      { id: 'e3', source: 'k', target: 'db', sourceHandle: 'r-top', targetHandle: 'l' },
      { id: 'e4', source: 'k', target: 'ts', sourceHandle: 'r-top', targetHandle: 'l' },
      { id: 'e5', source: 'k', target: 'alt', sourceHandle: 'r-bottom', targetHandle: 'l' },
      { id: 'e6', source: 'k', target: 's3', sourceHandle: 'r-bottom', targetHandle: 'l' },
    ],
  },

  'fk-crawler-solr': {
    id: 'fk-crawler-solr',
    title: 'Hệ thống Crawler, ETL làm sạch và Full-text Search',
    groups: [
      { id: 'workers', label: 'Tầng Crawler (scale riêng)', x: 24, y: 144, width: 496, height: 144, tone: 'accent' },
      { id: 'etl', label: 'Tầng Làm sạch & Chuẩn hóa', x: 560, y: 144, width: 528, height: 224, tone: 'warning' },
    ],
    nodes: [
      { id: 'sch', label: 'Scheduler', subtitle: 'Cron / Seed URLs', icon: 'cron', tone: 'secondary', x: 24, y: 16, width: 192, height: 78, role: 'Phát lịch cào dữ liệu định kỳ.' },
      { id: 'q', label: 'Message Queue', subtitle: 'Kafka / RabbitMQ', icon: 'queue', tone: 'info', x: 288, y: 16, width: 192, height: 78, role: 'Chia job theo web_jobs và mobile_jobs.' },
      { id: 'wc', label: 'Web Crawler', subtitle: 'Scrapy / Playwright', icon: 'search', tone: 'primary', x: 48, y: 184, width: 204, height: 80, role: 'Thu thập trang web qua proxy pool.' },
      { id: 'mc', label: 'Phone Crawler', subtitle: 'Appium / Farm', icon: 'batch', tone: 'primary', x: 288, y: 184, width: 204, height: 80, role: 'Thu thập dữ liệu trên app di động.' },
      { id: 's3', label: 'MinIO / S3', subtitle: 'Raw HTML / Ảnh', icon: 'item', tone: 'secondary', x: 48, y: 344, width: 204, height: 78, role: 'Lưu bản gốc phục vụ re-parse sau này.' },
      { id: 'raw', label: 'Kafka crawl.raw', subtitle: 'Dữ liệu thô', icon: 'queue', tone: 'warning', x: 584, y: 184, width: 192, height: 78, role: 'Đầu vào cho worker làm sạch.' },
      { id: 'par', label: 'Parser / Cleaner', subtitle: 'Normalize JSON', icon: 'sync', tone: 'warning', x: 840, y: 184, width: 196, height: 78, role: 'Bóc tách, lọc nhiễu và chuẩn hóa dữ liệu.' },
      { id: 'rd', label: 'Redis', subtitle: 'Dedup / Hash', icon: 'shield', tone: 'danger', x: 840, y: 276, width: 196, height: 72, role: 'Chống trùng URL và nội dung.' },
      { id: 'clean', label: 'Kafka crawl.clean', subtitle: 'JSON chuẩn', icon: 'queue', tone: 'success', x: 584, y: 276, width: 192, height: 72, role: 'Phát bản ghi sạch cho indexer và Postgres.' },
      { id: 'solr', label: 'Apache SolrCloud', subtitle: 'Full-text Search', icon: 'search', tone: 'success', x: 320, y: 416, width: 204, height: 78, role: 'Batch index phục vụ tìm kiếm tốc độ cao.' },
      { id: 'db', label: 'PostgreSQL', subtitle: 'Metadata / SSOT', icon: 'db', tone: 'info', x: 584, y: 416, width: 196, height: 78, role: 'Lưu metadata và lịch sử chuẩn.' },
      { id: 'api', label: 'Search API', subtitle: 'User / App', icon: 'gateway', tone: 'primary', x: 48, y: 448, width: 192, height: 74, role: 'Tiếp nhận truy vấn tìm kiếm từ người dùng.' },
    ],
    edges: [
      { id: 'e1', source: 'sch', target: 'q', label: 'Jobs' },
      { id: 'e2', source: 'q', target: 'wc', sourceHandle: 'b-left', targetHandle: 't' },
      { id: 'e3', source: 'q', target: 'mc', sourceHandle: 'b', targetHandle: 't' },
      { id: 'e4', source: 'wc', target: 's3', sourceHandle: 'b', targetHandle: 't' },
      { id: 'e5', source: 'mc', target: 'raw', label: 'Raw' },
      { id: 'e6', source: 'raw', target: 'par' },
      { id: 'e7', source: 'par', target: 'rd', label: 'Dedup', sourceHandle: 'b', targetHandle: 't' },
      { id: 'e8', source: 'par', target: 'clean', label: 'JSON', sourceHandle: 'l-src', targetHandle: 'r-tgt' },
      { id: 'e9', source: 'clean', target: 'solr', label: 'Bulk', sourceHandle: 'b-left', targetHandle: 't' },
      { id: 'e10', source: 'clean', target: 'db', sourceHandle: 'b', targetHandle: 't' },
      { id: 'e11', source: 'api', target: 'solr' },
    ],
  },

  'fk-bitcask-log': {
    id: 'fk-bitcask-log',
    title: 'Bitcask: Cơ chế Ghi nối tiếp & Đọc nhảy byte',
    groups: [
      { id: 'w', label: 'Luồng GHI · SET key = value', x: 0, y: 0, width: 784, height: 144, tone: 'warning' },
      { id: 'r', label: 'Luồng ĐỌC · GET key', x: 0, y: 176, width: 784, height: 144, tone: 'accent' },
    ],
    nodes: [
      { id: 'wc', label: 'App gọi SET', subtitle: 'Write request', icon: 'item', tone: 'warning', x: 24, y: 40, width: 184, height: 78, role: 'Khởi tạo thao tác ghi cặp key/value.' },
      { id: 'log1', label: 'data.log (Disk)', subtitle: 'Append-only', icon: 'db', tone: 'warning', x: 296, y: 40, width: 192, height: 78, role: 'Ghi tuần tự nối tiếp vào cuối file log trên ổ cứng.' },
      { id: 'idx1', label: 'HashMap (RAM)', subtitle: 'key → offset', icon: 'ops', tone: 'primary', x: 568, y: 40, width: 192, height: 78, role: 'Cập nhật vị trí byte mới nhất của key trong RAM.' },
      { id: 'rc', label: 'App gọi GET', subtitle: 'Read request', icon: 'search', tone: 'info', x: 24, y: 216, width: 184, height: 78, role: 'Yêu cầu đọc giá trị theo key.' },
      { id: 'idx2', label: 'HashMap (RAM)', subtitle: 'O(1) lookup', icon: 'ops', tone: 'primary', x: 296, y: 216, width: 192, height: 78, role: 'Tra vị trí byte (offset) trong RAM chỉ 1 bước.' },
      { id: 'log2', label: 'data.log (Disk)', subtitle: '1 disk seek', icon: 'db', tone: 'success', x: 568, y: 216, width: 192, height: 78, role: 'Nhảy thẳng tới đúng offset đọc ra giá trị.' },
    ],
    edges: [
      { id: 'e1', source: 'wc', target: 'log1', label: '1. Append' },
      { id: 'e2', source: 'log1', target: 'idx1', label: '2. Offset' },
      { id: 'e3', source: 'rc', target: 'idx2', label: '1. Tra RAM' },
      { id: 'e4', source: 'idx2', target: 'log2', label: '2. Seek' },
    ],
  },

  'fk-deadlock': {
    id: 'fk-deadlock',
    title: 'Deadlock vòng tròn giữa 2 Transaction',
    nodes: [
      { id: 'a', label: 'Tx A', subtitle: 'Giữ dòng 1', icon: 'sync', tone: 'warning', x: 16, y: 32, width: 176, height: 78, role: 'Đã khóa dòng 1 và đang chờ dòng 2.' },
      { id: 'b', label: 'Tx B', subtitle: 'Giữ dòng 2', icon: 'sync', tone: 'warning', x: 16, y: 168, width: 176, height: 78, role: 'Đã khóa dòng 2 và đang chờ dòng 1.' },
      { id: 'r1', label: 'Dòng 1', subtitle: 'Locked by A', icon: 'db', tone: 'info', x: 288, y: 32, width: 176, height: 78, role: 'Tài nguyên bị Tx A nắm giữ.' },
      { id: 'r2', label: 'Dòng 2', subtitle: 'Locked by B', icon: 'db', tone: 'info', x: 288, y: 168, width: 176, height: 78, role: 'Tài nguyên bị Tx B nắm giữ.' },
      { id: 'kill', label: 'Kill 1 Tx', subtitle: 'Deadlock detector', icon: 'block', tone: 'danger', x: 560, y: 100, width: 192, height: 78, role: 'DB phát hiện vòng chờ (~1s) và hủy 1 trong 2 transaction.' },
    ],
    edges: [
      { id: 'e1', source: 'a', target: 'r1', label: '1. Khóa' },
      { id: 'e2', source: 'b', target: 'r2', label: '1. Khóa' },
      { id: 'e3', source: 'a', target: 'r2', label: '2. Chờ', sourceHandle: 'r-bottom', targetHandle: 'l-top', dashed: true, tone: 'danger' },
      { id: 'e4', source: 'b', target: 'r1', label: '2. Chờ', sourceHandle: 'r-top', targetHandle: 'l-bottom', dashed: true, tone: 'danger' },
      { id: 'e5', source: 'r2', target: 'kill', label: '~1s', tone: 'danger' },
    ],
  },

  'fk-lock-wait': {
    id: 'fk-lock-wait',
    title: 'Hàng đợi tắc nghẽn do 1 Transaction giữ Lock lâu',
    nodes: [
      { id: 'a', label: 'Tx A (treo)', subtitle: 'Quên COMMIT / gọi API', icon: 'issue', tone: 'danger', x: 16, y: 96, width: 212, height: 80, role: 'Mở transaction rồi gọi HTTP ngoài hoặc quên commit.' },
      { id: 'lock', label: 'Row/Table Lock', subtitle: 'Đang bị giữ', icon: 'shield', tone: 'warning', x: 304, y: 96, width: 196, height: 80, role: 'Điểm nghẽn chặn toàn bộ transaction phía sau.' },
      { id: 'b', label: 'Tx B', subtitle: 'Xếp hàng chờ', icon: 'cron', tone: 'secondary', x: 160, y: 232, width: 144, height: 70, role: 'Bị chặn chờ Tx A.' },
      { id: 'c', label: 'Tx C', subtitle: 'Xếp hàng chờ', icon: 'cron', tone: 'secondary', x: 328, y: 232, width: 144, height: 70, role: 'Bị chặn chờ Tx A.' },
      { id: 'd', label: 'Tx D', subtitle: 'Xếp hàng chờ', icon: 'cron', tone: 'secondary', x: 496, y: 232, width: 144, height: 70, role: 'Bị chặn chờ Tx A.' },
      { id: 'fix', label: 'pg_blocking_pids', subtitle: 'Cancel / Terminate', icon: 'case', tone: 'success', x: 576, y: 96, width: 204, height: 80, role: 'Truy ra PID đang chặn rồi hủy transaction treo.' },
    ],
    edges: [
      { id: 'e1', source: 'a', target: 'lock', label: 'Giữ Lock', tone: 'danger' },
      { id: 'e2', source: 'b', target: 'lock', sourceHandle: 't-src', targetHandle: 'b-tgt', dashed: true, tone: 'warning' },
      { id: 'e3', source: 'c', target: 'lock', sourceHandle: 't-src', targetHandle: 'b-tgt', dashed: true, tone: 'warning' },
      { id: 'e4', source: 'd', target: 'lock', sourceHandle: 't-src', targetHandle: 'b-tgt', dashed: true, tone: 'warning' },
      { id: 'e5', source: 'lock', target: 'fix', label: 'Trace' },
    ],
  },

  'fk-seq-vs-index': {
    id: 'fk-seq-vs-index',
    title: 'Seq Scan vs Index Scan khi truy vấn',
    nodes: [
      { id: 'q', label: 'SELECT Query', subtitle: 'WHERE phone = ...', icon: 'search', tone: 'info', x: 16, y: 96, width: 192, height: 80, role: 'Câu truy vấn tìm kiếm bản ghi theo cột phone.' },
      { id: 'chk', label: 'Có Index?', subtitle: 'Planner check', icon: 'policy', tone: 'warning', x: 264, y: 96, width: 176, height: 80, role: 'Query planner chọn quét toàn bảng hay đi cây B-Tree.' },
      { id: 'seq', label: 'Seq Scan', subtitle: 'Đọc 10M dòng', icon: 'issue', tone: 'danger', x: 528, y: 16, width: 196, height: 80, role: 'CPU/IO chạm 100% vì đọc tuần tự toàn bộ bảng.' },
      { id: 'idx', label: 'Index Scan', subtitle: 'Vài ms', icon: 'case', tone: 'success', x: 528, y: 168, width: 196, height: 80, role: 'Nhảy thẳng tới đúng dòng dữ liệu qua index.' },
      { id: 'fix', label: 'EXPLAIN ANALYZE', subtitle: 'pg_stat_statements', icon: 'ops', tone: 'primary', x: 800, y: 16, width: 204, height: 80, role: 'Xác định query chậm và đo chi phí trước/sau khi thêm index.' },
    ],
    edges: [
      { id: 'e1', source: 'q', target: 'chk' },
      { id: 'e2', source: 'chk', target: 'seq', label: 'Không', sourceHandle: 'r-top', targetHandle: 'l', tone: 'danger' },
      { id: 'e3', source: 'chk', target: 'idx', label: 'Có', sourceHandle: 'r-bottom', targetHandle: 'l' },
      { id: 'e4', source: 'seq', target: 'fix', label: 'Trace' },
    ],
  },

  'fk-conn-wal': {
    id: 'fk-conn-wal',
    title: '2 sự cố DB kinh điển: Hết Connection & Đầy WAL',
    groups: [
      { id: 'conn', label: 'Sự cố 1 · Hết Connection', x: 0, y: 0, width: 832, height: 144, tone: 'danger' },
      { id: 'disk', label: 'Sự cố 2 · Đầy Disk do WAL', x: 0, y: 176, width: 832, height: 144, tone: 'warning' },
    ],
    nodes: [
      { id: 'k8s', label: '50 Pods Autoscale', subtitle: '× 20 conn/pod', icon: 'batch', tone: 'warning', x: 24, y: 40, width: 196, height: 78, role: 'Mỗi Pod giữ pool riêng tạo 1.000 kết nối đồng thời.' },
      { id: 'db1', label: 'DB max_conn=500', subtitle: 'Too many clients', icon: 'issue', tone: 'danger', x: 304, y: 40, width: 196, height: 78, role: 'DB từ chối kết nối mới làm sập ứng dụng.' },
      { id: 'pgb', label: 'PgBouncer', subtitle: 'Connection pooler', icon: 'shield', tone: 'success', x: 584, y: 40, width: 204, height: 78, role: 'Gom hàng nghìn kết nối app thành pool nhỏ vào Postgres.' },
      { id: 'rep', label: 'Replica bị lỗi', subtitle: 'Ngừng kéo WAL', icon: 'issue', tone: 'warning', x: 24, y: 216, width: 196, height: 78, role: 'Replication slot vẫn giữ lại toàn bộ WAL cũ.' },
      { id: 'wal', label: 'Primary Disk 100%', subtitle: 'Sập DB', icon: 'db', tone: 'danger', x: 304, y: 216, width: 196, height: 78, role: 'Ổ cứng đầy cứng khiến DB dừng ghi hoàn toàn.' },
      { id: 'lim', label: 'max_slot_wal_keep', subtitle: 'Limit + Alert', icon: 'case', tone: 'success', x: 584, y: 216, width: 204, height: 78, role: 'Giới hạn dung lượng WAL tối đa cho mỗi slot và bật cảnh báo.' },
    ],
    edges: [
      { id: 'e1', source: 'k8s', target: 'db1', label: '1000 conn', tone: 'danger' },
      { id: 'e2', source: 'db1', target: 'pgb', label: 'Fix' },
      { id: 'e3', source: 'rep', target: 'wal', label: 'Giữ WAL', tone: 'warning' },
      { id: 'e4', source: 'wal', target: 'lim', label: 'Fix' },
    ],
  },

  'fk-tracing': {
    id: 'fk-tracing',
    title: 'Distributed Tracing theo trace_id xuyên qua HTTP & Kafka',
    nodes: [
      { id: 'u', label: 'User báo lỗi', subtitle: 'Mã abc-123', icon: 'user', tone: 'secondary', x: 16, y: 32, width: 176, height: 78, role: 'Người dùng gửi kèm mã lỗi abc-123.' },
      { id: 'gw', label: 'API Gateway', subtitle: 'Tạo trace_id', icon: 'gateway', tone: 'primary', x: 248, y: 32, width: 184, height: 78, role: 'Khởi tạo trace_id và gắn header traceparent.' },
      { id: 'o', label: 'Order Service', subtitle: 'Log + abc-123', icon: 'order', tone: 'info', x: 496, y: 32, width: 184, height: 78, role: 'Truyền tiếp traceparent qua HTTP và Kafka header.' },
      { id: 'i', label: 'Inventory Service', subtitle: 'HTTP span', icon: 'item', tone: 'info', x: 752, y: 16, width: 192, height: 74, role: 'Ghi log và span thời gian xử lý tồn kho.' },
      { id: 'p', label: 'Payment Service', subtitle: 'Kafka header', icon: 'sync', tone: 'warning', x: 752, y: 112, width: 192, height: 74, role: 'Nối mạch trace xuyên qua message bất đồng bộ.' },
      { id: 'col', label: 'Log/Trace Collector', subtitle: 'OTel / Fluent Bit', icon: 'queue', tone: 'secondary', x: 496, y: 216, width: 204, height: 78, role: 'Thu gom tập trung logs và spans từ mọi service.' },
      { id: 'ui', label: 'Grafana / Jaeger', subtitle: 'Loki / OpenSearch', icon: 'ops', tone: 'primary', x: 760, y: 216, width: 192, height: 78, role: 'Tìm đúng mã abc-123 trên 1 màn hình duy nhất.' },
      { id: 'fix', label: 'Chốt nguyên nhân', subtitle: 'Service & thời gian', icon: 'case', tone: 'success', x: 1008, y: 216, width: 192, height: 78, role: 'Thấy ngay service lỗi và đoạn tốn thời gian nhất.' },
    ],
    edges: [
      { id: 'e1', source: 'u', target: 'gw' },
      { id: 'e2', source: 'gw', target: 'o', label: 'traceparent' },
      { id: 'e3', source: 'o', target: 'i', label: 'HTTP', sourceHandle: 'r-top', targetHandle: 'l' },
      { id: 'e4', source: 'o', target: 'p', label: 'Kafka', sourceHandle: 'r-bottom', targetHandle: 'l' },
      { id: 'e5', source: 'o', target: 'col', sourceHandle: 'b', targetHandle: 't', dashed: true },
      { id: 'e6', source: 'p', target: 'col', sourceHandle: 'b', targetHandle: 't-right', dashed: true },
      { id: 'e7', source: 'col', target: 'ui' },
      { id: 'e8', source: 'ui', target: 'fix' },
    ],
  },
}
