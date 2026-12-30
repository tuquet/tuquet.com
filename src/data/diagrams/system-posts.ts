import type { FlowDiagramSpec } from '~/types/flow-diagram'

export const ev60fpsPipelineDiagram: FlowDiagramSpec = {
  id: 'ev-60fps-pipeline',
  title: 'Pipeline tách việc nặng khỏi Main Thread (60 FPS)',
  nodes: [
    { id: 'ws', label: 'WebSocket Stream', subtitle: 'Binary Protobuf', icon: 'queue', tone: 'info', x: 16, y: 112, width: 196, height: 82, role: 'Luồng dữ liệu mật độ cao từ hàng nghìn xe điện gửi mỗi 500ms.' },
    { id: 'worker', label: 'Web Worker', subtitle: 'Decode & Dedup', icon: 'gateway', tone: 'primary', x: 272, y: 112, width: 196, height: 82, role: 'Giải mã Protobuf, loại trùng và nội suy vị trí ngoài Main Thread.' },
    { id: 'store', label: 'Transient Store', subtitle: '60Hz rAF batches', icon: 'db', tone: 'warning', x: 528, y: 112, width: 196, height: 82, role: 'Zustand store cập nhật theo nhịp requestAnimationFrame, không kích hoạt re-render React.' },
    { id: 'canvas', label: 'Offscreen Canvas', subtitle: 'WebGL Map Layer', icon: 'ops', tone: 'success', x: 784, y: 32, width: 204, height: 82, role: 'Vẽ marker xe và đường trail mượt trên GPU.' },
    { id: 'dom', label: 'Direct DOM Refs', subtitle: 'km/h & SoC%', icon: 'symptom', tone: 'success', x: 784, y: 192, width: 204, height: 82, role: 'Ghi trực tiếp textContent qua ref để tránh diff Virtual DOM.' },
  ],
  edges: [
    { id: 'e1', source: 'ws', target: 'worker', label: 'Protobuf' },
    { id: 'e2', source: 'worker', target: 'store', label: '60Hz batch' },
    { id: 'e3', source: 'store', target: 'canvas', sourceHandle: 'r-top', targetHandle: 'l' },
    { id: 'e4', source: 'store', target: 'dom', sourceHandle: 'r-bottom', targetHandle: 'l' },
  ],
}

export const ev100kIngestionDiagram: FlowDiagramSpec = {
  id: 'ev-100k-ingestion',
  title: 'Kiến trúc tiếp nhận telemetry 100.000+ xe điện',
  nodes: [
    { id: 'ev', label: '100,000+ EVs', subtitle: 'MQTT / WSS', icon: 'batch', tone: 'info', x: 16, y: 112, width: 192, height: 82, role: 'Thiết bị xe đệm dữ liệu cục bộ khi mất sóng rồi dồn về cùng lúc khi có 4G/5G.' },
    { id: 'gw', label: 'Ingestion Gateway', subtitle: 'Cluster', icon: 'gateway', tone: 'primary', x: 272, y: 112, width: 204, height: 82, role: 'Nhận kết nối MQTT/WSS, xác thực và đẩy thẳng vào hàng đợi đệm.' },
    { id: 'kafka', label: 'Apache Kafka', subtitle: 'Burst buffer', icon: 'queue', tone: 'warning', x: 544, y: 112, width: 192, height: 82, role: 'Hấp thụ spike khi hàng vạn xe reconnect đồng thời mà không làm nghẽn DB.' },
    { id: 'stream', label: 'Anomaly Streamer', subtitle: 'Real-time alerts', icon: 'issue', tone: 'danger', x: 800, y: 32, width: 208, height: 82, role: 'Phát hiện lỗi pin, nhiệt độ hoặc va chạm ngay trên luồng sự kiện.' },
    { id: 'tsdb', label: 'Time-Series DB', subtitle: 'Hot storage', icon: 'db', tone: 'success', x: 800, y: 192, width: 208, height: 82, role: 'Ghi batch theo lô để giữ I/O đĩa ổn định và truy vấn lịch sử nhanh.' },
  ],
  edges: [
    { id: 'e1', source: 'ev', target: 'gw', label: 'MQTT/WSS' },
    { id: 'e2', source: 'gw', target: 'kafka', label: 'Buffer' },
    { id: 'e3', source: 'kafka', target: 'stream', sourceHandle: 'r-top', targetHandle: 'l' },
    { id: 'e4', source: 'kafka', target: 'tsdb', sourceHandle: 'r-bottom', targetHandle: 'l' },
  ],
}

