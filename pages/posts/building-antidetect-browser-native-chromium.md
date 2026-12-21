---
title: "Xây dựng trình duyệt Antidetect bằng cách vá trực tiếp mã nguồn C++ của Chromium"
date: 2026-10-06T14:30:00Z
lang: vi
duration: 10min
type: blog
description: "Ghi chép kiến trúc khi tự xây dựng trình duyệt Antidetect bằng các bản vá C++ gốc trong Chromium: cờ dòng lệnh, nhiễu tất định, cô lập profile và vượt qua các bộ kiểm tra bot hiện đại."
---

Khi làm thu thập dữ liệu, kiểm thử trình duyệt không giao diện hoặc vận hành hạ tầng nhiều định danh tách biệt, chuyện xử lý các nền tảng phát hiện bot hiện đại (như Cloudflare Turnstile, DataDome, Kasada hay Akamai Bot Manager) luôn là một bài toán kỹ thuật khá gai góc.

Đa số cách làm phổ biến hiện nay là chèn các đoạn JavaScript shim vào Puppeteer hoặc Playwright (`puppeteer-extra-plugin-stealth`). Tuy nhiên, những hệ thống anti-bot thế hệ mới phát hiện kiểu can thiệp này khá dễ dàng bằng cách soi tính toàn vẹn của prototype (`Function.prototype.toString`, getter/setter proxy, hoặc các chỉ báo Lies trên CreepJS).

Bài viết này mình ghi lại kiến trúc và cách làm thực tế khi xây dựng một **Antidetect Browser** bằng cách vá **trực tiếp mã nguồn C++ của Chromium (Blink & V8)** kết hợp vài script PowerShell gọn gàng.

---

## 1. Vì sao mẹo chèn JavaScript dễ bị lộ?

Phần lớn thư viện stealth cố ghi đè thuộc tính trình duyệt sau khi tài liệu khởi tạo hoặc thông qua `Page.addScriptToEvaluateOnNewDocument`:

1. **Bẫy soi Prototype:** Dùng `Object.defineProperty` để che `navigator.webdriver` hay `navigator.plugins` luôn để lại dấu vết. Các bộ kiểm tra chỉ cần gọi `Object.getOwnPropertyDescriptor` hoặc soi `Function.prototype.toString()` là biết ngay có lớp bọc proxy ở giữa.
2. **Lệch thời điểm thực thi:** Những đoạn script kiểm tra nhúng sẵn trong HTML gốc thường chạy trước cả khi extension hay user script kịp can thiệp.
3. **Nhiễu giả trên Canvas và WebGL:** Bọc `toDataURL()` hay `getImageData()` bằng JavaScript rất dễ tạo ra phân phối dữ liệu khác thường — chỉ cần phân tích tần số là lộ dấu hiệu nhân tạo.

Cách giải quyết tận gốc hơn là **sửa thẳng mã nguồn C++ của Chromium (Blink và V8)**: mọi thông số dấu vân tay phần cứng được biến đổi tự nhiên ngay từ tầng lõi trước khi trả ra cho JavaScript runtime.

---

## 2. Kiến trúc lõi: Can thiệp ở tầng C++ gốc

### Bộ sinh số giả ngẫu nhiên tất định (Deterministic PRNG)
Một trình duyệt antidetect tử tế không đổi dấu vân tay ngẫu nhiên sau mỗi lần tải lại trang — nó cần **tính tất định tuyệt đối**:
* Với cùng một mã seed (`--fingerprint=<seed>`), trình duyệt luôn tạo ra cùng một bộ đặc trưng phần cứng nhất quán (Canvas, WebGL, AudioContext, RAM, số nhân CPU) xuyên suốt mọi lần mở.
* Đổi sang mã seed khác, trình duyệt lập tức trở thành một thiết bị hoàn toàn khác nhưng vẫn hợp lý từ trong ra ngoài.

