---
title: "Tối ưu dashboard đội xe điện: Giữ mượt 60 FPS dưới luồng telemetry dày đặc"
date: 2026-05-18T10:00:00Z
lang: vi
duration: 8min
type: blog
description: "Cách mình cùng anh em xử lý nghẽn main thread và tụt khung hình khi hiển thị hàng chục nghìn xe điện thời gian thực bằng Web Worker, OffscreenCanvas và cập nhật trực tiếp qua Zustand."
---

Khi theo dõi một đội xe điện thông minh quy mô toàn quốc, màn hình giám sát gần như là trung tâm điều phối của anh em vận hành. Trên cùng một khung hình, giao diện phải cập nhật liên tục hàng chục nghìn phương tiện: tọa độ GPS trên bản đồ vệ tinh, biểu đồ điện áp/pin (SoC/SoH), nhiệt độ động cơ, công suất sạc đang chạy và các cảnh báo lỗi CAN bus quan trọng.

Khi lượng gói tin từ cụm WebSocket Gateway đổ về lên tới hàng chục nghìn bản tin mỗi giây, nút thắt cổ chai lớn nhất không còn nằm ở server hay đường truyền mạng nữa — mà nằm ngay tại **Main Thread của trình duyệt**.

> [!NOTE]
> Các con số và giải pháp trong bài được đúc kết từ quá trình mình tham gia thiết kế và dẫn dắt kỹ thuật cho các dashboard giám sát đội xe quy mô lớn. Thông tin nhận diện khách hàng được lược bỏ theo thỏa thuận bảo mật (NDA).

---

## 1. Nút thắt hiệu năng: Vì sao DOM truyền thống gục ngã?

Trong một ứng dụng React thông thường, luồng cập nhật trạng thái đi theo vòng khá quen thuộc:

```
WebSocket onmessage ──> setState() ──> Virtual DOM Diffing ──> Re-render ──> Browser Paint
```

Với nhịp cập nhật chậm (chỉ 1–2 lần/giây), cách này cực kỳ gọn nhẹ và dễ bảo trì. Nhưng khi 5.000 xe đồng thời gửi tín hiệu mỗi 500ms thì mọi chuyện đổi khác hoàn toàn:

1. **Nghẽn Main Thread (Long Tasks > 100ms):** Việc giải mã JSON/Protobuf cộng với so sánh Virtual DOM chặn liên tục luồng chính. Người dùng kéo bản đồ hay bấm mở bảng chi tiết sẽ thấy khựng rõ rệt.
2. **Garbage Collection (GC) chạy dày đặc:** Khởi tạo hàng chục nghìn object JavaScript ngắn hạn mỗi giây khiến trình thu gom rác phải dọn liên tục, khung hình rơi thẳng từ 60 FPS xuống còn 10–15 FPS.
3. **Chi phí Reflow & tính lại Style:** Hàng nghìn node DOM cùng đổi thuộc tính style một lúc buộc trình duyệt tính toán lại bố cục trên cả cây DOM rất tốn kém.

---

## 2. Hướng giải quyết: Tách việc nặng khỏi Main Thread

Để giữ được nhịp hiển thị ổn định ở 60 FPS, tụi mình sắp xếp lại luồng dữ liệu phía trình duyệt thành bốn lớp tách biệt:

```
[WebSocket Stream]
        │
        ▼ (Binary Protobuf Packets)
[Dedicated Web Worker] ──> (Decoding, Deduplication & Interpolation)
        │
        ▼ (60Hz requestAnimationFrame Batches)
[Zustand Transient State Store]
        │
        ├──> [Offscreen Canvas / WebGL Map Layer] (Vehicle markers & trail paths)
        └──> [Direct DOM Node Ref Updates] (Live km/h & SoC% without React renders)
```

### Bước 1: Đẩy giải mã và tính toán sang Web Worker

Trình duyệt hiện đại cho phép chạy đa luồng rất tốt qua Web Worker. Tụi mình chuyển toàn bộ kết nối WebSocket và phần xử lý gói tin ra khỏi luồng giao diện:

