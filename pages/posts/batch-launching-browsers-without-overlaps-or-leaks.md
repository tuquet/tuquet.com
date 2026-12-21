---
title: "Khởi chạy cùng lúc 8 profile Chromium mà không bị sập OOM, đè cửa sổ hay lộ IP"
date: 2026-12-12T10:00:00Z
lang: vi
duration: 8min
type: blog
description: "Cách mình thiết kế cơ chế mở lệch nhịp theo RAM/CPU, tải driver một luồng duy nhất, chặn rò rỉ proxy kiểu fail-closed và chia lưới cửa sổ chuẩn DPI cho nhiều profile Chromium chạy song song."
---

Mở một cửa sổ Chromium đã vá lỗi trên máy cá nhân thì nhẹ nhàng lắm. Nhưng thử bấm mở cùng lúc tám profile trải đều trên hai màn hình khác tỷ lệ DPI mà xem — gần như mọi góc khuất mình chưa kịp lường trước đều lộ ra hết:

- Tám tiến trình Chromium đồng loạt ăn CPU và RAM đến mức máy phải swap ổ cứng hoặc bị hệ điều hành kill thẳng tay vì tràn bộ nhớ (OOM).
- Cửa sổ số 7 nhảy ra nằm đè đúng lên cửa sổ số 0, che kín các tab đang chạy sau cùng một tọa độ.
- Người dùng bấm nút `X` mặc định của hệ điều hành để đóng cửa sổ, thế là profile vẫn bị kẹt trạng thái "Running" và ô lưới đó coi như chiếm chỗ vĩnh viễn.
- Một profile cần `browser driver` chưa được cài, kết quả là để lại file zip tải dở dang hoặc quăng ra một dòng lỗi dòng lệnh khó hiểu.
- Proxy có mật khẩu lại bật popup hỏi tài khoản gốc của Chromium, hoặc tệ hơn là âm thầm rơi về IP thật của máy khi cấu hình proxy bị lỗi.

Chính những cú vấp rất thật đó đã định hình toàn bộ hợp đồng runtime trình duyệt trong Operon (`SPEC-0301`, `SPEC-0303`, `SPEC-0304`).

---

## 1. Quyết định 1: Mở lệch nhịp & giới hạn sức chứa của máy (`SPEC-0303`, `SPEC-0304`)

Đẻ cùng lúc tám cây tiến trình Chromium trong cùng một mili-giây sẽ tạo ra một cú sốc CPU và ổ cứng rất nặng.

Vì vậy, tụi mình đặt một cửa kiểm soát rõ ràng ngay trước mỗi lần khởi chạy (`SPEC-0303 BR-2`, `SPEC-0304 BR-5`):

```mermaid
flowchart TD
    Req["Launch Request (Single or Batch)"] --> Lock{"Per-Profile Lock Active?"}
    Lock -- "Yes" --> Reuse["Return Running wsUrl (Idempotent)"]
    Lock -- "No" --> Driver{"Driver Installed?"}
    Driver -- "No" --> Download["Single-Flight Download Lock + Progress"]
    Download -- "Fail/Cancel" --> Clean["Delete Partial Archive, Keep Cookies"]
    Download -- "Ready" --> Cap
    Driver -- "Yes" --> Cap{"Under CPU/RAM & Stagger Caps?"}
    Cap -- "Exceeded" --> Reject["Abort (429 Too Many Requests)"]
    Cap -- "OK" --> Proxy{"Proxy Policy Check"}
    Proxy -- "Fail-Closed Invalid" --> Abort["Abort (409 Conflict)"]
    Proxy -- "Valid" --> Spawn["Spawn Forwarder + Tile in Grid"]
```