```mermaid
flowchart TD
    subgraph Engine["Chromium C++ Core Engine"]
        PRNG["Deterministic PRNG Seed\n(--fingerprint=133742)"]
        Blink["Blink / V8 Native Hook"]
        PRNG --> Blink
    end

    subgraph Hardware["Simulated Hardware Signatures (Native C++)"]
        Canvas["Canvas Hash (Micro Noise Injection)"]
        WebGL["WebGL Realistic GPU Simulation"]
        Audio["AudioContext Frequency Jitter"]
        Memory["Device Memory (8 / 16 / 32 GB)"]
        CPU["Hardware Concurrency (Cores)"]
        Blink --> Canvas
        Blink --> WebGL
        Blink --> Audio
        Blink --> Memory
        Blink --> CPU
    end

    subgraph Verification["Independent Verification Suites"]
        Sanny["bot.sannysoft.com\n(WebDriver = False)"]
        Creep["CreepJS\n(Lies = 0)"]
        Iphey["iphey.com\n(Trustworthy = Pass)"]
    end

    Hardware --> Verification
```

### Ba trụ cột cô lập định danh
* **Cô lập profile:** Mỗi không gian làm việc dùng một thư mục dữ liệu riêng (`--user-data-dir`) để tách sạch cookie, cache, IndexedDB và LocalStorage.
* **Nhân ẩn mình (Stealth Engine):**
  * Loại bỏ cờ `navigator.webdriver` ngay từ mã nguồn gốc.
  * Hỗ trợ kiểm tra cây Shadow DOM đóng một cách tự nhiên.
  * Hạn chế các dấu vết lộ ra từ Chrome DevTools Protocol (CDP).
* **Tổ hợp phần cứng hợp lý:** Thông số WebGL, hãng GPU, renderer và tập shader extension luôn khớp với hệ điều hành đang giả lập, tránh những tổ hợp phi thực tế.

---

## 3. Bảng tham chiếu các cờ CLI

Dưới đây là các cờ dòng lệnh mình dùng thường xuyên khi mở bản Chromium C++ đã vá:

| Cờ CLI | Ví dụ giá trị | Mục đích |
| :--- | :--- | :--- |
| **`--fingerprint=<seed>`** | `133742` *(32-bit Integer)* | **Seed lõi.** Bật biến đổi dấu vân tay tất định (Canvas, Audio, WebGL, Fonts, RAM, CPU). |
| **`--fingerprint-platform=<os>`** | `windows`, `macos`, `linux` | Đặt hệ điều hành giả lập trong `navigator.platform` và Client Hints. |
| **`--fingerprint-platform-version=<ver>`** | `"10.0.0"`, `"15.2.0"` | Phiên bản chi tiết của hệ điều hành. |
| **`--fingerprint-brand=<brand>`** | `Chrome`, `Edge`, `Opera`, `Vivaldi` | Thương hiệu trình duyệt trong `navigator.userAgentData`. |
| **`--fingerprint-brand-version=<ver>`** | `148.0.7778.215` | Chuỗi phiên bản trình duyệt chi tiết. |
| **`--fingerprint-hardware-concurrency=<n>`** | `8`, `16` | Số nhân CPU (`navigator.hardwareConcurrency`). Nếu bỏ trống sẽ suy ra từ seed. |
| **`--timezone="<tz>"`** | `"Asia/Ho_Chi_Minh"`, `"UTC"` | Ghi đè múi giờ ở tầng C++ trong `Intl.DateTimeFormat` mà không sửa giờ máy thật. |
| **`--lang=<locale>`** | `en-US` | Ngôn ngữ giao diện chính của trình duyệt. |
| **`--accept-lang=<locales>`** | `en-US,en;q=0.9` | Chuỗi ngôn ngữ gửi kèm HTTP `Accept-Language` và `navigator.languages`. |
| **`--proxy-server="<proto>://<host>:<port>"`** | `socks5://127.0.0.1:1080` | Định tuyến lưu lượng qua proxy SOCKS5 hoặc HTTP. |
| **`--disable-non-proxied-udp`** | *(Cờ bật/tắt)* | Ngăn WebRTC STUN rò rỉ IP thật vượt ra ngoài đường hầm proxy. |
| **`--disable-spoofing=<list>`** | `font,gpu` | Tắt có chọn lọc từng module: `font`, `audio`, `canvas`, `clientrects`, `gpu`. |
| **`--user-data-dir=<path>`** | `~/.tuquet/browser/profiles/p1` | Cô lập hoàn toàn cookie, cache và trạng thái phiên. |
| **`--no-first-run`** | *(Cờ bật/tắt)* | Bỏ qua màn hình chào mừng lần đầu. |
| **`--no-default-browser-check`** | *(Cờ bật/tắt)* | Tắt thông báo hỏi đặt trình duyệt mặc định. |

