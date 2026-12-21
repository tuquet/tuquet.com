---
title: Nguyen Dinh Tu - Curriculum Vitae
titleVi: Hồ sơ năng lực
display: Curriculum Vitae
displayVi: Hồ sơ năng lực
description: Engineering Manager, Technical Leader, and Product Leader with 10+ years of experience delivering high-scale enterprise platforms, OLAP data systems, smart-city monitoring, and local-first AI agent tooling.
image: https://avatars.githubusercontent.com/u/20990824?v=4
lang: en
date: 2026-12-21
updated: 'December 2026'
updatedVi: 'Tháng 12, 2026'
art: plum
class: 'cv-page'
---

<div class="cv-header mb-6">
  <div class="cv-header-top flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
    <div>
      <strong class="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Nguyen Dinh Tu</strong>
      <span class="profile-nickname text-sm text-zinc-500 dark:text-zinc-400 ml-2">(Tu Quet)</span>
    </div>
    <span class="cv-role-badge text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-medium">Engineering Manager · Technical Leader · Product Leader</span>
  </div>

  <div class="cv-contact-grid flex flex-wrap gap-x-4 gap-y-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 pt-2 border-t border-zinc-200 dark:border-zinc-800">
    <div><strong class="text-zinc-800 dark:text-zinc-200"><span class="lang-en">Phone:</span><span class="lang-vi">Điện thoại:</span></strong> <a href="tel:+84936683088" class="hover:underline">+84 936 683 088</a></div>
    <div><strong class="text-zinc-800 dark:text-zinc-200">Email:</strong> <a href="mailto:tunyk.93@gmail.com" class="hover:underline">tunyk.93@gmail.com</a></div>
    <div><strong class="text-zinc-800 dark:text-zinc-200"><span class="lang-en">Location:</span><span class="lang-vi">Địa điểm:</span></strong> <span class="lang-en">Ha Noi, Vietnam</span><span class="lang-vi">Hà Nội, Việt Nam</span></div>
    <div><strong class="text-zinc-800 dark:text-zinc-200">Website:</strong> <a href="https://tuquet.com/" target="_blank" rel="noopener">tuquet.com</a></div>
    <div><strong class="text-zinc-800 dark:text-zinc-200">GitHub:</strong> <a href="https://github.com/tuquet" target="_blank" rel="noopener">github.com/tuquet</a></div>
    <div><strong class="text-zinc-800 dark:text-zinc-200">LinkedIn:</strong> <a href="https://www.linkedin.com/in/tuquet" target="_blank" rel="noopener">linkedin.com/in/tuquet</a></div>
  </div>

  <CvActions />
</div>

<div class="lang-en">

## SUMMARY

- Over 10 years building software platforms for real users, working as **Technical Leader, PM, Principal Architect, and Chief Product Officer (CPO)** with teams of up to **12 people**.
- I enjoy turning hard data and operations problems into simple, reliable products—combining **people leadership**, **OLAP / real-time systems**, and **practical AI & browser automation** across Vietnam, Korea, and global markets.

## TECHNICAL SKILLS

| Domain | Technologies |
| :--- | :--- |
| Leadership & Product | Engineering Management (Hiring, 1-on-1, Mentoring, Performance Reviews), Product KPI Delivery, Multi-Project Risk Management, Microservices, Micro-frontends, Event-Driven, Design Systems, Local-First Architecture |
| Core Production | Java (Spring Boot), Rust (Axum, Tokio), C# (.NET Core), TypeScript, Vue, React, React Native, Tauri v2, Shadcn, Tailwind CSS, TanStack Query, ECharts |
| Data & Infrastructure | Apache Doris (DorisDB), ClickHouse, Apache Solr, PostgreSQL, MS SQL, Redis, Kafka, RabbitMQ, Supabase (Realtime, Edge Functions), Docker, Azure AKS, Kubernetes |
| AI, Automation & QA | Model Context Protocol (MCP), Agent Skills, Chrome DevTools Protocol (CDP), Playwright, Selenium, Appium, ADB, Automa, Browser Extensions, Python (AI model integration), AI Quality Evaluation (OCR, Vision), JUnit |
| Working Knowledge | Next.js, GraphQL, gRPC, AWS *(personal projects)* |

## WORK EXPERIENCE

<CvExperienceTable lang="en" />

## FEATURED PROJECTS

