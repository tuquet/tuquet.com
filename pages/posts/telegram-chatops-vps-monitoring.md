---
title: "Biến Telegram thành bảng điều khiển VPS và người gác cổng GitHub Actions"
date: 2026-10-03T12:30:00Z
lang: vi
duration: 6min
type: blog
description: "Cách tự dựng một con bot Telegram gọn nhẹ bằng Node.js để theo dõi sức khỏe VPS, nhận cảnh báo lỗi GitHub CI tức thì và bấm deploy ngay trên điện thoại."
---

Không biết anh em có hay rơi vào cảnh này giống mình không: tối thứ Sáu vừa kịp chạy `git push` xong một nhánh tính năng rồi vội ra ngoài đi ăn tối hoặc cà phê với bạn bè, nhưng trong đầu vẫn cứ lấn cấn:

> *"Không biết bộ test CI trên GitHub Actions có xanh không, hay lại trượt vì một lỗi lint lặt vặt?"*  
> *"Con cron job trên VPS cá nhân còn chạy ổn không, hay lại rò bộ nhớ rồi treo máy mất rồi?"*

Đang ngồi nói chuyện với bạn bè mà phải lôi laptop ra, phát 4G, gõ khóa SSH rồi tải đi tải lại trình duyệt thì thật sự rất bất tiện.

