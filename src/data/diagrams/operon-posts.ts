import type { FlowDiagramSpec } from '~/types/flow-diagram'

export const specDagDiagram: FlowDiagramSpec = {
  id: 'operon-spec-dag',
  title: 'Cây phụ thuộc Spec DAG (mỗi hành vi 1 chủ sở hữu)',
  nodes: [
    { id: 's100', label: 'SPEC-0100', subtitle: 'Conventions', icon: 'policy', tone: 'info', x: 16, y: 128, width: 184, height: 82, role: 'Quy ước thuật ngữ (GLOSSARY), văn phong giản dị và cấu trúc spec bắt buộc.' },
    { id: 's102', label: 'SPEC-0102', subtitle: 'Local Storage', icon: 'db', tone: 'warning', x: 256, y: 128, width: 184, height: 82, role: 'Bố cục lưu trữ cục bộ ~/.operon/ và schema SQLite duy nhất.' },
    { id: 's201', label: 'SPEC-0201', subtitle: 'Local Auth', icon: 'shield', tone: 'danger', x: 496, y: 32, width: 184, height: 82, role: 'Cơ chế xác thực loopback bearer token và mã hóa secret tại máy.' },
    { id: 's203', label: 'SPEC-0203', subtitle: 'Host Shell Kernel', icon: 'gateway', tone: 'info', x: 496, y: 192, width: 196, height: 82, role: 'Hợp đồng kernel giữa host shell và các micro-app trong Console.' },
    { id: 's301', label: 'SPEC-0301', subtitle: 'Browsers & Profiles', icon: 'batch', tone: 'primary', x: 752, y: 192, width: 204, height: 82, role: 'Vòng đời browser profile, browser session và khóa PID.' },
    { id: 's303', label: 'SPEC-0303', subtitle: 'Settings & Grid', icon: 'ops', tone: 'secondary', x: 1024, y: 64, width: 192, height: 82, role: 'Cài đặt toàn cục, giới hạn CPU/RAM và thuật toán xếp lưới cửa sổ.' },
    { id: 's304', label: 'SPEC-0304', subtitle: 'Launch Recovery', icon: 'sync', tone: 'warning', x: 1024, y: 192, width: 192, height: 82, role: 'Tải driver thiếu (single-flight) và khôi phục khi khởi chạy lỗi.' },
    { id: 's402', label: 'SPEC-0402', subtitle: 'MCP Server', icon: 'llm', tone: 'success', x: 1024, y: 320, width: 192, height: 82, role: 'Máy chủ MCP (opn mcp) định tuyến toàn bộ lệnh qua gateway cục bộ.' },
  ],
  edges: [
    { id: 'e1', source: 's100', target: 's102' },
    { id: 'e2', source: 's102', target: 's201', sourceHandle: 'r-top', targetHandle: 'l' },
    { id: 'e3', source: 's102', target: 's203', sourceHandle: 'r-bottom', targetHandle: 'l' },
    { id: 'e4', source: 's203', target: 's301' },
    { id: 'e5', source: 's301', target: 's303', sourceHandle: 'r-top', targetHandle: 'l' },
    { id: 'e6', source: 's301', target: 's304' },
    { id: 'e7', source: 's301', target: 's402', sourceHandle: 'r-bottom', targetHandle: 'l' },
  ],
}

