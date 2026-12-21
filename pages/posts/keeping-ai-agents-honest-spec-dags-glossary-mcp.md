---
title: "Giữ cho AI Coding Agent luôn trung thực: Spec DAG, cổng kiểm tra Glossary và MCP qua một gateway duy nhất"
date: 2026-12-14T10:00:00Z
lang: vi
duration: 6min
type: blog
description: "Lý do mình xây dựng cây spec đơn sở hữu, cổng CI kiểm tra thuật ngữ tự động và luồng định tuyến MCP qua một gateway duy nhất để AI agent không làm lệch schema, làm phình tài liệu hay tự mở trình duyệt ngoài kiểm soát."
---

AI coding agent viết code nhanh thật. Cứ đưa cho nó một monorepo lớn (crate Rust, SQLite migration, giao diện desktop Vue/Tauri cùng máy chủ MCP) là chỉ vài phút đã thấy tính năng chạy.

Nhưng đi kèm tốc độ đó là bốn lỗi âm thầm rất khó chịu — cứ tích tụ dần nếu mình không chặn ngay từ tầng đặc tả (spec) và CI:

1. **Dùng lẫn từ đồng nghĩa làm che mờ chuyện lệch schema:** Prompt trước gọi là `profile`, prompt sau đổi sang `account`, tới prompt thứ ba khi API lệch key thì agent tự thêm một "lớp shim tương thích" để giấu lỗi đi.
2. **Văn phong hoa mỹ che giấu những cam kết còn bỏ ngỏ:** Tài liệu đầy rẫy những chữ nghe rất kêu như "bền vững", "mượt mà", "toàn diện", trong khi không ai ghi rõ hệ thống làm gì khi trả về `409 Conflict` hoặc ranh giới nào nằm ngoài phạm vi (`Out-of-Scope`).
3. **Tự hồi sinh kiến trúc đã bỏ:** Chỉ cần đọc thấy một dòng comment cũ, agent rất dễ bật lại các cờ cloud sync đã gỡ bỏ nếu từng bản spec không vẽ ranh giới rõ ràng điều gì bị cấm.
4. **Mở trình duyệt ngoài vòng kiểm soát & hỏng framing `stdio`:** Một công cụ MCP tự gọi thẳng Chromium thay vì đi qua gateway cục bộ (vượt qua cả giới hạn RAM), hoặc lỡ in một dòng debug ra `stdout` làm hỏng ngay luồng JSON-RPC với IDE.

Chính những lần tự gỡ rối mệt nhoài đó dẫn tụi mình tới ba hàng rào bảo vệ trong Operon (`SPEC-0100`, `SPEC-0402`, `SPEC-0501`, `GLOSSARY.json`).

---

## 1. Quyết định 1: Cây Spec DAG mỗi hành vi một chủ sở hữu (`docs/specs/`)

Khi nhiều bản spec cùng mô tả chồng chéo lên một vòng đời (chẳng hạn CRUD profile, kiểm soát lúc launch và dọn dẹp lúc stop), cả người lẫn AI đều rất dễ sửa nhầm chỗ hoặc viết mâu thuẫn nhau.

Tụi mình sắp xếp lại toàn bộ tài liệu sản phẩm của Operon (`120f8b7e`) thành một đồ thị phụ thuộc một chiều (DAG), đi từ **Nền móng (`01-`)** tới **Vận hành & Triển khai (`05-`)**:

```mermaid
flowchart LR
    S100["SPEC-0100 Conventions"] --> S102["SPEC-0102 Local Storage"]
    S102 --> S201["SPEC-0201 Local Auth"]
    S102 --> S203["SPEC-0203 Host Shell Kernel"]
    S203 --> S301["SPEC-0301 Browsers & Profiles"]
    S301 --> S303["SPEC-0303 Settings & Grid"]
    S301 --> S304["SPEC-0304 Launch Recovery"]
    S301 --> S402["SPEC-0402 MCP Server"]
```

Mỗi bản spec đều giữ một quy ước rất gọn (`docs/specs/README.md`):

- **Một chủ sở hữu duy nhất:** Mỗi hành vi chỉ nằm ở đúng một spec (`SPEC-0301` giữ vòng đời profile/session; `SPEC-0303` giữ cài đặt toàn cục, giới hạn máy và lưới cửa sổ; `SPEC-0304` giữ phần tải driver thiếu và khôi phục khi khởi chạy).
- **Vẽ ranh giới rõ ràng:** Tài liệu nào cũng ghi thẳng **In-Scope**, **Out-of-Scope** và **Deferred** để agent không vô tình code lại phần xác thực từ xa đã bỏ hay tự nghĩ ra engine chưa cần tới.
- **Không giả vờ hoàn tất:** Quy tắc nào làm chưa xong thì để nguyên nhãn `status: partial` kèm dòng `Gap:` cụ thể (như trong `SPEC-0304`), thà nói thật còn hơn coi như mọi góc khuất đã ổn.
- **Tách phần đảm bảo khỏi nơi đặt code:** Mục 1 đến 4 chỉ nói hệ thống **phải đảm bảo điều gì** (`BR-1`, kịch bản nghiệm thu, mã lỗi); mục 5 mới trỏ tới **chỗ đặt code** và cách CI kiểm chứng.

