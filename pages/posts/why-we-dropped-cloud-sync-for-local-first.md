---
title: "Cắt bỏ 'cloud phình to': Vì sao mình gỡ toàn bộ remote sync & OAuth để quay về 100% local-first"
date: 2026-12-10T10:00:00Z
lang: vi
duration: 7min
type: blog
description: "Lý do việc gỡ bỏ xác thực từ xa, cờ gói trả phí và cloud sync giúp Operon thoát khỏi chuỗi shim lệch schema, màn hình treo spinner và nguy cơ lộ thông tin nhạy cảm."
---

Công cụ nào dành cho lập trình viên lúc mới làm cũng gọn lắm. Rồi một hôm có câu hỏi xuất hiện: *"Liệu mình xem được mấy profile này trên laptop khác không?"* Thế là từ một công cụ trình duyệt chạy cục bộ, nó mọc thêm luồng đăng nhập OAuth, cơ sở dữ liệu Postgres từ xa, worker đồng bộ nền và cả cờ phân gói tài khoản.

Tụi mình đã thật sự dựng hẳn kiến trúc hai tầng đó trong Operon. Rồi sau cùng, mình quyết định **xóa sạch phần cloud runtime**.

Quyết định này không hề xuất phát từ lý thuyết đẹp đẽ trên giấy, mà từ rất nhiều mệt mỏi thật sự về độ ổn định cục bộ, lệch schema, UI kẹt chết và ranh giới bảo mật — đều được ghi thẳng trong các hợp đồng kiến trúc của Operon (`CONSTRAINTS.md`, `SPEC-0102`, `SPEC-0201`, `SPEC-0203`).

---

## 1. Nỗi đau: Bốn cách cloud sync làm hỏng một công cụ chạy trên máy

Đặt thêm trạng thái từ xa nằm cạnh các tiến trình Chromium cục bộ sinh ra va chạm ở mọi tầng:

1. **Lớp shim tương thích che giấu việc lệch schema:** Cứ mỗi lần bảng trên cloud lệch với SQLite dưới máy, người viết lại thêm adapter fallback hay union type để vá tạm cột thiếu. Lỗi không nổ ngay lúc mở app mà lặn xuống vài ngày sau mới bật ra ở những tình huống hiếm.
2. **Màn hình kẹt cứng khi mất mạng:** UI xem chuyện chưa nối được gateway hay thiếu phiên từ xa là lỗi nghiêm trọng, khóa luôn cả mấy bảng bình thường sau một lớp vòng quay chờ vô tận.
3. **Token đổi liên tục qua mỗi lần restart:** Khi gateway cục bộ khởi động lại và xoay token tạm, cửa sổ desktop đang mở dính ngay `401 Unauthorized` và đá người dùng ngược về màn hình đăng nhập.
4. **Đặt bí mật của người dùng lên hạ tầng xa:** Anh em vận hành trình duyệt antidetect lưu mật khẩu proxy, cookie phiên và thông tin đăng nhập. Đưa từng đó thứ qua một backend từ xa tự nhiên tạo ra một mục tiêu tấn công lâu dài — chỉ để phục vụ một tính năng mà đa số người dùng trên một máy chẳng hề đòi hỏi.

---

## 2. Quyết định 1: Gom về một thư mục gốc và dừng nhanh khi lỗi (`SPEC-0102`)

Tụi mình gỡ hẳn fallback DB từ xa, callback OAuth, cờ workspace trả phí và các bảng user đa khách hàng khỏi runtime.

Toàn bộ dữ liệu giờ nằm gọn dưới đúng một thư mục trên máy (`~/.operon/`):

```text
~/.operon/
├── bin/          # CLI binary (opn)
├── browser/      # Versioned Chromium runtimes & isolated profile folders
├── gateway/       # Loopback token & PID lock files
├── data/         # Local SQLite database (operon.sqlite)
├── logs/         # Local gateway and CI logs
└── system/       # Encrypted secrets store & local machine key
```

Hai nguyên tắc giữ cho tầng lưu trữ luôn dễ đoán:

- **Một chủ sở hữu duy nhất:** Không để dữ liệu rải rác ở thư mục cũ hay temp lung tung (`Invariant S1`).
- **Migration tiến tới và fail-fast (`SPEC-0102 BR-2`):** Lúc khởi động, gateway chạy các bản migration SQLite bổ sung cho `workspaces`, `browser profiles`, `proxies` và `tasks`. Nếu gặp dữ liệu sai hoặc thiếu cấu hình, app dừng lại và báo rõ lỗi thay vì đoán mò bằng shim (`Invariant S2`).

---

## 3. Quyết định 2: Mã hóa bí mật khi lưu và ghi file nguyên tử (`Invariant Z1`)

Bỏ cloud backend không có nghĩa là lưu mật khẩu trần trong cột SQLite hay file `.env`.

Thông tin tài khoản và proxy đều tuân thủ quy tắc mã hóa cục bộ chặt chẽ (`SPEC-0102 BR-3`):