- **Khóa chống bấm đúp (`SPEC-0304 BR-5`):** Lỡ bấm nút **Launch** hai lần liền thì hệ thống khóa theo ID profile và trả lại đúng địa chỉ WebSocket (`wsUrl`) đang chạy, tuyệt đối không mở thêm trình duyệt thứ hai dùng chung `user-data-dir`.
- **Độ trễ lệch nhịp & đo sức máy thật (`SPEC-0303 BR-2`):** Các lượt mở được xếp hàng với khoảng nghỉ cấu hình sẵn, giới hạn số luồng renderer an toàn theo số nhân CPU của máy, và kiểm tra lượng RAM trống trước khi cho chạy. Nếu chạm ngưỡng an toàn, gateway trả về `429 Too Many Requests` thay vì để hệ điều hành treo cứng.
- **Chịu lỗi khi chạy theo lô (`SPEC-0304 BR-5`):** Khi mở hàng loạt, bạn vẫn có thể hủy từng profile đang nằm ở trạng thái `Queued` mà không ảnh hưởng các cửa sổ đã mở xong. Nếu có profile nào dính `429` hoặc lỗi riêng lẻ, những phiên còn lại vẫn sống bình thường và cuối cùng hệ thống báo gọn `Launched M of N profiles`.

---

## 2. Quyết định 2: Tự tải driver thiếu theo kiểu single-flight (`SPEC-0304`)

Không có gì làm nản lòng người mới hơn việc vừa bấm **Launch** đã nhận ngay dòng lỗi lạnh lùng bảo mở terminal tự đi tải driver.

Khi một profile trỏ tới phiên bản driver chưa có sẵn trên máy (`SPEC-0304 BR-1` đến `BR-3`):

1. Backend giữ một **khóa tải single-flight** cho từng phiên bản driver. Nhờ vậy, dù bạn có bấm mở năm profile cùng thiếu một runtime, hệ thống cũng chỉ tải đúng một lượt dùng chung dưới nền chứ không ghi đè lẫn nhau.
2. Chỉ sau khi tải và giải nén xong xuôi thì lượt đó mới chiếm slot chạy (`maxConcurrentSessions`).
3. Nếu quá trình tải lỗi hoặc người dùng bấm `Cancel`, gateway dọn sạch file tải dở mà không động chạm tới cookie hay thư mục profile đã lưu, đồng thời hiện sẵn nút `Retry` và `Open Drivers`.

> **Chia sẻ thẳng thắn (`SPEC-0304` đang ở trạng thái `partial`):** Khóa single-flight, dọn file lỗi và tải nền ở gateway đều đã chạy thật. Hiện vẫn còn hai chỗ nhỏ về trải nghiệm mà tụi mình tự ghi lại rõ trong spec: giao diện console vẫn gửi lệnh mở theo tuần tự (nên các dòng đang chờ chỉ hiện trạng thái đợi chứ chưa hiện chung thanh `Driver XX%`), và nếu tải lại trang thì giao diện mất trạng thái tiến độ tạm cho đến khi gắn thêm API truy vấn trực tiếp từ gateway.

---

## 3. Quyết định 3: Proxy forwarder cục bộ & cơ chế fail-closed (`SPEC-0301`, `SPEC-0303`)

Chromium không xử lý tốt thông tin đăng nhập `user:pass` gắn thẳng trong cờ `--proxy-server` cho HTTP hay SOCKS5 — rất dễ hiện popup hỏi mật khẩu làm gián đoạn luồng chạy.

Operon giải quyết proxy theo thứ tự ưu tiên chặt chẽ (ghi đè riêng từng lần mở, cấu hình `proxy` trên profile, rồi tới `proxy pool` gắn trong workspace theo `SPEC-0301 BR-4`) và đi qua một `proxy forwarder` nhỏ chạy trên localhost. Chromium chỉ kết nối tới cổng nội bộ không cần mật khẩu, còn tiến trình Rust forwarder lặng lẽ gắn thông tin xác thực lên upstream. Cách này vừa triệt tiêu popup, vừa không làm lộ mật khẩu trên danh sách tiến trình hệ thống.