### 1. [09/2024 – Present] VinFast Digital Twin Portal ([vinfastauto.com](https://vinfastauto.com)) <span id="vinfast" data-cv-anchor="vinfast"></span>

- **Role:** Technical Leader, 6-member team (FE/BE/QA/BA, ~70% hands-on, Hybrid Remote and Onsite)
- **Key Impact:**
  - Supported live vehicle operations across **nearly 30 countries** with different rules and environments.
  - Cut grouped vehicle diagnostic (**DTC**) query time from **~30s to ~150ms** (at **~20M records/day** including duplicates during testing) and kept large live tables at **60fps**.
  - Built **FOTA campaign** tools that map ECUs to vehicle lines and release rules, supporting automated and semi-automated rollouts with clear analytics dashboards.
  - Set up shared API contracts, automated CI checks, and AI-assisted coding workflows with the team.
- **Tech Stack:** React, Design System, ECharts, TanStack Query, Java, Spring Boot, WebSocket, Apache Doris (DorisDB), MySQL, QueryDSL, JOOQ, Redis Pub/Sub, Azure AKS.
- <span class="print:hidden"><strong>Architecture Notes:</strong> <a href="/posts/telemetry-architecture-100k-evs">100k+ EV Telemetry Architecture</a> · <a href="/posts/optimizing-60fps-ev-dashboard">Sustaining 60 FPS Dashboards</a></span>

### 2. [01/2025] Lotte World Adventure App ([adventure.lotteworld.com](https://adventure.lotteworld.com)) – Phase 1 Delivery <span id="lotte" data-cv-anchor="lotte"></span>

- **Role:** Technical Leader, 6 members (Jamsil/Seoul & Busan, Korea)
- **Key Impact:**
  - Delivered **concurrently with VinFast**, managing meeting cadences, scope, and risks so both projects shipped without schedule overlap.
  - Built mobile-to-web bridges and **device-fingerprint** checks matched to client rules.
  - Enabled ticketless staff gate entry in **under 1 second** and synced ride wait times every 5 minutes to interactive park maps.
- **Tech Stack:** React Native, React WebView/iframe, Java, Spring Boot, MS SQL, Redis, 3D Unity.
- <span class="print:hidden"><strong>Architecture Notes:</strong> <a href="/posts/theme-park-ticketing-flash-sale-architecture">Theme Park Ticketing and Mobile WebView Bridge</a></span>

### 3. [05/2020 – 08/2024] Media, Traffic & Smart-City Intelligence Suite – iCOMM Tech. JSC <span id="socialbeat" data-cv-anchor="socialbeat"></span>

