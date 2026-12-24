---
title: "Lộ trình & Bản đồ giải phẫu Frontend & Browser Engine: Render, Event Loop, SSR và 60fps"
date: 2026-12-22T08:00:00Z
lang: vi
duration: 6min
type: blog
art: plum
image: https://tuquet.com/posts/ban-do-giai-phau-frontend-browser-engine/og.png
description: "Vì sao có web mượt 60fps, có web cuộn là giật? Gỡ rối từ cây DOM, 16.6ms mỗi khung hình, Event Loop đến lúc nào nên chọn CSR, SSR hay SSG."
---

> [!TIP]
> **Bản đồ tương tác 7 tab (rẽ nhánh Render/Frame, CRP 16.6ms, JS Event Loop stepper, CSR/SSR/SSG, 18 mảnh ghép & 24 thuật ngữ):**
> <a href="/posts/ban-do-giai-phau-frontend-browser-engine/lab.html" target="_blank" rel="noopener">Mở Frontend Lab toàn màn hình →</a>

Mục tiêu: **Không chạy theo từng thư viện hay meta-framework mới** (React, Vue, Svelte, Solid, Next, Nuxt, Astro…). Hiểu đúng **6 câu hỏi vật lý của trình duyệt & Frontend** là bạn đọc vị được mọi giao diện từ blog tĩnh đến web editor 60fps.

---

## Phần 1 — Khung 6 câu hỏi giải phẫu mọi ứng dụng Frontend

Mỗi khi mở 1 codebase Frontend hoặc thiết kế màn hình mới, hỏi đúng 6 câu:

1. **Rendering & Delivery (HTML đầu tiên đến từ đâu?)**
   - Được tạo trên máy người dùng (`CSR`), dựng mới theo từng request (`SSR`), dựng sẵn lúc build (`SSG`/`ISR`), hay truyền từng phần (`Streaming SSR` / `RSC`)?
   - Kiểm tra xem trước khi JS chạy xong, người dùng nhìn thấy **màn hình trắng** hay **nội dung thật (FCP/LCP)**?

2. **Reactivity & Scheduling (Khi state đổi, cập nhật DOM bằng cách nào?)**
   - **Virtual DOM + Fiber (`React`):** render lại hàm component, diff cây cũ/mới, có thể ngắt quãng ưu tiên việc gấp (`Concurrent Mode`).
   - **Proxy + Fine-grained + VDOM (`Vue 3`):** theo dõi dependency chính xác từng thuộc tính, chỉ render lại đúng component cần cập nhật (compiler đánh dấu `patchFlag`).
   - **Compile-time / Signals (`Svelte` / `Solid`):** không cần VDOM diff; khi signal đổi thì cập nhật **thẳng** đúng node DOM phụ thuộc.

3. **Main Thread & Frame Budget (Có vượt trần 16.6 ms mỗi frame không?)**
   - Màn hình 60Hz chỉ cho **16.6 ms/frame** (120Hz chỉ **8.3 ms!**) để JS, Style, Layout, Paint và Composite chạy xong.
   - Ưu tiên animation chỉ chạm **Composite (`transform`, `opacity`)** chạy trên GPU; tránh chạm **Layout (`width`, `top`, `left`)** và cấm đọc–ghi DOM xen kẽ trong vòng lặp (**Layout Thrashing**).

4. **State & Data Fetching (Trạng thái nằm ở đâu và cache thế nào?)**
   - Tách bạch **Server State** (cache, refetch, stale-while-revalidate bằng `TanStack Query` / SWR) khỏi **Client UI State** (`Pinia`, `Zustand`, URL search params).
   - Giữ URL làm nguồn sự thật cho filter, tab, pagination để chia sẻ link và bấm Back/Forward đúng.

5. **Bundle, Network & Cache (Trình duyệt phải tải bao nhiêu KB để tương tác?)**
   - JS là tài nguyên đắt nhất theo mỗi KB (phải **tải → giải nén → parse → compile → execute** trên Main Thread).
   - Bật **Code Splitting**, **Tree Shaking**, `Cache-Control: immutable` cho asset có hash, `ETag` / `stale-while-revalidate` cho HTML/API, nén Brotli và tối ưu ảnh (`AVIF`/`WebP`, kích thước rõ ràng tránh CLS).

6. **Accessibility, Security & Observability (Có bền, an toàn và đo được trên máy thật không?)**
   - **A11y:** semantic HTML (`button`, `nav`, `dialog`), keyboard navigation, focus trap, độ tương phản màu, `prefers-reduced-motion`.
   - **Security:** chống **XSS** (không nhét HTML thô chưa sanitize), CSP header, cookie `HttpOnly` + `SameSite` + CSRF token.
   - **Perf thật (RUM):** đo **Core Web Vitals** (`LCP`, `INP`, `CLS`) từ user thật (4G, máy tầm trung), không chỉ nhìn MacBook M-series trên Wi-Fi công ty.

---

## Phần 2 — So sánh các mô hình Rendering & Framework