* **Giải mã dữ liệu nhị phân:** Các gói telemetry được truyền dưới dạng Protocol Buffers gọn nhẹ và giải mã thẳng trong worker mà không đụng gì tới chu kỳ vẽ UI.
* **Nội suy chuyển động mượt:** Xe thường gửi tọa độ mỗi 1–2 giây. Worker tự tính các bước nội suy nhỏ giữa hai mốc GPS để biểu tượng di chuyển liền mạch trên bản đồ thay vì nhảy giật.
* **Gom nhịp theo màn hình (Tick Batching):** Thay vì đẩy tin về main thread ngay khi nhận từng gói, worker gom thay đổi theo nhịp 60Hz của màn hình (~16.6ms).

### Bước 2: Thay DOM bằng Canvas & WebGL cho bản đồ mật độ cao

Thay vì dựng hàng nghìn component React rời cho từng điểm ghim trên bản đồ:

* Dùng **HTML5 Canvas / WebGL** để vẽ gộp toàn bộ biểu tượng xe và vệt di chuyển. GPU đảm nhiệm phần chiếu tọa độ và hiệu ứng xung sáng với mức tốn bộ nhớ gần như không đáng kể so với hàng chục nghìn thẻ `<div>`.
* Kết hợp **OffscreenCanvas** để các biểu đồ pin phức tạp có thể vẽ ngay trong worker, giải phóng hoàn toàn luồng chính cho thao tác của người dùng.

### Bước 3: Cập nhật thẳng lên DOM, bỏ qua re-render của React

Có những con số đổi liên tục mỗi giây như vận tốc (km/h), phần trăm pin (SoC %) hay điện áp sạc.

Nếu nhét chúng vào React state thông thường, cả cây component con sẽ phải vẽ lại không cần thiết. Tụi mình dùng **Zustand Transient Subscriptions** kết hợp cập nhật thẳng qua ref của DOM:

```typescript
// Maintain direct reference to the target DOM element
const speedTextRef = useRef<HTMLSpanElement>(null)

useEffect(() => {
  // Subscribe directly to the store WITHOUT triggering React re-renders
  const unsubscribe = useTelemetryStore.subscribe(
    state => state.activeVehicle.speed,
    (newSpeed) => {
      if (speedTextRef.current) {
        speedTextRef.current.textContent = `${newSpeed} km/h`
      }
    }
  )
  return unsubscribe
}, [])
```

Thay đổi trực tiếp text node giúp con số nhảy tức thì, chi phí CPU gần như bằng không vì không phải đi qua vòng diffing của Virtual DOM.

---

## 3. Kết quả đo thực tế sau khi tối ưu

Sau khi cấu trúc lại luồng dữ liệu như trên:

* **Tốc độ khung hình:** Giữ đều **58–60 FPS** ngay cả khi hiển thị hơn 20.000 xe hoạt động cùng lúc trên màn hình.
* **Interaction to Next Paint (INP):** Giảm từ 380ms xuống **dưới 120ms**, đạt nhóm tốt theo chuẩn Core Web Vitals.
* **Bộ nhớ RAM:** Giảm hơn 55% dung lượng RAM phía client nhờ chuyển `ArrayBuffer` qua lại giữa các luồng thay vì nhân bản các object JavaScript lồng nhau.

Một giao diện nhẹ và phản hồi ngay thực sự có ý nghĩa rất lớn — khi có sự cố ngoài đường, anh em điều phối có thể tra cứu và hỗ trợ kịp thời mà không phải chờ màn hình "thở".

---

### Bài viết liên quan về telemetry đội xe
* [Kiến trúc telemetry thời gian thực cho hơn 100.000 xe điện kết nối](/posts/telemetry-architecture-100k-evs)
* [Chặn phình bộ nhớ bằng bounded channel trong luồng telemetry tốc độ cao](/posts/bounded-channels-telemetry)