- **Role:** PM · Principal Architect → **Chief Product Officer (CPO)** (appointed alongside 2022–2023 awards), leading up to **12 members**
- **Key Impact:**
  - Handled **hiring, 1-on-1s, mentoring, and performance reviews**, planned roadmaps directly **with the CEO**, and worked toward an annual team KPI of **at least 6 new software products or major features per year**.
  - **Media & Press Monitoring ([SocialBeat](https://socialbeat.vn)):** Tracked press and media authors for policy violations, saved **page snapshots** as evidence for administrative enforcement, and sent alerts via a crawler Command Center.
  - **Traffic Camera Monitoring:** Built real-time streams for **thousands of cameras**, adding **virtual fences** and AI outputs (vehicle detection, congestion, license plates, violation alerts).
  - **Avatar (Windows & Android Automation):** Built bot and data-collection workflows spanning **Android apps** and **Chromium on Windows**.
  - **Smart City Operations (IOC):** Extended the traffic camera core into a shared operations dashboard with interactive maps and **POI** layers.
  - **Umami Analytics Migration:** Moved **Umami** from **PostgreSQL to ClickHouse**, cutting dashboard query time from **~3s to 500ms–1s**.
  - **Applied AI & Reliability:** Built app microsites and joined cross-team AI quality reviews for **facial recognition and OCR**. Worked closely with DevOps to keep **99.9% uptime**.
- **Tech Stack:** .NET Core (C#), Vue (~80%), React (~20%), Apache Solr, ClickHouse, PostgreSQL, Kafka, RabbitMQ, WebSocket, ADB, Appium, Selenium → Playwright, Automa, Browser Extensions, Python (AI integration), Kubernetes CI/CD.
- **Enterprise Clients:** <CvClientList company-id="icomm" :exclude-ids="['socialbeat']" />, Tam Anh General Hospital, Thanh Tra Newspaper, and Public Sector / Government Agencies.

### 4. [12/2018 – 04/2020] ShopBase ([shopbase.com](https://www.shopbase.com)) – Cross-Border E-Commerce <span id="shopbase" data-cv-anchor="shopbase"></span>

- **Role:** Senior Fullstack Engineer, 10 members
- **Key Impact:**
  - Built fast storefronts (**LCP < 1.8s**) and cross-sell/upsell APIs (**< 60ms**), helping B2B merchants lift store conversion by **15–20%**.
  - Contributed to distributed inventory locks, webhook workers, and checkout flows for flash sales.
- **Tech Stack:** Vue, React, Java, Spring Boot, RabbitMQ, Stripe, PayPal.

### 5. [2014 – 2018] Foundation Experience <span id="foundation"></span>

- **Role:** Fullstack Web & Mobile Developer (TDT Asia JSC, Lush Era, Bao Phat Web Solutions)
- **Key Impact:** <span data-cv-anchor="waku"></span><span data-cv-anchor="drhereonline"></span><span data-cv-anchor="baophat"></span>Worked on fintech (Project Waku, 2018), telemedicine (Dr.HereOnline, 2016–2018), and 50+ corporate/SEO sites (2014–2016, including <CvClientList company-id="baophat" />).
- **Tech Stack:** Angular, RxJS, Java, Spring Boot, WebRTC, PHP, WordPress, MySQL.

## OPEN-SOURCE & PRODUCT LAB

### 1. [2024 – Present] Operon ([operon.tuquet.com](https://operon.tuquet.com/)) – Local-First Browser Runtime & Console <span id="operon" data-cv-anchor="operon"></span>

- **Role:** Creator, Open-Source Maintainer (MIT)
- **Key Impact:**
  - Built a local-first browser runtime based on **5 years of experience building Avatar**, aiming for a small and reliable tool.
  - Paired the local daemon with a desktop/web console of **10 micro-apps**, isolated Chromium profiles, an **MCP** server, and reusable **Agent Skills**.
- **Tech Stack:** Rust, Axum, Tokio, SQLite, AES-256-GCM, CDP, Vue 3, Tauri v2, Shadcn UI, MCP.

### 2. Hugo BBQ ([hugobbq.com](https://hugobbq.com)) – POS & QR Table Ordering <span id="hugobbq" data-cv-anchor="hugobbq"></span>

- **Role:** Creator, Solo Engineer · 9-branch Operations
- **Key Impact:** Built and maintain a live **POS & QR table-ordering** app for **9 restaurant branches** I manage.
- **Tech Stack:** Vue, Supabase (Realtime, Edge Functions).

### 3. Operon Quiz ([quiz.tuquet.com](https://quiz.tuquet.com/)) – Free Offline-First Learning App <span id="operon-quiz" data-cv-anchor="operon-quiz"></span>

- **Role:** Creator, Open-Source Maintainer (MIT)
- **Key Impact:** Created a free, ad-free, no-login study app for students, parents, and self-learners—with **30 starter packs**, CSV/AI-prompt authoring, **A4 printable tests (1–4 shuffled codes)**, and a community repo (`quiz-packs`) published via CI.
- **Tech Stack:** Vue 3, TypeScript, Dexie (IndexedDB), Pinia, PWA.

## EDUCATION AND AWARDS

<CvAwardsTable lang="en" />

</div>

<div class="lang-vi">

## TÓM TẮT

- Hơn 10 năm xây dựng phần mềm phục vụ người dùng thực, từng làm **Technical Leader, PM, Principal Architect và Giám đốc Sản phẩm (CPO)** cùng đội ngũ tối đa **12 thành viên**.
- Tôi thích biến những bài toán dữ liệu và vận hành khó thành sản phẩm đơn giản, bền bỉ—kết hợp **quản lý đội ngũ**, **hệ thống OLAP / thời gian thực** và **ứng dụng AI / tự động hóa trình duyệt** tại Việt Nam, Hàn Quốc và quốc tế.

## KỸ NĂNG CHUYÊN MÔN

| Lĩnh vực | Công nghệ chính |
| :--- | :--- |
| Lãnh đạo & Sản phẩm | Quản lý đội ngũ (Tuyển dụng, 1-on-1, Mentoring, Đánh giá hiệu suất), Quản trị KPI sản phẩm, Quản lý rủi ro đa dự án, Kiến trúc Microservices, Micro-frontends, Hướng sự kiện, Design Systems, Local-First |
| Production Core | Java (Spring Boot), Rust (Axum, Tokio), C# (.NET Core), TypeScript, Vue, React, React Native, Tauri v2, Shadcn, Tailwind CSS, TanStack Query, ECharts |
| Dữ liệu & Hạ tầng | Apache Doris (DorisDB), ClickHouse, Apache Solr, PostgreSQL, MS SQL, Redis, Kafka, RabbitMQ, Supabase (Realtime, Edge Functions), Docker, Azure AKS, Kubernetes |
| AI, Automation & QA | Model Context Protocol (MCP), Agent Skills, Chrome DevTools Protocol (CDP), Playwright, Selenium, Appium, ADB, Automa, Browser Extensions, Python (tích hợp model AI), Đánh giá chất lượng AI (OCR, Vision), JUnit |
| Kiến thức mở rộng | Next.js, GraphQL, gRPC, AWS *(dự án cá nhân)* |

## KINH NGHIỆM LÀM VIỆC

<CvExperienceTable lang="vi" />

## DỰ ÁN TIÊU BIỂU

### 1. [09/2024 – Hiện tại] VinFast Digital Twin Portal ([vinfastauto.com](https://vinfastauto.com)) <span data-cv-anchor="vinfast"></span>

- **Vai trò:** Technical Leader, đội ngũ 6 người (FE/BE/QA/BA, ~70% trực tiếp code, Hybrid Remote & Onsite)
- **Đóng góp chính:**
  - Phục vụ vận hành xe điện trực tiếp cho **gần 30 quốc gia** với quy định và môi trường khác nhau.
  - Giảm thời gian truy vấn tổng hợp mã lỗi xe (**DTC**) từ **~30 giây xuống ~150ms** (với **~20 triệu bản ghi/ngày** gồm trùng lặp giai đoạn thử nghiệm) và giữ bảng dữ liệu lớn ổn định ở **60fps**.
  - Xây dựng công cụ chiến dịch **FOTA** (cập nhật phần mềm xe từ xa), ghép nối **ECU** theo dòng xe và quy tắc phát hành, hỗ trợ triển khai tự động & bán tự động cùng bảng phân tích rõ ràng.
  - Cùng nhóm thống nhất hợp đồng API, kiểm tra CI tự động và quy trình phát triển có AI hỗ trợ.
- **Công nghệ:** React, Design System, ECharts, TanStack Query, Java, Spring Boot, WebSocket, Apache Doris (DorisDB), MySQL, QueryDSL, JOOQ, Redis Pub/Sub, Azure AKS.
- <span class="print:hidden"><strong>Bài viết kiến trúc:</strong> <a href="/posts/telemetry-architecture-100k-evs">Kiến trúc Telemetry 100k+ xe điện</a> · <a href="/posts/optimizing-60fps-ev-dashboard">Tối ưu Dashboard 60 FPS</a></span>

### 2. [01/2025] Lotte World Adventure App ([adventure.lotteworld.com](https://adventure.lotteworld.com)) – Hoàn tất GĐ 1 <span data-cv-anchor="lotte"></span>

- **Vai trò:** Technical Leader, 6 thành viên (Hàn Quốc — Jamsil/Seoul & Busan)
- **Đóng góp chính:**
  - Triển khai **song song với VinFast**, linh hoạt điều phối họp, phạm vi và rủi ro để cả hai dự án bàn giao đúng tiến độ mà không chồng chéo.
  - Xây dựng cầu nối ứng dụng di động sang web và kiểm tra **device-fingerprint** theo quy tắc khách hàng.
  - Hỗ trợ nhân viên qua cổng không cần vé trong **dưới 1 giây** và đồng bộ thời gian chờ trò chơi mỗi 5 phút lên bản đồ công viên tương tác.
- **Công nghệ:** React Native, React WebView/iframe, Java, Spring Boot, MS SQL, Redis, 3D Unity.
- <span class="print:hidden"><strong>Bài viết kiến trúc:</strong> <a href="/posts/theme-park-ticketing-flash-sale-architecture">Kiến trúc Flash-Sale Vé Công Viên và WebView</a></span>

### 3. [05/2020 – 08/2024] Hệ sinh thái Giám sát Báo chí, Camera & Thành phố Thông minh – iCOMM Tech. JSC <span data-cv-anchor="socialbeat"></span>

- **Vai trò:** PM · Principal Architect → **Giám đốc Sản phẩm (CPO)** (bổ nhiệm gắn với các giải thưởng 2022–2023), quản lý trực tiếp tối đa **12 thành viên**
- **Đóng góp chính:**
  - Phụ trách **tuyển dụng, 1-on-1, mentoring và đánh giá hiệu suất**, lập kế hoạch tiến độ trực tiếp **cùng CEO**, và bám sát **KPI bộ phận (≥ 6 sản phẩm/tính năng lớn mỗi năm)**.
  - **Giám sát Báo chí & Truyền thông ([SocialBeat](https://socialbeat.vn)):** Theo dõi nguồn tin và tác giả vi phạm quy định, tự động lưu **snapshot trang** làm dẫn chứng xử lý hành chính và gửi cảnh báo qua Command Center.
  - **Giám sát Camera Giao thông:** Xây dựng luồng dữ liệu thời gian thực cho **hàng nghìn camera**, tích hợp **hàng rào ảo** và đầu ra AI (phát hiện phương tiện, ùn tắc, biển số, cảnh báo vi phạm).
  - **Avatar (Tự động hóa Windows & Android):** Xây dựng luồng bot và thu thập dữ liệu giữa **ứng dụng Android** và **trình duyệt Chromium (Windows)**.
  - **Giám sát Thành phố Thông minh (IOC):** Mở rộng lõi nền tảng camera thành bảng điều hành chung kết hợp bản đồ tương tác và các lớp điểm quan tâm (**POI**).
  - **Chuyển đổi Umami (Phân tích hành vi):** Chuyển cơ sở dữ liệu từ **PostgreSQL sang ClickHouse**, giảm thời gian truy vấn dashboard từ **~3 giây xuống 500ms–1s**.
  - **Ứng dụng AI & Hạ tầng:** Xây dựng microsite ứng dụng và tham gia đánh giá chất lượng AI cho **nhận diện khuôn mặt & OCR**; phối hợp cùng DevOps giữ **uptime 99.9%**.
- **Công nghệ:** .NET Core (C#), Vue (~80%), React (~20%), Apache Solr, ClickHouse, PostgreSQL, Kafka, RabbitMQ, WebSocket, ADB, Appium, Selenium → Playwright, Automa, Browser Extensions, Python (tích hợp AI), Kubernetes CI/CD.
- **Khách hàng tiêu biểu:** <CvClientList company-id="icomm" :exclude-ids="['socialbeat']" />, Bệnh viện Đa khoa Tâm Anh, Báo Thanh Tra và Khối cơ quan Nhà nước / Chính phủ.

### 4. [12/2018 – 04/2020] ShopBase ([shopbase.com](https://www.shopbase.com)) – Thương mại điện tử xuyên biên giới <span data-cv-anchor="shopbase"></span>

- **Vai trò:** Senior Fullstack Engineer, 10 thành viên
- **Đóng góp chính:**
  - Xây dựng storefront tải nhanh (**LCP < 1.8s**) cùng API cross-sell/upsell (**< 60ms**), góp phần giúp tỷ lệ chuyển đổi cho nhà bán B2B tăng thêm **15–20%**.
  - Tham gia cơ chế khóa tồn kho phân tán, worker xử lý webhook và luồng thanh toán chịu tải trong các đợt flash sale.
- **Công nghệ:** Vue, React, Java, Spring Boot, RabbitMQ, Stripe, PayPal.

### 5. [2014 – 2018] Kinh nghiệm Nền tảng

- **Vai trò:** Lập trình viên Web & Mobile (TDT Asia JSC, Lush Era, Bao Phat Web Solutions)
- **Đóng góp chính:** <span data-cv-anchor="waku"></span><span data-cv-anchor="drhereonline"></span><span data-cv-anchor="baophat"></span>Tham gia dự án fintech (Project Waku, 2018), y tế từ xa (Dr.HereOnline, 2016–2018) và 50+ website doanh nghiệp/SEO (2014–2016, tiêu biểu <CvClientList company-id="baophat" />).
- **Công nghệ:** Angular, RxJS, Java, Spring Boot, WebRTC, PHP, WordPress, MySQL.

## MÃ NGUỒN MỞ & DỰ ÁN THỰC TẾ

### 1. [2024 – Hiện tại] Operon ([operon.tuquet.com](https://operon.tuquet.com/)) – Runtime Trình duyệt Local-First & Console <span data-cv-anchor="operon"></span>

- **Vai trò:** Tác giả, mã nguồn mở (MIT)
- **Đóng góp chính:**
  - Xây dựng lõi runtime trình duyệt local-first từ **5 năm kinh nghiệm làm Avatar**, hướng tới công cụ gọn nhẹ và ổn định.
  - Kết hợp daemon cục bộ với giao diện desktop/web gồm **10 micro-app**, cô lập hồ sơ Chromium, **MCP server** và **Agent Skills**.
- **Công nghệ:** Rust, Axum, Tokio, SQLite, AES-256-GCM, CDP, Vue 3, Tauri v2, Shadcn UI, MCP.

### 2. Hugo BBQ ([hugobbq.com](https://hugobbq.com)) – POS & Gọi món QR tại bàn <span data-cv-anchor="hugobbq"></span>

- **Vai trò:** Tác giả, tự phát triển · Vận hành 9 cửa hàng
- **Đóng góp chính:** Tự xây dựng và duy trì ứng dụng **POS & gọi món QR tại bàn** cho **9 cửa hàng** tôi quản lý.
- **Công nghệ:** Vue, Supabase (Realtime, Edge Functions).

### 3. Operon Quiz ([quiz.tuquet.com](https://quiz.tuquet.com/)) – Ứng dụng học tập offline miễn phí <span data-cv-anchor="operon-quiz"></span>

- **Vai trò:** Tác giả, mã nguồn mở (MIT)
- **Đóng góp chính:** Tạo ứng dụng ôn tập miễn phí, không quảng cáo, không cần đăng nhập cho học sinh, phụ huynh và người tự học—gồm **30 bộ đề khởi điểm**, soạn đề CSV/AI Prompt, **in phiếu A4 (1–4 mã đề đảo)** và kho đề cộng đồng (`quiz-packs`) tự xuất bản qua CI.
- **Công nghệ:** Vue 3, TypeScript, Dexie (IndexedDB), Pinia, PWA.

## HỌC VẤN VÀ GIẢI THƯỞNG

<CvAwardsTable lang="vi" />

</div>

<style>
.cv-page,
.cv-page .prose {
  --uno: font-sans;
}

.cv-page .prose em {
  font-family: inherit;
  font-size: 1em;
}

.cv-page .prose table a.cv-scope-link {
  border-bottom-color: transparent;
  text-decoration: none;
}

.cv-page .prose table a.cv-scope-link:hover {
  border-bottom-color: currentColor;
  text-decoration: none;
}

@media (min-width: 640px) {
  .cv-page .prose table {
    display: table;
    width: 100%;
  }

  .cv-page .prose table th,
  .cv-page .prose table td {
    min-width: auto;
  }

  .cv-page .prose table th:first-child,
  .cv-page .prose table td:first-child {
    white-space: nowrap;
  }
}

@media print {
  @page {
    size: A4;
    margin: 11mm 13mm;
  }

  html,
  body,
  html.dark,
  html.dark body {
    --uno: font-sans;
    background: #fff !important;
    color: #18181b !important;
    overflow: visible !important;
    height: auto !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  main:has(.cv-page) {
    padding: 0 !important;
    overflow: visible !important;
  }

  main:has(.cv-page) > .prose.mb-8 {
    display: none !important;
  }

  .cv-page,
  .cv-page *,
  .cv-page .prose {
    font-family: inherit;
  }

  .cv-page .prose {
    --fg-light: #52525b;
    --fg: #18181b;
    --fg-deep: #09090b;
    --fg-deeper: #09090b;
    max-width: 100% !important;
    font-size: 10.8px !important;
    line-height: 1.42 !important;
    color: #18181b !important;
  }

  .cv-page .cv-header {
    margin-bottom: 0.6em !important;
  }

  .cv-page .cv-header-top {
    display: flex !important;
    flex-direction: row !important;
    align-items: baseline !important;
    justify-content: space-between !important;
    gap: 0.5rem !important;
    margin-bottom: 0.25rem !important;
  }

  .cv-page .cv-header-top strong {
    font-size: 20px !important;
    line-height: 1.15 !important;
  }

  .cv-page .cv-role-badge {
    font-size: 11px !important;
    white-space: nowrap;
  }

  .cv-page .cv-contact-grid {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 0.18rem 0.9rem !important;
    padding-top: 0.35rem !important;
    font-size: 10px !important;
    line-height: 1.35 !important;
    border-top-color: #d4d4d8 !important;
  }

  .cv-page .prose strong,
  .cv-page .prose h1,
  .cv-page .prose h2,
  .cv-page .prose h3,
  .cv-page .prose a,
  .cv-page .text-zinc-900,
  .cv-page .text-zinc-800,
  .cv-page [class*='dark:text-zinc-50'],
  .cv-page [class*='dark:text-zinc-200'] {
    color: #09090b !important;
  }

  .cv-page .prose em,
  .cv-page .text-zinc-600,
  .cv-page .text-zinc-500,
  .cv-page .profile-nickname,
  .cv-page [class*='dark:text-zinc-400'] {
    color: #3f3f46 !important;
  }

  .cv-page .prose em {
    font-family: inherit !important;
    font-size: 1em !important;
  }

  .cv-page .prose code {
    --uno: font-mono;
    font-size: 0.88em !important;
    font-weight: 500 !important;
    color: #18181b !important;
    background-color: #f4f4f5 !important;
    border: 1px solid #e4e4e7 !important;
    padding: 0.04em 0.28em !important;
    border-radius: 3px !important;
  }

  .cv-page .prose a {
    border-bottom: none !important;
    text-decoration: none !important;
  }

  .cv-page .prose .border-zinc-200,
  .cv-page [class*='dark:border-zinc-800'] {
    border-color: #d4d4d8 !important;
  }

  .cv-page .prose h2 {
    font-size: 11.5px !important;
    font-weight: 700 !important;
    letter-spacing: 0.04em;
    margin-top: 0.95em !important;
    margin-bottom: 0.4em !important;
    border-bottom: 1px solid #d4d4d8;
    padding-bottom: 0.18em;
    break-after: avoid;
    page-break-after: avoid;
  }

  .cv-page .prose h3 {
    font-size: 11px !important;
    font-weight: 700 !important;
    margin-top: 0.7em !important;
    margin-bottom: 0.25em !important;
    opacity: 1 !important;
    color: #09090b !important;
    break-after: avoid;
    page-break-after: avoid;
  }

  .cv-page .prose p {
    margin-top: 0.35em !important;
    margin-bottom: 0.45em !important;
    orphans: 3;
    widows: 3;
  }

  .cv-page .prose ul {
    list-style-type: disc !important;
    padding-left: 1.25em !important;
    margin-top: 0.25em !important;
    margin-bottom: 0.4em !important;
    orphans: 3;
    widows: 3;
  }

  .cv-page .prose ul > li {
    padding-left: 0.15em !important;
    margin-top: 0.14em !important;
    margin-bottom: 0.14em !important;
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .cv-page .prose ul > li::before {
    display: none !important;
  }

  .cv-page .prose li:has(> .print\:hidden) {
    display: none !important;
  }

  .cv-page .prose table {
    display: table !important;
    width: 100% !important;
    margin-top: 0.4em !important;
    margin-bottom: 0.6em !important;
    font-size: 10px !important;
    line-height: 1.35 !important;
    border-collapse: collapse !important;
  }

  .cv-page .prose table th,
  .cv-page .prose table td {
    min-width: auto !important;
    padding: 0.28em 0.45em !important;
    vertical-align: top !important;
  }

  .cv-page .prose table th:first-child,
  .cv-page .prose table td:first-child {
    padding-left: 0 !important;
  }

  .cv-page .prose table th:last-child,
  .cv-page .prose table td:last-child {
    padding-right: 0 !important;
  }

  .cv-page .prose tr {
    break-inside: avoid;
    page-break-inside: avoid;
    border-bottom-color: #d4d4d8 !important;
  }

  .cv-page .prose thead {
    border-bottom-color: #a1a1aa !important;
  }

  .cv-page .header-anchor {
    display: none !important;
  }

  .cv-page .slide-enter,
  .cv-page .slide-enter-content > * {
    animation: none !important;
    opacity: 1 !important;
    translate: none !important;
  }
}
</style>