| Mô hình | HTML dựng ở đâu | TTFB | FCP / LCP | TTI / INP | SEO & CDN Cache | Phù hợp nhất | Bẫy hay gặp |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **CSR (SPA)** | Hoàn toàn trên Browser bằng JS | Rất nhanh (từ CDN) | Chậm (chờ tải JS + gọi API) | Chậm nếu bundle to | Yếu hơn; CDN cache dễ | Dashboard nội bộ, tool sau login | Màn hình trắng lâu, waterfall API |
| **SSR** | Server dựng lại **mỗi request** | Chậm hơn (chờ server + DB) | Nhanh (có HTML ngay) | Chậm bằng Hydration | SEO tốt; khó cache CDN nếu personalized | Trang cần data mới liên tục + SEO | TTFB cao nếu DB chậm; tốn CPU server |
| **SSG** | Dựng sẵn thành HTML tĩnh lúc **Build** | Nhanh nhất (CDN Edge) | Nhanh nhất | Rất nhanh nếu ít JS | Tuyệt đối (SEO + CDN) | Blog, docs, landing page | Thời gian build phình to khi hàng chục nghìn trang |
| **ISR / Streaming SSR** | Hybrid: tĩnh trước + tái tạo nền / stream từng chunk | Nhanh (stale cache / shell trước) | Rất nhanh | Tốt (selective hydration) | SEO rất tốt; CDN cache linh hoạt | E-commerce lớn, tin tức | Cache cũ/lệch giá (invalidation khó) |
| **RSC (React Server Components)** | Component chạy độc quyền trên Server, gửi RSC payload | Phụ thuộc server/cache | Nhanh | Tốt (không gửi JS thư viện server) | Tốt; stream theo Suspense | Next.js App Router, app dữ liệu nặng | Ranh giới `'use client'` dễ bị kéo phình bundle |
| **SPA Vue / React (Vite)** | Client-side với bundler ESM cực nhanh | Nhanh (static CDN) | Vừa–chậm (tùy code splitting) | Tốt nếu giữ JS gọn | Cần prerender/SSR nếu SEO gắt | SaaS app, Admin console, Tauri/Electron | Nhồi thư viện nặng vào entry chunk |

> **Quy luật chọn kiến trúc của Senior:** Đừng mang `SSR` + `Hydration` nặng nề cho một trang tài liệu tĩnh (dùng `SSG`/`Astro`), và cũng đừng ép `CSR` tải 1 MB JS cho trang bán hàng cần SEO + LCP < 2.5s!

---

## Phần 3 — Lộ trình học Frontend 6 tuần (từ gốc lên ngọn)

1. **Tuần 1 — Browser, HTML & CSS gốc:** Semantic HTML, Box Model, CSS Cascade Layers, Flexbox/Grid, Custom Properties, Critical Rendering Path (`DOM → CSSOM → Layout → Paint → Composite`), A11y cơ bản.
2. **Tuần 2 — JS Engine & Event Loop:** V8 Execution Context, Call Stack, Heap/GC, Closure, Prototype, `Promise` / `async-await`, **Microtask vs Macrotask**, `requestAnimationFrame` (`rAF`), Web Workers.
3. **Tuần 3 — Reactivity & State Architecture:** Virtual DOM/Fiber (`React`) vs Proxy/Fine-grained (`Vue 3`) vs Signals (`Svelte`/`Solid`), Server State (`TanStack Query`) vs Client State (`Pinia`/`Zustand`), Stale Closure, Controlled vs Uncontrolled.
4. **Tuần 4 — Network, Rendering Modes & Cache:** `CSR` / `SSR` / `SSG` / `ISR` / `Hydration`, HTTP/2 & HTTP/3, CORS preflight, `Cache-Control` / `ETag` / `SWR`, Service Worker, Bundler (`Vite`, Code Splitting, Tree Shaking).
5. **Tuần 5 — Performance 60fps & Core Web Vitals:** Ngân sách **16.6 ms**, `LCP` / `INP` / `CLS`, GPU compositing (`transform`/`opacity`), dẹp Layout Thrashing, virtualization cho list lớn, đọc Chrome DevTools Flamechart & Memory Heap Snapshot.
6. **Tuần 6 — Architecture, Testing & Security:** Thiết kế component bền vững, TypeScript strict contracts, unit/integration/E2E (`Vitest`, `Playwright`), XSS/CSRF/CSP, Error Boundary và đo RUM trên production.

---

## Cùng series & đọc thêm

- Bài thực chiến liên quan: [Tối ưu dashboard xe điện 60fps](/posts/optimizing-60fps-ev-dashboard) · Ôn trắc nghiệm tại [quiz.tuquet.com](https://quiz.tuquet.com/)
- [Database Engine: Cache, Pages, Read, Write và Cost](/posts/ban-do-giai-phau-database-engine)
- [Backend: Request, Concurrency, Queue và Reliability](/posts/ban-do-giai-phau-he-thong-backend)
- [Hạ tầng Linux, Docker và Kubernetes](/posts/ban-do-giai-phau-ha-tang-linux-docker-k8s)
- [AI Agent & LLM Harness: Context, KV Cache, RAG và Guardrails](/posts/ban-do-giai-phau-ai-agent-harness)