export const localGatewayDiagram: FlowDiagramSpec = {
  id: 'operon-local-gateway',
  title: 'Kiến trúc 1 gateway cục bộ (127.0.0.1:8765)',
  nodes: [
    { id: 'cli', label: 'CLI (opn)', subtitle: 'Terminal client', icon: 'item', tone: 'info', x: 16, y: 32, width: 184, height: 80, role: 'Gọi trực tiếp gateway qua HTTP + Bearer Token cục bộ.' },
    { id: 'console', label: 'Desktop / Web', subtitle: 'Operon Console', icon: 'ops', tone: 'info', x: 16, y: 144, width: 184, height: 80, role: 'Giao diện quản lý profile, session và logs qua cùng một API.' },
    { id: 'mcp', label: 'MCP Server', subtitle: 'opn mcp (stdio)', icon: 'llm', tone: 'info', x: 16, y: 256, width: 184, height: 80, role: 'Không tự mở Chromium — mọi tool đều chuyển tiếp qua gateway.' },
    { id: 'guard', label: 'Auth Guard', subtitle: '127.0.0.1:8765', icon: 'shield', tone: 'danger', x: 320, y: 144, width: 196, height: 84, role: 'Kiểm tra Bearer Token cục bộ trước khi đi vào gateway.' },
    { id: 'gw', label: 'Local Gateway', subtitle: 'Single process', icon: 'gateway', tone: 'primary', x: 576, y: 144, width: 192, height: 84, role: 'Giữ trọn khóa PID, giới hạn RAM/CPU và tính nhất quán dữ liệu.' },
    { id: 'sqlite', label: 'SQLite', subtitle: '~/.operon/data', icon: 'db', tone: 'warning', x: 848, y: 32, width: 204, height: 80, role: 'Nguồn sự thật cục bộ cho profiles, workspaces và lịch sử.' },
    { id: 'secrets', label: 'Secrets Store', subtitle: 'AES-256-GCM', icon: 'policy', tone: 'danger', locked: true, x: 848, y: 144, width: 204, height: 80, role: 'Mã hóa khóa và thông tin nhạy cảm bằng khóa cục bộ trên máy.' },
    { id: 'chrome', label: 'Chromium', subtitle: 'Isolated sessions', icon: 'batch', tone: 'success', x: 848, y: 256, width: 204, height: 80, role: 'Các phiên trình duyệt tách biệt profile, cookie và proxy.' },
  ],
  edges: [
    { id: 'e1', source: 'cli', target: 'guard', label: 'Bearer Token', targetHandle: 'l-top' },
    { id: 'e2', source: 'console', target: 'guard', label: 'HTTP' },
    { id: 'e3', source: 'mcp', target: 'guard', label: 'Bearer Token', targetHandle: 'l-bottom' },
    { id: 'e4', source: 'guard', target: 'gw' },
    { id: 'e5', source: 'gw', target: 'sqlite', sourceHandle: 'r-top', targetHandle: 'l' },
    { id: 'e6', source: 'gw', target: 'secrets' },
    { id: 'e7', source: 'gw', target: 'chrome', sourceHandle: 'r-bottom', targetHandle: 'l' },
  ],
}

