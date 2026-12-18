---
title: Nguyen Dinh Tu - Curriculum Vitae
titleVi: Hồ sơ năng lực
display: Curriculum Vitae
displayVi: Hồ sơ năng lực
description: Software Engineer and Architect with 10+ years of experience building enterprise web, mobile, and desktop apps, Java microservices, Data Warehouses, and AI agent workflows.
image: https://avatars.githubusercontent.com/u/20990824?v=4
lang: en
date: 2026-12-14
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
    <span class="cv-role-badge text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-medium">Software Engineer, Architect</span>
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

- Software Engineer and Architect with over 10 years of experience building enterprise web, mobile, and desktop apps, Java microservices, and OLAP Data Warehouses. I served as Tech Lead, PM, and CPO.
- I work with TypeScript (React, Vue, Tauri), Java (Spring Boot), Node.js (NestJS), and Rust (Tokio). My focus spans real-time EV telemetry portals, OLAP Data Warehouses, high-concurrency e-commerce, and high-availability services.
- I lead mixed remote and onsite engineering teams for Korean and global companies. I also created [Operon](https://github.com/operon-system/operon), a local-first browser runtime in Rust and desktop app.

## TECHNICAL SKILLS

| Domain | Technologies |
| :--- | :--- |
| Architecture | Microservices, Micro-frontends, Design Systems, Local-First Desktop, AI Agents (MCP, Skills) |
| Frontend | TypeScript, React, Next.js, Vue, React Native (WebView Bridge), Tauri, Tailwind CSS, TanStack Query |
| Backend | Java (Spring Boot), Rust (Tokio, Axum), Node.js (NestJS), C# (.NET Core), Python, REST, GraphQL, gRPC, WebSockets, Kafka, RabbitMQ |
| Data, Cloud, QA | PostgreSQL, ClickHouse, Apache Solr, MS SQL, Redis, Docker, Kubernetes (AKS, AWS), OpenTelemetry, Playwright, JUnit |

## WORK EXPERIENCE

<CvExperienceTable lang="en" />

## FEATURED PROJECTS

### 1. [09/2024 – Present] VinFast Digital Twin Portal ([vinfastauto.com](https://vinfastauto.com)) <span id="vinfast" data-cv-anchor="vinfast"></span>

- **Role:** Technical Leader, 6-member team (Hybrid Remote and Onsite, Active)
- **Key Impact:**
  - Designed modular React dashboards (Design System, ECharts, TanStack Query) and Java Spring Boot services with live WebSocket telemetry on Azure AKS.
  - Cut Data Warehouse query latency under 150ms using QueryDSL, JOOQ, materialized views, and Redis Pub/Sub. Kept large live data tables at 60fps.
  - Set up API contracts, automated CI checks, and AI-assisted coding workflows for the team.
- <span class="print:hidden"><strong>Architecture Notes:</strong> <a href="/posts/telemetry-architecture-100k-evs">100k+ EV Telemetry Architecture</a> · <a href="/posts/optimizing-60fps-ev-dashboard">Sustaining 60 FPS Dashboards</a></span>

### 2. [01/2025] Lotte World Adventure App ([adventure.lotteworld.com](https://adventure.lotteworld.com)) – Phase 1 Delivery <span id="lotte" data-cv-anchor="lotte"></span>

- **Role:** Technical Leader, 6 members (Korea, Hybrid Remote and Onsite)
- **Key Impact:**
  - Built React Native to React WebView bridges and Java Spring Boot backend integrations for the Seoul and Busan parks.
  - Built a device-ID check with MS SQL and Redis so staff enter gates in under one second without tickets. Synced ride wait times every five minutes with 3D Unity park maps.
- <span class="print:hidden"><strong>Architecture Notes:</strong> <a href="/posts/theme-park-ticketing-flash-sale-architecture">Theme Park Ticketing and Mobile WebView Bridge</a></span>

### 3. [05/2020 – 08/2024] SocialBeat ([socialbeat.vn](https://socialbeat.vn)) – Enterprise Social Listening and Business Intelligence <span id="socialbeat" data-cv-anchor="socialbeat"></span>

- **Role:** PM, Chief Product Officer (CPO), Principal Architect, 5+ engineers
- **Key Impact:**
  - Led product planning and built the OLAP pipeline (Kafka, ClickHouse, Apache Solr). It feeds React and ECharts dashboards across more than 100,000 data points.
  - Maintained 99.9% uptime through Kubernetes CI/CD and automated Playwright tests for major banks and airlines.
- **Enterprise Clients:** <CvClientList company-id="icomm" :exclude-ids="['socialbeat']" />

### 4. [12/2018 – 04/2020] ShopBase ([shopbase.com](https://www.shopbase.com)) – Cross-Border E-Commerce <span id="shopbase" data-cv-anchor="shopbase"></span>

- **Role:** Senior Fullstack Engineer, 10 members
- **Key Impact:**
  - Built fast Vue and React storefronts (LCP under 1.8s) and Spring Boot upsell APIs (under 60ms). Store conversion rose by 15 to 20%.
  - Added distributed inventory locks, RabbitMQ webhook workers, and Stripe and PayPal checkout flows that hold up during flash sales.

### 5. [2014 – 2018] Earlier Experience (Fintech, Telemedicine, Web) <span id="foundation"></span>

- <span data-cv-anchor="waku"></span>**Confidential Fintech Platform (Project Waku, TDT Asia, 2018):** Built an Angular and RxJS trading UI and Java Spring Boot ledger services with exact currency math, role-based access control, and JUnit tests.
- <span data-cv-anchor="drhereonline"></span>**Dr.HereOnline Telemedicine ([dochereonline.com](https://dochereonline.com), Lush Era, 2016–2018):** Built shared Java Spring REST APIs for Web, iOS, and Android apps, plus WebRTC video rooms for online consultations.
- <span data-cv-anchor="baophat"></span>**Enterprise SEO Portals (50+ Clients, Bao Phat, 2014–2016):** Built technical SEO and PHP/WordPress sites for over 50 clients, including <CvClientList company-id="baophat" />.

## OPEN-SOURCE ARCHITECTURE

### [2024 – Present] Operon ([github.com/operon-system/operon](https://github.com/operon-system/operon) · [operon.tuquet.com](https://operon.tuquet.com/)) – Local-First Runtime and Console <span id="operon" data-cv-anchor="operon"></span>

- **Role:** Creator, Principal Architect, Open-Source R&D
- **Key Impact:**
  - **Core Engine:** Built early versions in Node.js (NestJS) to handle browser control and Chrome DevTools Protocol (CDP) tasks. Moved the local core to Rust (Axum, Tokio, SQLite) in newer versions for faster startup and lower memory use.
  - **Desktop and Cloud:** Paired the local service with a Vue 3 and Tauri desktop app and a Supabase PostgreSQL backend for workspaces and secrets.
  - **Browser Isolation and AI Tools:** Added isolated Chromium profiles, a Model Context Protocol (MCP) server, and reusable agent skills.
- **Ecosystem:** <CvEcosystemList />
- **Stack:** Rust, Tokio, Axum, Node.js (NestJS), SQLite, TypeScript, Vue 3, Tauri v2, Shadcn UI, Supabase, MCP, Docker.

## EDUCATION AND AWARDS

<CvAwardsTable lang="en" />

</div>

<div class="lang-vi">

## TÓM TẮT

- Kỹ sư Phần mềm và Kiến trúc sư Hệ thống với hơn 10 năm kinh nghiệm xây dựng ứng dụng Web, Mobile, Desktop, Java Microservices và OLAP Data Warehouse (từng đảm nhiệm Tech Lead, PM, CPO).
- Làm việc trực tiếp với TypeScript (React, Vue, Tauri), Java (Spring Boot), Node.js (NestJS) và Rust (Tokio). Tập trung vào cổng telemetry xe điện thời gian thực, kho dữ liệu OLAP, thương mại điện tử tải cao và hệ thống độ sẵn sàng cao.
- Dẫn dắt các nhóm kỹ sư làm việc từ xa và tại văn phòng cho doanh nghiệp Hàn Quốc và quốc tế. Tác giả của [Operon](https://github.com/operon-system/operon), phần mềm quản lý trình duyệt local-first viết bằng Rust và Tauri.

## KỸ NĂNG CHUYÊN MÔN

| Lĩnh vực | Công nghệ chính |
| :--- | :--- |
| Kiến trúc | Microservices, Micro-frontends, Design Systems, Desktop Local-First, AI Agent (MCP, Skills) |
| Frontend | TypeScript, React, Next.js, Vue, React Native (WebView Bridge), Tauri, Tailwind CSS, TanStack Query |
| Backend | Java (Spring Boot), Rust (Tokio, Axum), Node.js (NestJS), C# (.NET Core), Python, REST, GraphQL, gRPC, WebSockets, Kafka, RabbitMQ |
| Dữ liệu, Cloud, QA | PostgreSQL, ClickHouse, Apache Solr, MS SQL, Redis, Docker, Kubernetes (AKS, AWS), OpenTelemetry, Playwright, JUnit |

## KINH NGHIỆM LÀM VIỆC

<CvExperienceTable lang="vi" />

## DỰ ÁN TIÊU BIỂU

### 1. [09/2024 – Hiện tại] VinFast Digital Twin Portal ([vinfastauto.com](https://vinfastauto.com)) <span data-cv-anchor="vinfast"></span>

- **Vai trò:** Technical Leader, nhóm 6 người (Hybrid Remote và Onsite, Đang triển khai)
- **Đóng góp chính:**
  - Thiết kế kiến trúc fullstack kết nối giao diện React dạng module (Design System dùng chung, ECharts, TanStack Query) với các dịch vụ Java Spring Boot và luồng WebSocket telemetry trên Azure AKS.
  - Giảm thời gian truy vấn Data Warehouse xuống dưới 150ms bằng QueryDSL, JOOQ, materialized view và Redis Pub/Sub. Giữ các bảng dữ liệu lớn chạy ổn định ở 60fps.
  - Chuẩn hóa hợp đồng API, các bước kiểm tra CI tự động và quy trình code có AI hỗ trợ cho cả nhóm.
- <span class="print:hidden"><strong>Bài viết kiến trúc:</strong> <a href="/posts/telemetry-architecture-100k-evs">Kiến trúc Telemetry 100k+ xe điện</a> · <a href="/posts/optimizing-60fps-ev-dashboard">Tối ưu Dashboard 60 FPS</a></span>

### 2. [01/2025] Lotte World Adventure App ([adventure.lotteworld.com](https://adventure.lotteworld.com)) – Hoàn tất GĐ 1 <span data-cv-anchor="lotte"></span>

- **Vai trò:** Technical Leader, 6 thành viên (Hàn Quốc, Hybrid Remote và Onsite)
- **Đóng góp chính:**
  - Phát triển cầu nối React Native sang React WebView và các dịch vụ Java Spring Boot tích hợp hệ thống công viên và đối tác tại Seoul và Busan.
  - Xây dựng bước kiểm tra device-ID với MS SQL và Redis để nhân viên vào cổng không cần vé trong chưa tới 1 giây. Đồng bộ thời gian chờ trò chơi mỗi 5 phút lên bản đồ 3D Unity.
- <span class="print:hidden"><strong>Bài viết kiến trúc:</strong> <a href="/posts/theme-park-ticketing-flash-sale-architecture">Kiến trúc Flash-Sale Vé Công Viên và WebView</a></span>

### 3. [05/2020 – 08/2024] SocialBeat ([socialbeat.vn](https://socialbeat.vn)) – Nền tảng Social Listening và Business Intelligence <span data-cv-anchor="socialbeat"></span>

- **Vai trò:** PM, Giám đốc Sản phẩm (CPO), Kiến trúc sư trưởng, nhóm 5+ kỹ sư
- **Đóng góp chính:**
  - Phụ trách định hướng sản phẩm và xây dựng luồng dữ liệu OLAP (Kafka, ClickHouse, Apache Solr) phục vụ dashboard React và ECharts với hơn 100,000 điểm dữ liệu.
  - Duy trì uptime 99.9% nhờ Kubernetes CI/CD và bộ kiểm thử Playwright tự động cho nhiều ngân hàng và hãng hàng không lớn.
- **Khách hàng tiêu biểu:** <CvClientList company-id="icomm" :exclude-ids="['socialbeat']" />

### 4. [12/2018 – 04/2020] ShopBase ([shopbase.com](https://www.shopbase.com)) – Thương mại điện tử xuyên biên giới <span data-cv-anchor="shopbase"></span>

- **Vai trò:** Senior Fullstack Engineer, 10 thành viên
- **Đóng góp chính:**
  - Xây dựng storefront Vue và React tải nhanh (LCP dưới 1.8s) cùng API upsell bằng Spring Boot (dưới 60ms), giúp tỷ lệ chuyển đổi của nhà bán tăng thêm 15 đến 20%.
  - Phát triển cơ chế khóa tồn kho phân tán, worker xử lý webhook bằng RabbitMQ và luồng thanh toán Stripe, PayPal chịu tải tốt trong các đợt flash-sale.

### 5. [2014 – 2018] Dự án Giai đoạn Đầu (Fintech, Y tế, Web Doanh nghiệp)

- <span data-cv-anchor="waku"></span>**Nền tảng Giao dịch Fintech (Project Waku, TDT Asia, 2018):** Xây dựng giao diện giao dịch bằng Angular, RxJS và dịch vụ sổ cái Java Spring Boot, xử lý tính toán tiền tệ chính xác, phân quyền theo vai trò và kiểm thử JUnit.
- <span data-cv-anchor="drhereonline"></span>**Dr.HereOnline Y tế từ xa ([dochereonline.com](https://dochereonline.com), Lush Era, 2016–2018):** Xây dựng hệ thống REST API Java Spring dùng chung cho Web, iOS, Android và phòng khám video trực tuyến WebRTC.
- <span data-cv-anchor="baophat"></span>**Website Doanh nghiệp và SEO (50+ Khách hàng, Bao Phat, 2014–2016):** Triển khai Technical SEO và website PHP/WordPress cho hơn 50 doanh nghiệp, tiêu biểu <CvClientList company-id="baophat" />.

## KIẾN TRÚC MÃ NGUỒN MỞ

### [2024 – Hiện tại] Operon ([github.com/operon-system/operon](https://github.com/operon-system/operon) · [operon.tuquet.com](https://operon.tuquet.com/)) – Runtime Local-First và Console <span data-cv-anchor="operon"></span>

- **Vai trò:** Tác giả, Kiến trúc sư trưởng, Mã nguồn mở
- **Đóng góp chính:**
  - **Core Engine:** Phát triển các phiên bản đầu bằng Node.js (NestJS) để quản lý trình duyệt và điều khiển qua Chrome DevTools Protocol (CDP). Về sau chuyển lõi xử lý sang Rust (Axum, Tokio, SQLite) giúp khởi chạy nhanh hơn và tốn ít bộ nhớ hơn.
  - **Desktop và Cloud:** Kết hợp dịch vụ chạy cục bộ với ứng dụng desktop Vue 3, Tauri và backend Supabase PostgreSQL để đồng bộ không gian làm việc và thông tin bảo mật.
  - **Cô lập trình duyệt và AI:** Hỗ trợ tách riêng từng hồ sơ Chromium an toàn, tích hợp máy chủ Model Context Protocol (MCP) và các Agent Skills cho AI.
- **Hệ sinh thái:** <CvEcosystemList />
- **Công nghệ:** Rust, Tokio, Axum, Node.js (NestJS), SQLite, TypeScript, Vue 3, Tauri v2, Shadcn UI, Supabase, MCP, Docker.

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
