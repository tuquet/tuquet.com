---
title: "Kiến trúc telemetry thời gian thực cho hơn 100.000 xe điện kết nối"
date: 2026-03-15T09:00:00Z
lang: vi
duration: 7min
type: blog
description: "Vài bài học rút ra khi thiết kế đường ống telemetry xe điện lưu lượng lớn với Kafka, cụm WebSocket và cơ chế giảm áp lực (backpressure)."
---

Khi số lượng xe điện thông minh kết nối tăng từ vài nghìn lên hơn 100.000 chiếc, bài toán kỹ thuật lúc này không còn đơn giản là "nhận dữ liệu rồi lưu vào database". Cứ mỗi giây, hàng trăm nghìn gói tin dung lượng pin (SoC), tọa độ GPS, mã lỗi CAN bus và nhiệt độ động cơ đổ về hệ thống suốt 24/7.

Ở bài viết này, mình chia sẻ lại vài kinh nghiệm thực tế rút ra khi đồng hành cùng anh em xây dựng hạ tầng telemetry lưu lượng lớn, độ trễ thấp.

> [!NOTE]
> Tên thương hiệu, lược đồ dữ liệu nội bộ và thông tin nhạy cảm đều được lược bỏ để tuân thủ thỏa thuận bảo mật (NDA). Mình chỉ tập trung vào các mẫu thiết kế hệ thống phân tán.

---

## 1. Thách thức cốt lõi: Cơn bão I/O và backpressure

Khi xe chạy qua hầm hoặc vùng mất sóng di động, thiết bị trên xe sẽ tạm lưu các khung dữ liệu telemetry vào bộ nhớ cục bộ. Ngay khoảnh khắc bắt lại được sóng 4G/5G, toàn bộ dữ liệu tồn đọng sẽ ào ạt đổ về cụm server trong tích tắc:

```
[100,000+ Smart EVs] ──(MQTT / WSS)──> [Ingestion Gateway Cluster]
                                                │
                                                ▼ (Burst Buffer)
                                         [Apache Kafka Topic]
                                                │
                          ┌─────────────────────┴─────────────────────┐
                          ▼                                           ▼
            [Real-Time Anomaly Streamer]                [Time-Series Hot Storage]
```

Nếu tầng tiếp nhận cố ghi đồng bộ thẳng vào cơ sở dữ liệu quan hệ, hệ thống gần như chắc chắn sẽ quá tải ngay vì cạn connection pool và nghẽn I/O ghi đĩa.

---

## 2. Tách luồng xử lý: Hot Path và Cold Path

Để vừa đảm bảo độ trễ dưới 50ms cho ứng dụng di động (như định vị xe hay xem tiến độ sạc trực tiếp), vừa giữ trọn lịch sử cho phân tích và học máy:

1. **Hot Path (Xử lý thời gian thực):**
   * Gói tin chảy thẳng qua **Apache Kafka** được phân mảnh theo UUID của xe, có bước khử trùng và gom nhóm ngay trong bộ nhớ.
   * Luồng dữ liệu đã lọc được đẩy trực tiếp tới dashboard điều hành và app di động qua cụm **WebSocket** phân tán kèm heartbeat tự động.
2. **Cold Path (Lưu trữ & phân tích lịch sử):**
   * Các chỉ số cảm biến khối lượng lớn được gom theo lô nhỏ (micro-batch) mỗi 10 giây rồi mới ghi xuống **TimescaleDB / ClickHouse**.
   * Cách này cắt giảm hơn 90% số câu lệnh `INSERT` rời rạc, nhường băng thông I/O cho các truy vấn phân tích phía sau.

---

## 3. Quản lý kênh WebSocket và chủ động bỏ khung tin không thiết yếu

Khi đội vận hành theo dõi hàng nghìn xe cùng lúc, giữ hàng loạt kết nối WebSocket mà không phình bộ nhớ đòi hỏi kỷ luật điều tiết dòng chảy khá chặt:

* Dùng **bounded circular broadcast channel** (mình có ghi ngắn riêng tại bài [Chặn phình bộ nhớ bằng bounded channel](/posts/bounded-channels-telemetry)) với dung lượng cố định cho từng client.
* Khi một client mạng yếu tụt lại sau ngưỡng hàng đợi, hệ thống chủ động bỏ qua các khung dữ liệu trung gian không quan trọng (như dao động GPS rất nhỏ) thay vì giữ mãi trong RAM để rồi cả server sập vì tràn bộ nhớ (OOM).

Cách thiết kế này đã giúp hệ thống giữ uptime 99.9% qua những dịp cao điểm lễ Tết, khi lượng xe lăn bánh cùng lúc lên mức kỷ lục.

---

### Bài viết liên quan về telemetry đội xe
* [Tối ưu dashboard đội xe điện: Giữ mượt 60 FPS dưới luồng telemetry dày đặc](/posts/optimizing-60fps-ev-dashboard)
* [Chặn phình bộ nhớ bằng bounded channel trong luồng telemetry tốc độ cao](/posts/bounded-channels-telemetry)