export const batchLaunchDiagram: FlowDiagramSpec = {
  id: 'operon-batch-launch',
  title: 'Luồng khởi chạy & bảo vệ tài nguyên khi mở hàng loạt',
  nodes: [
    { id: 'req', label: 'Launch Request', subtitle: 'Single or Batch', icon: 'chat', tone: 'info', x: 240, y: 16, width: 196, height: 80, role: 'Yêu cầu mở 1 hoặc nhiều profile Chromium cùng lúc.' },
    { id: 'lock', label: 'Profile Lock?', subtitle: 'Per-profile mutex', icon: 'shield', tone: 'warning', x: 240, y: 144, width: 196, height: 80, role: 'Kiểm tra profile đã có tiến trình đang chạy hay chưa.' },
    { id: 'reuse', label: 'Return wsUrl', subtitle: 'Idempotent reuse', icon: 'case', tone: 'success', x: 528, y: 144, width: 196, height: 80, role: 'Trả lại WebSocket URL hiện có, tránh mở đúp 2 cửa sổ.' },
    { id: 'driver', label: 'Driver Ready?', subtitle: 'Binary check', icon: 'item', tone: 'warning', x: 240, y: 272, width: 196, height: 80, role: 'Kiểm tra runtime Chromium đã cài đặt đúng phiên bản chưa.' },
    { id: 'dl', label: 'Single-Flight DL', subtitle: 'Lock + progress', icon: 'sync', tone: 'primary', x: 528, y: 272, width: 196, height: 80, role: 'Chỉ 1 luồng tải driver duy nhất cho mọi request song song.' },
    { id: 'clean', label: 'Clean Partial', subtitle: 'Keep cookies', icon: 'block', tone: 'danger', x: 800, y: 272, width: 184, height: 80, role: 'Xóa file tải dở khi lỗi/hủy nhưng giữ nguyên dữ liệu profile.' },
    { id: 'cap', label: 'CPU/RAM Caps?', subtitle: 'Stagger limits', icon: 'ops', tone: 'warning', x: 240, y: 400, width: 196, height: 80, role: 'So sánh tài nguyên trống và độ trễ khởi chạy tuần tự.' },
    { id: 'reject', label: 'Abort 429', subtitle: 'Too Many Requests', icon: 'block', tone: 'danger', x: 528, y: 400, width: 196, height: 80, role: 'Từ chối mở thêm trước khi hệ điều hành sập OOM.' },
    { id: 'proxy', label: 'Proxy Policy?', subtitle: 'Fail-closed check', icon: 'policy', tone: 'warning', x: 240, y: 528, width: 196, height: 80, role: 'Xác thực proxy hợp lệ trước khi phát sinh gói tin ra ngoài.' },
    { id: 'abort', label: 'Abort 409', subtitle: 'Conflict', icon: 'block', tone: 'danger', x: 528, y: 528, width: 196, height: 80, role: 'Chặn khởi chạy nếu proxy sai để tránh lộ IP thật.' },
    { id: 'spawn', label: 'Spawn + Tile', subtitle: 'Forwarder & Grid', icon: 'case', tone: 'success', x: 240, y: 656, width: 196, height: 80, role: 'Bật local proxy forwarder và xếp cửa sổ theo lưới không chồng đè.' },
  ],
  edges: [
    { id: 'e1', source: 'req', target: 'lock', sourceHandle: 'b', targetHandle: 't' },
    { id: 'e2', source: 'lock', target: 'reuse', label: 'Yes' },
    { id: 'e3', source: 'lock', target: 'driver', label: 'No', sourceHandle: 'b', targetHandle: 't' },
    { id: 'e4', source: 'driver', target: 'dl', label: 'No' },
    { id: 'e5', source: 'dl', target: 'clean', label: 'Fail/Cancel', tone: 'danger' },
    { id: 'e6', source: 'dl', target: 'cap', label: 'Ready', sourceHandle: 'b', targetHandle: 't-right', tone: 'default' },
    { id: 'e7', source: 'driver', target: 'cap', label: 'Yes', sourceHandle: 'b', targetHandle: 't' },
    { id: 'e8', source: 'cap', target: 'reject', label: 'Exceeded', tone: 'danger' },
    { id: 'e9', source: 'cap', target: 'proxy', label: 'OK', sourceHandle: 'b', targetHandle: 't' },
    { id: 'e10', source: 'proxy', target: 'abort', label: 'Invalid', tone: 'danger' },
    { id: 'e11', source: 'proxy', target: 'spawn', label: 'Valid', sourceHandle: 'b', targetHandle: 't' },
  ],
}