---

## 4. Cấu trúc thư mục (Một nguồn chuẩn duy nhất)

Để quản lý nhiều profile độc lập đỡ rối mắt, mình gom toàn bộ đường dẫn về một thư mục gốc duy nhất (có ghi chi tiết thêm trong tài liệu [Dedicated Browser Runtime](https://docs.tuquet.com/en/tuquet/browser/)):

```text
~/.tuquet/browser/
├── runtimes/
│   └── stealth/                              # Native C++ patched Chromium runtime
│       ├── chrome.exe
│       ├── chrome.dll
│       └── ...
├── profiles/
│   ├── profile_01/                           # Profile 1: Seed 133742 (Direct Egress)
│   └── profile_02/                           # Profile 2: Seed 987654 (Proxy Egress)
└── scripts/
    ├── launch_profile1.ps1                   # Launch Profile 1 script
    ├── launch_profile2_proxy.ps1             # Launch Profile 2 with Proxy
    └── compare_side_by_side.ps1              # Side-by-side split screen verification
```

---

## 5. Script khởi chạy bằng PowerShell

Vài script gọn nhẹ mình hay dùng để mở nhanh và kiểm tra chéo các profile:

### Ví dụ 1: Mở Profile 1 (Seed A, kết nối trực tiếp)

```powershell
$ChromeBin = "$HOME\.tuquet\browser\runtimes\stealth\chrome.exe"
$ProfileDir = "$HOME\.tuquet\browser\profiles\profile_01"

if (-not (Test-Path -Path $ProfileDir)) {
    New-Item -ItemType Directory -Path $ProfileDir -Force | Out-Null
}

$ChromeArgs = @(
    "--user-data-dir=$ProfileDir",
    "--fingerprint=133742",
    "--fingerprint-platform=windows",
    "--fingerprint-brand=Chrome",
    "--fingerprint-brand-version=148.0.7778.215",
    "--fingerprint-hardware-concurrency=8",
    "--timezone=Asia/Ho_Chi_Minh",
    "--lang=en-US,en;q=0.9",
    "--no-first-run",
    "--no-default-browser-check",
    "https://bot.sannysoft.com"
)

Write-Host "[Stealth Browser] Launching Profile 1 (Seed: 133742)..."
Start-Process -FilePath $ChromeBin -ArgumentList $ChromeArgs
```

---

### Ví dụ 2: Mở Profile 2 (Seed B, Proxy SOCKS5, chặn rò rỉ WebRTC)

```powershell
$ChromeBin = "$HOME\.tuquet\browser\runtimes\stealth\chrome.exe"
$ProfileDir = "$HOME\.tuquet\browser\profiles\profile_02"

if (-not (Test-Path -Path $ProfileDir)) {
    New-Item -ItemType Directory -Path $ProfileDir -Force | Out-Null
}

$ChromeArgs = @(
    "--user-data-dir=$ProfileDir",
    "--fingerprint=987654",
    "--fingerprint-platform=windows",
    "--fingerprint-brand=Chrome",
    "--fingerprint-brand-version=148.0.7778.215",
    "--fingerprint-hardware-concurrency=16",
    "--timezone=Asia/Ho_Chi_Minh",
    "--lang=en-US,en;q=0.9",
    "--proxy-server=socks5://127.0.0.1:1080",
    "--disable-non-proxied-udp",
    "--no-first-run",
    "--no-default-browser-check",
    "https://iphey.com"
)

Write-Host "[Stealth Browser] Launching Profile 2 (Seed: 987654 | Proxy Mode)..."
Start-Process -FilePath $ChromeBin -ArgumentList $ChromeArgs
```

---

### Ví dụ 3: So sánh song song 2 profile (`compare_side_by_side.ps1`)

Tự mở hai cửa sổ `960x1040` cạnh nhau để mình dễ đối chiếu sự tách biệt dấu vân tay bằng mắt thường:

```powershell
$ChromeBin = "$HOME\.tuquet\browser\runtimes\stealth\chrome.exe"
$Profile1 = "$HOME\.tuquet\browser\profiles\profile_01"
$Profile2 = "$HOME\.tuquet\browser\profiles\profile_02"
$TargetUrl = if ($args.Count -gt 0) { $args[0] } else { "https://iphey.com" }

# Window 1 (Left Half - Seed: 133742)
$Args1 = @(
    "--user-data-dir=$Profile1",
    "--fingerprint=133742",
    "--fingerprint-brand=Chrome",
    "--lang=en-US,en;q=0.9",
    "--window-position=0,0",
    "--window-size=960,1040",
    "--no-first-run",
    "--no-default-browser-check",
    $TargetUrl
)
Start-Process -FilePath $ChromeBin -ArgumentList $Args1

Start-Sleep -Seconds 2

# Window 2 (Right Half - Seed: 987654 - SOCKS5 Proxy)
$Args2 = @(
    "--user-data-dir=$Profile2",
    "--fingerprint=987654",
    "--fingerprint-brand=Chrome",
    "--lang=en-US,en;q=0.9",
    "--proxy-server=socks5://127.0.0.1:1080",
    "--disable-non-proxied-udp",
    "--window-position=960,0",
    "--window-size=960,1040",
    "--no-first-run",
    "--no-default-browser-check",
    $TargetUrl
)
Start-Process -FilePath $ChromeBin -ArgumentList $Args2
```

---

## 6. Kết quả kiểm tra thực tế trên các bộ đo

Bảng đối chiếu khi mình chạy song song hai profile trên cùng một máy:

| Hạng mục kiểm tra | Cửa sổ 1 (Seed `133742` - Trực tiếp) | Cửa sổ 2 (Seed `987654` - Proxy) | Ý nghĩa kỹ thuật |
| :--- | :--- | :--- | :--- |
| **IP đầu ra (`iphey.com`)** | `198.51.100.24` *(Trực tiếp)* | `203.0.113.88` *(Proxy riêng)* | ✅ **Cô lập IP hoàn toàn, không rò STUN** |
| **Trạng thái tin cậy Iphey** | Trustworthy: **Pass** | Trustworthy: **Pass** | ✅ **Vượt qua các phép kiểm hành vi** |
| **`navigator.webdriver`** | `false` *(Xanh)* | `false` *(Xanh)* | ✅ **Gỡ cờ WebDriver ngay từ gốc** |
| **Canvas Signature Hash** | Hash A *(Riêng biệt)* | Hash B *(Riêng biệt)* | ✅ **Nhiễu phân phối tất định** |
| **WebGL Renderer** | Cấu hình GPU A | Cấu hình GPU B | ✅ **Khớp hợp lý với hệ điều hành** |
| **Số lượng Lies trên CreepJS** | **`0 Lies`** | **`0 Lies`** | ✅ **Không có dấu vết sửa prototype** |
| **Bộ nhớ (`deviceMemory`)** | 16 GB | 32 GB | ✅ **Mức RAM thực tế hợp lý** |
| **Tính ổn định khi mở lại** | Cùng 1 Hash mỗi lần mở | Cùng 1 Hash mỗi lần mở | ✅ **Không bị nhảy lệch bất thường** |

---

## 7. Ba nguyên tắc giữ an toàn khi vận hành

1. **Gắn chặt mỗi định danh với một seed cố định:** Một tài khoản chỉ nên đi với đúng một `--fingerprint` seed xuyên suốt vòng đời. Đổi seed liên tục chẳng khác gì thay phần cứng máy tính đột ngột mỗi ngày — rất dễ bị hệ thống bảo mật gắn cờ.
2. **Đồng bộ ngôn ngữ và múi giờ theo IP proxy:** Khi đi qua proxy ở một quốc gia cụ thể, nhớ chỉnh `--lang` và `--timezone` cho khớp để tránh lệch Geo-IP.
3. **Luôn bật `--disable-non-proxied-udp` khi dùng proxy:** Các truy vấn WebRTC STUN chạy qua UDP có thể lọt ra ngoài HTTP/SOCKS5 proxy, nên cờ này gần như bắt buộc để không vô tình lộ IP thật.