export const flashSaleTicketingDiagram: FlowDiagramSpec = {
  id: 'flash-sale-ticketing',
  title: 'Luồng giữ vé flash sale & xuất QR ký HMAC offline',
  nodes: [
    { id: 'app', label: 'Mobile / WebView', subtitle: 'Partner client', icon: 'user', tone: 'info', x: 16, y: 80, width: 192, height: 82, role: 'Người dùng mua vé qua app di động hoặc WebView đối tác.' },
    { id: 'wait', label: 'Waiting Room', subtitle: 'Traffic buffer', icon: 'cron', tone: 'warning', x: 288, y: 80, width: 184, height: 82, role: 'Hấp thụ đỉnh tải bằng hàng đợi ảo và cấp token hợp lệ.' },
    { id: 'gw', label: 'API Gateway', subtitle: 'Rate limiter', icon: 'gateway', tone: 'primary', x: 560, y: 80, width: 184, height: 82, role: 'Kiểm tra queue token và chặn request vượt ngưỡng.' },
    { id: 'redis', label: 'Redis + Lua', subtitle: '10m atomic lease', icon: 'sync', tone: 'danger', x: 848, y: 80, width: 188, height: 82, role: 'Khóa giữ tồn kho nguyên tử trong 10 phút, chống bán quá số vé.' },
    { id: 'return', label: 'Inventory Return', subtitle: 'TTL / Cancelled', icon: 'queue', tone: 'secondary', x: 848, y: 240, width: 188, height: 80, role: 'Tự trả vé về kho ngay khi hết hạn 10 phút hoặc hủy đơn.' },
    { id: 'pay', label: 'Payment Gateway', subtitle: 'Webhook verified', icon: 'order', tone: 'warning', x: 1120, y: 80, width: 192, height: 82, role: 'Thanh toán bất đồng bộ và xác thực webhook chữ ký.' },
    { id: 'pg', label: 'PostgreSQL DB', subtitle: 'Signed QR pass', icon: 'db', tone: 'success', x: 1408, y: 80, width: 192, height: 82, role: 'Ghi nhận đơn chính thức và sinh mã QR ký HMAC-SHA256 quét offline.' },
  ],
  edges: [
    { id: 'e1', source: 'app', target: 'wait' },
    { id: 'e2', source: 'wait', target: 'gw', label: 'Token' },
    { id: 'e3', source: 'gw', target: 'redis', label: 'Lease 10m' },
    { id: 'e4', source: 'redis', target: 'return', label: 'TTL expired', sourceHandle: 'b', targetHandle: 't', dashed: true, tone: 'warning' },
    { id: 'e5', source: 'redis', target: 'pay', label: 'Held' },
    { id: 'e6', source: 'pay', target: 'pg', label: 'Webhook' },
  ],
}

export const zeroTrustTunnelDiagram: FlowDiagramSpec = {
  id: 'zero-trust-tunnel',
  title: 'Kiến trúc đường hầm Zero-Trust (0 cổng mở inbound)',
  groups: [
    { id: 'edge', label: 'Front-Line Shield · Cloudflare Anycast Edge', x: 256, y: 16, width: 320, height: 184, tone: 'accent' },
    { id: 'origin', label: 'Internal Server · Home Lab / VPS (100% Closed Perimeter)', x: 672, y: 16, width: 320, height: 184, tone: 'warning' },
  ],
  nodes: [
    { id: 'client', label: 'Internet Clients', subtitle: 'Users & Scanners', icon: 'user', tone: 'secondary', x: 16, y: 64, width: 192, height: 82, role: 'Lưu lượng người dùng thật lẫn bot quét lỗ hổng ngoài Internet.' },
    { id: 'cf', label: 'Cloudflare WAF', subtitle: '80/443 + OTP Auth', icon: 'shield', tone: 'info', x: 288, y: 64, width: 256, height: 96, role: 'Chống DDoS đa Gbps, chặn SQLi/XSS và bắt buộc xác thực Email/OTP (Zero Trust).' },
    { id: 'vps', label: 'Private Origin', subtitle: 'localhost:3000', icon: 'db', tone: 'success', locked: true, x: 704, y: 64, width: 256, height: 96, role: 'Không mở port inbound nào; chỉ chủ động giữ kết nối outbound mã hóa lên Cloudflare.' },
  ],
  edges: [
    { id: 'e1', source: 'client', target: 'cf', label: 'HTTPS' },
    { id: 'e2', source: 'cf', target: 'vps', label: 'Encrypted Tunnel', pulse: true },
  ],
}

export const emailCatchAllDiagram: FlowDiagramSpec = {
  id: 'email-catch-all',
  title: 'Cloudflare Email Routing (Catch-all về 1 hộp thư)',
  nodes: [
    { id: 'm1', label: 'bakery@agency.com', subtitle: 'Client alias', icon: 'chat', tone: 'secondary', x: 16, y: 16, width: 212, height: 74, role: 'Email riêng cho dự án tiệm bánh — dễ khóa/đổi khi chuyển giao.' },
    { id: 'm2', label: 'decor@agency.com', subtitle: 'Client alias', icon: 'chat', tone: 'secondary', x: 16, y: 112, width: 212, height: 74, role: 'Tách biệt rủi ro spam và thông báo giữa từng khách hàng.' },
    { id: 'm3', label: 'clinic@agency.com', subtitle: 'Client alias', icon: 'chat', tone: 'secondary', x: 16, y: 208, width: 212, height: 74, role: 'Không cần trả phí thêm hộp thư riêng cho từng alias.' },
    { id: 'rule', label: 'Catch-all Rule', subtitle: 'Cloudflare Routing', icon: 'shield', tone: 'primary', x: 304, y: 112, width: 204, height: 76, role: 'Gom toàn bộ alias *@agency.com về đúng một quy tắc chuyển tiếp.' },
    { id: 'inbox', label: 'Master Inbox', subtitle: 'gmail.com', icon: 'case', tone: 'success', x: 592, y: 112, width: 196, height: 76, role: 'Theo dõi tập trung toàn bộ email hệ thống của team.' },
  ],
  edges: [
    { id: 'e1', source: 'm1', target: 'rule', targetHandle: 'l-top' },
    { id: 'e2', source: 'm2', target: 'rule' },
    { id: 'e3', source: 'm3', target: 'rule', targetHandle: 'l-bottom' },
    { id: 'e4', source: 'rule', target: 'inbox', label: 'Forward' },
  ],
}

export const systemDiagrams: Record<string, FlowDiagramSpec> = {
  'ev-60fps-pipeline': ev60fpsPipelineDiagram,
  'ev-100k-ingestion': ev100kIngestionDiagram,
  'flash-sale-ticketing': flashSaleTicketingDiagram,
  'zero-trust-tunnel': zeroTrustTunnelDiagram,
  'email-catch-all': emailCatchAllDiagram,
}