export const chromiumFingerprintDiagram: FlowDiagramSpec = {
  id: 'operon-chromium-fingerprint',
  title: 'Kiến trúc vá vân tay trực tiếp trong C++ Chromium',
  groups: [
    { id: 'engine', label: 'Chromium C++ Core Engine', x: 0, y: 0, width: 1088, height: 152, tone: 'accent' },
    { id: 'hardware', label: 'Simulated Hardware Signatures (Native C++)', x: 0, y: 192, width: 1088, height: 168, tone: 'warning' },
    { id: 'verify', label: 'Independent Verification Suites', x: 0, y: 400, width: 1088, height: 152, tone: 'default' },
  ],
  nodes: [
    { id: 'prng', label: 'Deterministic PRNG', subtitle: '--fingerprint=133742', icon: 'gateway', tone: 'info', x: 256, y: 48, width: 224, height: 80, role: 'Khởi tạo seed tất định để mọi lần mở cùng profile cho chữ ký đồng nhất.' },
    { id: 'blink', label: 'Blink / V8 Hook', subtitle: 'Native C++ patch', icon: 'sync', tone: 'primary', x: 592, y: 48, width: 212, height: 80, role: 'Áp dụng biến đổi ngay tầng engine thay vì inject JavaScript dễ bị soi.' },
    { id: 'canvas', label: 'Canvas Hash', subtitle: 'Micro noise', icon: 'item', tone: 'warning', x: 24, y: 248, width: 184, height: 82, role: 'Nhiễu vi mô tất định trên buffer ảnh xuất ra.' },
    { id: 'webgl', label: 'WebGL GPU', subtitle: 'Realistic profile', icon: 'ops', tone: 'warning', x: 232, y: 248, width: 184, height: 82, role: 'Giả lập thông số vendor/renderer GPU hợp lệ.' },
    { id: 'audio', label: 'AudioContext', subtitle: 'Frequency jitter', icon: 'symptom', tone: 'warning', x: 440, y: 248, width: 184, height: 82, role: 'Độ lệch tần số siêu nhỏ theo seed riêng.' },
    { id: 'mem', label: 'Device Memory', subtitle: '8 / 16 / 32 GB', icon: 'db', tone: 'warning', x: 648, y: 248, width: 184, height: 82, role: 'Báo dung lượng RAM khớp với hồ sơ phần cứng.' },
    { id: 'cpu', label: 'CPU Cores', subtitle: 'hardwareConcurrency', icon: 'gateway', tone: 'warning', x: 856, y: 248, width: 204, height: 82, role: 'Đồng bộ số nhân CPU với GPU và RAM.' },
    { id: 'sanny', label: 'bot.sannysoft.com', subtitle: 'WebDriver = False', icon: 'case', tone: 'success', x: 160, y: 448, width: 220, height: 80, role: 'Kiểm tra cờ tự động hóa và thuộc tính navigator.' },
    { id: 'creep', label: 'CreepJS', subtitle: 'Lies = 0', icon: 'shield', tone: 'success', x: 432, y: 448, width: 204, height: 80, role: 'Xác nhận không lộ dấu vết hook JS/prototype.' },
    { id: 'iphey', label: 'iphey.com', subtitle: 'Trustworthy = Pass', icon: 'case', tone: 'success', x: 688, y: 448, width: 220, height: 80, role: 'Chấm điểm nhất quán tổng thể phần cứng + mạng.' },
  ],
  edges: [
    { id: 'e1', source: 'prng', target: 'blink' },
    { id: 'e2', source: 'blink', target: 'canvas', sourceHandle: 'b-left', targetHandle: 't' },
    { id: 'e3', source: 'blink', target: 'webgl', sourceHandle: 'b-left', targetHandle: 't' },
    { id: 'e4', source: 'blink', target: 'audio', sourceHandle: 'b', targetHandle: 't' },
    { id: 'e5', source: 'blink', target: 'mem', sourceHandle: 'b-right', targetHandle: 't' },
    { id: 'e6', source: 'blink', target: 'cpu', sourceHandle: 'b-right', targetHandle: 't' },
    { id: 'e7', source: 'webgl', target: 'sanny', sourceHandle: 'b', targetHandle: 't', dashed: true },
    { id: 'e8', source: 'audio', target: 'creep', sourceHandle: 'b', targetHandle: 't', dashed: true },
    { id: 'e9', source: 'mem', target: 'iphey', sourceHandle: 'b', targetHandle: 't', dashed: true },
  ],
}

export const operonDiagrams: Record<string, FlowDiagramSpec> = {
  'operon-spec-dag': specDagDiagram,
  'operon-local-gateway': localGatewayDiagram,
  'operon-batch-launch': batchLaunchDiagram,
  'operon-chromium-fingerprint': chromiumFingerprintDiagram,
}