---

## 2. Quyết định 2: Biến thuật ngữ và văn phong sáo rỗng thành cổng CI bắt buộc (`SPEC-0100`)

Nhắn nhủ nhẹ nhàng với LLM rằng *"hãy dùng từ nhất quán và viết ngắn gọn thôi"* rất dễ trượt khi ngữ cảnh dài ra. Đưa thẳng luật đó vào CI thì khác hẳn.

Trong Operon (`SPEC-0100`), cặp `GLOSSARY.json` và `scripts/check-glossary.mjs` đóng vai trò cổng gác cứng trước khi push (`node scripts/local-ci.mjs glossary`):

- **Danh từ chuẩn duy nhất:** `browser profile`, `browser session`, `browser driver`, `workspace`, `proxy pool`, `gateway`, `host shell`, `micro-app`. Lỡ gõ lệch sang từ đồng nghĩa khác là lệnh kiểm tra báo fail ngay kèm đúng file và số dòng.
- **Giữ ngôn ngữ giản dị (`SPEC-0100 BR-2`):** Những từ sáo rỗng kiểu marketing mơ hồ bị chặn thẳng trong chuỗi tiếng Anh của UI, spec và tài liệu.
- **Nói không với shim tương thích (`Invariant S2`):** Thay vì lặng lẽ che giấu payload lệch schema bằng chuỗi fallback, code dừng nhanh để lộ vấn đề ngay từ sớm.

---

## 3. Quyết định 3: Mọi lệnh MCP đều đi qua một gateway duy nhất (`SPEC-0402`)

Cho trợ lý AI bộ công cụ tự động hóa trình duyệt qua Model Context Protocol (`opn mcp`) thực sự rất tiện — cho tới khi máy chủ MCP tự mở Chromium sau lưng gateway hoặc làm vỡ chính giao thức truyền tin của mình.

`SPEC-0402` đặt ra ba nguyên tắc cứng cho `opn mcp`:

1. **Tách bạch `stdout` và `stderr` (`BR-3`):** Ở chế độ `stdio` JSON-RPC 2.0, `stdout` thuộc về riêng khung giao thức. Chỉ cần một dòng `println!` đi lạc là parser của IDE vỡ ngay, nên mọi log chẩn đoán bắt buộc đi ra `stderr`.
2. **Định tuyến qua một gateway duy nhất (`BR-1`):** Các công cụ trình duyệt (`browser_launch`, `browser_stop`, `browser_tile`, `browser_navigate`, `browser_screenshot`, `browser_evaluate`, `browser_interact`) không bao giờ tự gọi Chromium trực tiếp. Mọi thay đổi đều đi qua HTTP API của gateway đang chạy (`127.0.0.1:8765`), giúp giữ trọn khóa PID, tính nhất quán của SQLite, proxy forwarder và giới hạn RAM/CPU cho cả CLI, Console UI lẫn AI agent.
3. **Mặc định xóa mềm (`BR-2`):** Khi AI gọi `browser_delete`, profile chỉ chuyển gọn vào `trash` thay vì xóa bay thư mục dữ liệu ngay; muốn xóa vĩnh viễn thì bắt buộc truyền rõ `permanent: true`.

---

## 4. Quy trình kiểm tra cục bộ trước khi push (`SPEC-0501`)

Quy tắc chỉ thực sự giữ được nhịp làm việc khi anh em có thể chạy nó nhẹ nhàng ngay trên máy mình trước khi đẩy code:

```bash
node scripts/local-ci.mjs all
```

Chạy liền một mạch `glossary`, `core` (`cargo fmt`, `clippy -D warnings`, `cargo test`), `console` (kiểm tra vòng lặp phụ thuộc, typecheck, lint, unit test) và `docker` giúp bắt lệch ngay khi đầu óc còn nhớ rõ mình vừa sửa gì, đỡ tốn thời gian chờ CI xa.

---

Viết công cụ tốt cho thời đại làm việc cùng AI thực ra rất giống làm việc với một đội ngũ kỹ sư ở xa: mỗi phần rõ một chủ, hợp đồng dừng nhanh khi sai, chung một cổng thực thi duy nhất, và có những bước kiểm tra tự động sẵn sàng nhắc mình mỗi khi câu chữ bắt đầu mơ hồ.