Khi bật chế độ **Proxy Fail-Closed** (`SPEC-0303 BR-4`, `SPEC-0304 BR-6`):

- Nếu proxy trong pool đang bị tắt, để trống, sai URI hoặc forwarder khởi tạo lỗi, lệnh mở sẽ dừng ngay lập tức với mã `409 Conflict` thay vì lỡ để lưu lượng đi ra bằng IP thật của máy.
- Một giới hạn vẫn còn ghi nhận trong `SPEC-0304`: lúc mở trình duyệt mới kiểm tra cấu hình và trạng thái khởi động của forwarder, chưa kiểm tra khả năng kết nối sống tới proxy upstream trước khi bật Chromium.

---

## 4. Quyết định 4: Chia lưới cửa sổ chuẩn DPI & dọn dẹp thống nhất (`SPEC-0303`)

Chia tám cửa sổ cho gọn gàng nghe tưởng dễ, cho đến khi bạn thử trên Windows cắm hai màn hình lệch DPI (`100%` cạnh `150%`), có taskbar tự ẩn và phần viền bóng vô hình của cửa sổ.

- **Vùng làm việc đã kiểm chứng (`SPEC-0303 BR-3`):** Operon lưu lại vùng màn hình chuẩn làm nguồn dữ liệu duy nhất, bù trừ phần viền bóng của hệ điều hành, đo lại kích thước thực tế ngay sau khi resize và cho phép bấm **Tile Windows** sắp xếp lại cả cửa sổ đang mở lẫn đang thu nhỏ mà không phải khởi động lại phiên.
- **Một đường dọn dẹp duy nhất (`SPEC-0303 BR-5`):** Dù phiên trình duyệt dừng do bấm Stop trên UI, chạy `stop` bằng CLI, hết giờ rảnh tự tắt hay người dùng bấm nút `X` góc trên cửa sổ, cùng một hook giám sát sẽ chạy: trả lại ô lưới, gỡ khóa profile, dọn cache tạm nếu được bật (giữ nguyên cookie đăng nhập), tự xếp lại các cửa sổ còn lại ở chế độ `Auto-Fit` rồi cập nhật trạng thái về `Stopped`.

---

## 5. Vài chi tiết nhỏ nhưng rất sướng tay (`SPEC-0301`)

Hai nỗi khó chịu nho nhỏ khác cũng buộc tụi mình đặt ra ranh giới thật rõ trong `SPEC-0301`:

- **Ghim phiên bản driver theo từng profile (`BR-1`, `BR-2`):** Gom toàn bộ driver về một kho chung (`~/.operon/browser/runtimes/`) rồi gắn `runtimeVersion` cho từng profile giúp chạy song song cả `v142` lẫn `v148` cùng lúc. Đổi driver trên form thì các trường hỗ trợ tự thích nghi nhưng vẫn giữ lại tham số tùy biến cũ, và hệ thống chặn xóa (`409 Conflict`) nếu driver đó đang có profile dùng.
- **Đồng bộ thao tác tự nhường quyền (`BR-10`):** Việc nhân bản thao tác click, cuộn và gõ phím từ cửa sổ chính sang các cửa sổ phụ chỉ áp dụng trong **1 tab đang mở của mỗi phiên**, mặc định tắt đồng bộ điều hướng trang để tránh tải lặp hai lần. Khi có thao tác ưu tiên cao hơn (đổi tab, điều hướng hàng loạt, kiểm tra stealth, xóa bộ nhớ tạm, chạy evaluate hoặc dừng phiên), `input sync` tự tắt ngay để thao tác tự động không bao giờ giằng co với con trỏ đang nhân bản.

Giữ tám trình duyệt chạy êm ru và dễ đoán hiếm khi đến từ một cờ Chromium thần kỳ nào cả. Với mình, nó chủ yếu đến từ sự kỷ luật ở cửa kiểm soát đầu vào, dọn dẹp sạch sẽ khi dừng, và dứt khoát không để lỗi xảy ra trong im lặng.