Thế là mình tự làm một con bot Telegram nhỏ gọn ([tuquet/bot](https://github.com/tuquet/bot), `@FlowupAI_bot`) để lo mấy việc đó ngay trên điện thoại. Trong bài này, mình chia sẻ lại cách làm đơn giản nhất để bạn cũng có thể biến chiếc điện thoại thành góc theo dõi hệ thống bỏ túi.

---

## 1. Con bot nhỏ này làm được những gì?

Cứ hình dung nó giống như một **anh bạn trực ca 24/7** chạy êm ru trên server của mình:

* **Xem sức khỏe server tức thì:** Gõ `/server` là bot trả ngay % CPU, RAM còn trống và dung lượng ổ cứng.
* **Theo dõi CI/CD nhiều repo:** Gõ `/ci all` để hỏi trạng thái build xanh/đỏ trên các nhánh GitHub mình đang chăm.
* **Gửi kèm log lỗi dễ hiểu:** Khi GitHub Actions hỏng, bot lấy 50 dòng cuối của bước lỗi gửi thẳng vào tin nhắn — đọc lướt là biết ngay thiếu biến môi trường hay sai cú pháp.
* **Bấm Deploy một chạm từ xa:** Khi sẵn sàng phát hành, chỉ cần chạm nút **Deploy** ngay dưới tin nhắn để kích hoạt repository dispatch mà không phải chạm tới terminal.
* **Báo bài mới và bản release:** Mỗi khi mình đăng bài viết mới hoặc gắn tag bản phát hành mã nguồn mở, bot tự gửi tóm tắt kèm đường dẫn lên kênh theo dõi.

```text
📱 Your Mobile Telegram Screen
┌───────────────────────────────────────────────┐
│ @FlowupAI_bot                                 │
│                                               │
│ 💻 VPS Health Report:                         │
│ • CPU: 12% | 4 Cores                          │
│ • RAM: 1.8GB / 7.6GB (23.7%)                 │
│ • Disk: 14.2GB / 80GB (18%)                   │
│ • Uptime: 14 days, 6 hours                    │
│                                               │
│ [ 📊 Inspect CI ] [ 🚀 Deploy ] [ 📦 Releases]│
└───────────────────────────────────────────────┘
```

---

## 2. Vì sao mình chọn Telegram thay vì Discord hay Slack?

* **Trải nghiệm trên điện thoại rất gọn:** Mở lên nhanh, thông báo đẩy ổn định, bàn phím nút bấm inline thiết kế vừa tay để dùng một tay.
* **Ăn rất ít tài nguyên:** Một con bot Node.js với thư viện mới tốn **chưa tới 25MB RAM**, chạy thoải mái ngay trên những con VPS nhỏ nhất (như gói 1GB RAM).
* **Không cần mở bất kỳ cổng nào:** Bot hoạt động bằng **Long Polling** — nó chủ động gọi ra ngoài tới API Telegram để lấy tin mới. Nhờ vậy bạn **không cần tên miền công khai, không cần chứng chỉ SSL và không phải mở port firewall**.

---

## 3. Tự dựng bot trong 4 bước đơn giản

Chỉ mất vài phút với Node.js và TypeScript là bạn đã có ngay một con bot ChatOps chạy thật.

### Bước 1: Tạo bot qua BotFather

1. Mở Telegram và tìm `@BotFather`.
2. Gửi `/newbot`, rồi làm theo hướng dẫn để đặt tên hiển thị và username (ví dụ `MyDevOpsBot`).
3. BotFather sẽ gửi bạn một **API Token** dạng `7123456789:AAFxxx_your_token_here`. Nhớ giữ kỹ mã này nhé.

### Bước 2: Khởi tạo dự án Node.js với GrammY

[GrammY](https://grammy.dev/) là thư viện viết bot Telegram cho Node.js rất dễ chịu, hỗ trợ TypeScript tốt từ đầu:

```bash
mkdir my-bot && cd my-bot
npm init -y
npm install grammy
```

Tạo file `bot.js`:

```javascript
import { Bot, InlineKeyboard } from 'grammy';
import os from 'os';

const bot = new Bot(process.env.TELEGRAM_TOKEN);

// Security boundary: Only allow your personal Telegram User ID
const ADMIN_ID = 123456789; // Replace with your ID from @userinfobot

// /start command: Render an interactive inline keyboard
bot.command('start', async (ctx) => {
  const keyboard = new InlineKeyboard()
    .text('💻 Inspect Server', 'check_server')
    .text('🚀 Deploy Website', 'do_deploy');

  await ctx.reply('Hello! Your personal DevOps assistant is online.', {
    reply_markup: keyboard,
  });
});

// Handle the "Inspect Server" callback button
bot.callbackQuery('check_server', async (ctx) => {
  const freeMem = (os.freemem() / 1024 / 1024 / 1024).toFixed(1);
  const totalMem = (os.totalmem() / 1024 / 1024 / 1024).toFixed(1);

  await ctx.reply(
    `💻 <b>VPS Metrics:</b>\n` +
    `• Free RAM: ${freeMem} GB / ${totalMem} GB\n` +
    `• Uptime: ${(os.uptime() / 3600).toFixed(1)} hours`,
    { parse_mode: 'HTML' }
  );
  await ctx.answerCallbackQuery();
});

bot.start();
console.log('Bot process started via long polling...');
```

Chạy thử ngay trên máy:

```bash
TELEGRAM_TOKEN="your_token_here" node bot.js
```

Mở bot trên điện thoại, gửi `/start`, bấm **Inspect Server**, chưa đầy một giây sau là thấy số liệu server trả về ngay.

---

## 4. Hai lưu ý bảo mật không nên bỏ qua

Đã giao quyền điều khiển server cho một khung chat thì nhất định phải cẩn thận:

### 1. Chặn chặt danh sách người được phép dùng
Đừng bao giờ mở các lệnh quản trị cho người lạ. Nếu thả bot vào nhóm chat, nhớ thêm middleware kiểm tra `ctx.from.id`:
* Ai không khớp đúng Admin ID của bạn thì từ chối thẳng các lệnh nhạy cảm (`reboot`, `deploy`, xem file).
* Người ngoài danh sách chỉ nên xem được những thông tin công khai vô hại.

### 2. Ưu tiên Long Polling thay vì Webhook cho máy cá nhân
Webhook tuy nhận đẩy nhanh, nhưng buộc bạn phải có tên miền công khai và mở cổng vào (443/8443). Long Polling gần như xóa sạch bề mặt tấn công từ ngoài internet, chạy êm cả sau NAT router lẫn mạng công ty siết firewall.

---

## Lời kết

Tự động hóa những việc lặt vặt qua Telegram giúp mình yên tâm hơn rất nhiều mỗi khi rời khỏi bàn làm việc. Chỉ vài chục dòng Node.js thôi nhưng biến một ứng dụng nhắn tin quen thuộc thành góc theo dõi rất tiện tay.

Mình để toàn bộ mã nguồn — gồm cả cấu hình systemd và luồng nối GitHub Actions — trong repo [tuquet/bot](https://github.com/tuquet/bot) cho bạn nào muốn tham khảo hoặc dùng thử.

---

### Bài viết liên quan về hạ tầng & giám sát
* [Kiến trúc Zero-Trust & cô lập rủi ro cho agency và freelancer làm web](/posts/zero-trust-architecture-agency-risk-management)
* [Chuyển tiếp SSH SOCKS5 ổn định qua cầu nối Cloudflare WebSocket](/posts/ssh-socks5-cloudflare-gateway)
