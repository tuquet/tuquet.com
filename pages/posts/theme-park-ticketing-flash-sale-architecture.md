---
title: "Bài toán bán vé công viên giải trí: Chịu tải flash sale và tối ưu Mobile WebView"
date: 2026-07-22T10:00:00Z
lang: vi
duration: 9min
type: blog
description: "Kinh nghiệm thực tế khi xây dựng hạ tầng đặt vé và giữ chỗ thời gian thực: chống bán lố bằng Redis Lua script, phòng chờ ảo và tối ưu Mobile WebView kèm vé QR ngoại tuyến."
---

Với mảng vận hành công viên giải trí, cổng bán vé trực tuyến và hệ thống giữ lượt chơi (Fast Pass / Virtual Queue) là nguồn doanh thu cực kỳ nhạy cảm. Khác với thương mại điện tử thông thường, mỗi dịp mở bán vé lễ, đếm ngược sự kiện hay khuyến mãi theo mùa đều dồn hàng chục nghìn lượt truy cập vào cùng một giây.

Chưa kể, phần lớn giao dịch lại diễn ra ngay bên trong **Mobile WebView** nhúng sẵn trong app công viên, app ngân hàng hoặc ví điện tử. Điều đó đặt ra yêu cầu rất khắt khe về tính chính xác của tồn kho, độ trễ mạng và tốc độ phản hồi trên màn hình điện thoại.

> [!NOTE]
> Bài viết tổng hợp những nguyên lý kiến trúc và bài học thực tế từ thời gian mình phụ trách tối ưu cổng vé và Mobile WebView cho các điểm vui chơi lớn trong khu vực. Số liệu kinh doanh nội bộ đã được ẩn danh theo NDA.

---

## 1. Ba bài toán kỹ thuật khó nhất

Một hệ thống bán vé giải trí chịu tải cao phải giải quyết đồng thời ba nút thắt:

1. **Bán lố (Overselling Race Conditions):** Công viên luôn có trần khách tối đa mỗi ngày để đảm bảo an toàn. Khi 10.000 người cùng bấm giữ một khung giờ trong cùng khoảnh khắc, việc trông cậy vào khóa dòng SQL kiểu `SELECT ... FOR UPDATE` rất dễ làm cạn kết nối và deadlock database.
2. **Giữ vé tạm thời (Reservation Leases):** Khi khách đã chọn hạng vé, hệ thống phải giữ số lượng đó trong 10–15 phút để khách thanh toán. Nếu khách hủy hoặc quá giờ, số vé phải lập tức quay về kho chung.
3. **Môi trường Mobile WebView eo hẹp:** Khách thường đặt vé ngay khi đang đi lại trong công viên — nơi sóng di động khá chập chờn. WebView phải mở lên thật nhanh (FCP < 1.2s, LCP < 1.8s), và mã QR đã mua vẫn phải quét được ở cổng kể cả lúc rớt mạng hoàn toàn.

---

## 2. Bức tranh kiến trúc: Từ phòng chờ ảo tới chốt đơn nguyên tử

Luồng giao dịch từ đầu đến cuối khi lưu lượng tăng đột biến:

```
[Mobile App / Partner WebView]
              │
              ▼
     [Virtual Waiting Room]  (Buffers traffic when requests exceed safety limits)
              │
              ▼ (Issues validated queue token)
     [API Gateway & Rate Limiter]
              │
              ▼ (Atomic verification & 10-minute lease)
     [Redis Cluster + Lua Script] ──(TTL Expired / Cancelled)──> [Auto Inventory Return]
              │
              ▼ (Reservation held successfully)
      [Payment Gateway]
              │
              ▼ (Webhook: Payment Verified)
      [PostgreSQL Primary DB] ──> [Generate Offline HMAC-SHA256 Signed QR Pass]
```

---

## 3. Kiểm soát tồn kho nguyên tử bằng Redis Lua Script

Để vừa kiểm tra còn vé hay không vừa trừ tồn kho trong một thao tác nguyên tử duy nhất mà không phải khóa dòng ở database, tụi mình đẩy bước giữ vé sang **Redis Lua Script**:

```lua
-- KEYS[1]: Redis inventory key (e.g. ticket:pool:2026-12-31:adult)
-- ARGV[1]: Requested ticket quantity (e.g. 2)
-- ARGV[2]: Reservation session ID
-- ARGV[3]: Temporary lease duration in seconds (e.g. 600 = 10 minutes)

local available = tonumber(redis.call('get', KEYS[1]) or '0')
local requested = tonumber(ARGV[1])

if available >= requested then
    -- Atomically decrement available stock
    redis.call('decrby', KEYS[1], requested)
    -- Record reservation hold with TTL
    redis.call('setex', 'hold:' .. ARGV[2], ARGV[3], requested)
    return 1 -- Success
else
    return 0 -- Sold out / Insufficient inventory
end
```

Tận dụng vòng lặp đơn luồng của Redis cùng tính nguyên tử của Lua script:
* Thời gian xử lý giữ vé tụt xuống **dưới 2ms mỗi yêu cầu**.
* Chặn đứng hoàn toàn tình trạng nhiều giao dịch cùng đọc trúng số tồn kho cũ.
* Nếu khách bỏ ngang giữa chừng, sự kiện hết hạn **Time-To-Live (TTL)** trên Redis sẽ đưa số vé đó trở lại kho bán tự động.

---

## 4. Tối ưu trải nghiệm Mobile WebView

Để luồng mua vé nhúng bên trong app mượt gần như ứng dụng gốc:

### Chia nhỏ bundle & chỉ tải thứ thật sự cần
Thay vì gói hết mọi thư viện UI vào một file nặng nề, tụi mình dùng **Vite + Tailwind CSS** kết hợp tách chunk kỹ lưỡng:
* Màn hình lịch và chọn vé được tách riêng khỏi biểu mẫu thanh toán.
* Các SDK thanh toán hay cầu nối ví điện tử chỉ gọi `import()` động khi khách thật sự chuyển tới bước trả tiền.
* Gói khởi tạo sau nén gzip nằm **dưới 80KB**, giúp trang hiện hình đầu tiên dưới 800ms ngay cả trên kết nối di động yếu.

### Hợp đồng API rõ ràng giữa Spring Boot và React
Ở dự án này backend viết bằng **Java Spring Boot**, còn frontend dùng **React / React Native**. Để hai đội làm việc song song mà không phải ngồi chờ nhau:
* Tụi mình dựng sẵn lớp mock sinh tự động từ OpenAPI/Swagger.
* Các phép tính giỏ hàng, kiểm tra voucher và thuế đều có contract test tự động canh chừng, giúp giảm tới 90% lỗi tích hợp trong những đợt mở bán gấp.

### Vé QR ngoại tuyến ký bằng HMAC-SHA256
Khi thanh toán được xác nhận, thông tin vé và mã QR được lưu sẵn ngay trong **IndexedDB** của máy khách. Dữ liệu vé được ký bằng khóa bí mật qua thuật toán **HMAC-SHA256**.

Lúc khách đưa vé qua cổng xoay:
* Kể cả khi sóng di động cả khu vực gặp sự cố, máy quét tại cổng vẫn kiểm tra chữ ký ngoại tuyến gọn gàng trong **50ms**.
* Khách không còn cảnh đứng chờ nóng ruột ngay cửa vào chỉ vì mạng yếu.

---

## Lời kết

Làm hệ thống bán vé cho những điểm vui chơi lớn rốt cuộc là giữ cân bằng giữa hai ưu tiên:
1. **Dữ liệu phải thật chặt ở tầng lưu trữ** (thao tác Redis nguyên tử và hàng đợi có giới hạn).
2. **Trải nghiệm phải thật nhẹ ở tầng hiển thị** (WebView gọn nhẹ, hợp đồng API rõ ràng và xác thực vé ngoại tuyến).

Nhờ giữ vững hai nguyên tắc đó, hệ thống đã đứng vững suốt những đợt mở bán cao điểm kỷ lục và mang lại trải nghiệm mua vé, vào cổng nhẹ nhàng cho hàng chục nghìn du khách.