- Dữ liệu được mã hóa bằng **AES-256-GCM** với khóa cục bộ trên máy trước khi ghi vào `~/.operon/system/secrets.json`.
- Mọi thao tác ghi được xếp hàng qua mutex trong tiến trình và lưu theo kiểu **ghi ra file tạm rồi đổi tên nguyên tử**, nên lỡ mất điện hay crash đột ngột cũng không làm hỏng file bí mật.
- Giá trị bí mật không bao giờ xuất hiện trong log lỗi HTTP hay thông tin chẩn đoán của gateway.

---

## 4. Quyết định 3: Một gateway duy nhất, tách rời vòng đời UI (`P1`, `P2`, `SPEC-0201`)

Ở các bản desktop thử nghiệm đầu tiên, đóng một cửa sổ có thể bỏ lại tiến trình Chromium mồ côi, hoặc tệ hơn là gửi `SIGTERM` tắt luôn cả gateway mà CLI đang chạy.

Tụi mình tách bạch quyền sở hữu tiến trình theo `Invariant P1`, `P2` và `P3`:

```mermaid
flowchart LR
    CLI["CLI (opn)"] -->|"HTTP + Bearer Token"| Guard["Loopback Auth Guard (127.0.0.1:8765)"]
    Console["Desktop / Web Console"] -->|"HTTP + Bearer Token"| Guard
    MCP["MCP Server (opn mcp)"] -->|"HTTP + Bearer Token"| Guard
    Guard --> Gateway["Single Local Gateway"]
    Gateway --> SQLite["SQLite (~/.operon/data)"]
    Gateway --> Secrets["AES-256-GCM Secrets"]
    Gateway --> Chromium["Isolated Chromium Sessions"]
```

- **Trọng tài một gateway (`P1`):** Trước khi mở gateway mới, CLI và UI đều gọi `GET /api/v1/health`. Nếu đã có tiến trình đang trả lời thì bám vào dùng chung, không mở thêm bản thứ hai.
- **Vòng đời độc lập (`P2`):** Tải lại hoặc đóng cửa sổ Desktop chỉ dọn trạng thái phía giao diện, tuyệt đối không làm tắt các phiên trình duyệt đang chạy.
- **Xác minh khóa PID (`P3`):** Trước khi xóa một khóa PID cũ, gateway so khớp đường dẫn tiến trình với danh sách OS để không bao giờ tắt nhầm chương trình khác trên máy.
- **Xác thực loopback không cần tài khoản (`SPEC-0201`):** Chỉ có một định danh cục bộ (`local_operator`) xác thực bằng `gateway.token` xoay theo mỗi lần khởi động (siết quyền file OS) hoặc token cá nhân thu hồi được (`opn_tok_*`). Khi gateway restart, Desktop và console dev tự nạp lại token mới mà không làm phiền người đang thao tác.

---

## 5. Quyết định 4: Không bao giờ khóa kín giao diện khi offline (`SPEC-0203`)

Gỡ bỏ trạng thái từ xa cũng nhắc tụi mình sửa lại cách UI cư xử khi gateway cục bộ đang tắt.

Thay vì phủ kín mọi trang bằng thông báo *"Connecting to gateway..."* (`b932362b`), các micro-app (`@operon/browsers`, `@operon/tasks` và các app anh em) vẫn mở bình thường menu điều hướng và bảng trống (`SPEC-0203 BR-4`). Trạng thái sức khỏe gateway nằm lặng lẽ dưới thanh status bar, còn các thao tác ghi dữ liệu sẽ báo lỗi cục bộ rõ ràng cho tới khi dịch vụ được bật lên.

---

## Tóm lại vài điều mình tâm đắc

| Nỗi đau cũ | Quyết định kiến trúc | Hợp đồng nguồn |
| :--- | :--- | :--- |
| Lệch schema & shim đồng bộ | Bỏ cloud sync; dùng SQLite cục bộ tiến tới + fail-fast khi mở app | `SPEC-0102`, `Invariant S2` |
| Nguy cơ lộ thông tin đăng nhập | Mã hóa tại chỗ bằng AES-256-GCM và ghi nguyên tử temp + rename | `Invariant Z1`, `SPEC-0102 BR-3` |
| Tắt UI làm chết việc đang chạy | Tách vòng đời UI khỏi gateway loopback duy nhất (`127.0.0.1:8765`) | `Invariant P1`, `Invariant P2` |
| Màn hình kẹt spinner lúc mở | Mở sẵn giao diện & bảng trống khi offline; báo trạng thái ở thanh dưới | `SPEC-0203 BR-4` |

Với mình, local-first dễ hiểu hơn, debug nhanh hơn và an toàn hơn hẳn cho dữ liệu trình duyệt nhạy cảm — miễn là mình đủ kỷ luật để không tự tay gắn lại remote sync vào mỗi khi thấy ngứa tay.
