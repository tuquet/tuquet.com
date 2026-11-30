---
title: Nguyen Dinh Tu - Curriculum Vitae
titleVi: Nguyễn Đình Tú - Hồ sơ năng lực (CV)
display: Curriculum Vitae
displayVi: Hồ sơ năng lực (CV)
description: Software Engineer & Architect with 10+ years of experience building enterprise software, web/mobile/desktop platforms, Java microservices, Data Warehouse systems, and AI agent workflows.
image: https://avatars.githubusercontent.com/u/20990824?v=4
lang: en
date: 2026-11-27
updated: 'November 2026'
updatedVi: 'Tháng 11, 2026'
art: plum
class: 'cv-page'
---

<div class="cv-header mb-6">
  <div class="cv-header-top flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
    <div>
      <strong class="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Nguyen Dinh Tu</strong>
      <span class="profile-nickname text-sm text-zinc-500 dark:text-zinc-400 ml-2">(Tu Quet)</span>
    </div>
    <span class="cv-role-badge text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-medium">Software Engineer &amp; Architect</span>
  </div>

  <div class="cv-contact-grid flex flex-wrap gap-x-4 gap-y-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 pt-2 border-t border-zinc-200 dark:border-zinc-800">
    <div><strong class="text-zinc-800 dark:text-zinc-200"><span class="lang-en">Phone:</span><span class="lang-vi">Điện thoại:</span></strong> <a href="tel:+84936683088" class="hover:underline">+84 936 683 088</a></div>
    <div><strong class="text-zinc-800 dark:text-zinc-200">Email:</strong> <a href="mailto:tunyk.93@gmail.com" class="hover:underline">tunyk.93@gmail.com</a></div>
    <div><strong class="text-zinc-800 dark:text-zinc-200"><span class="lang-en">Location:</span><span class="lang-vi">Vị trí:</span></strong> <span class="lang-en">Ha Noi, Vietnam</span><span class="lang-vi">Hà Nội, Việt Nam</span></div>
    <div><strong class="text-zinc-800 dark:text-zinc-200">Website:</strong> <a href="https://tuquet.com/" target="_blank" rel="noopener">tuquet.com</a></div>
    <div><strong class="text-zinc-800 dark:text-zinc-200">GitHub:</strong> <a href="https://github.com/tuquet" target="_blank" rel="noopener">github.com/tuquet</a></div>
    <div><strong class="text-zinc-800 dark:text-zinc-200">LinkedIn:</strong> <a href="https://www.linkedin.com/in/tuquet" target="_blank" rel="noopener">linkedin.com/in/tuquet</a></div>
  </div>

  <CvActions />
</div>

<div class="lang-en">

## SUMMARY

- **Software Engineer & Architect** with **10+ years** of end-to-end ownership across enterprise web, mobile, desktop, Java microservices, and OLAP Data Warehouses (**Tech Lead, PM, CPO**).
- **Scale & Reliability:** Hands-on across **TypeScript (React, Vue, Tauri)**, **Java (Spring Boot)**, and **Rust (Tokio)** — cutting Data Warehouse query latency (`< 150ms`), sustaining **`60fps`** real-time telemetry grids, and maintaining **`99.9%`** production uptime.
- **Systems R&D & Leadership:** Technical Leader guiding hybrid engineering squads for Korean and global enterprises; creator of [Operon](https://github.com/operon-system/operon), a two-plane local-first Rust runtime and browser console.

## CORE COMPETENCIES & TECHNICAL SKILLS

| Domain | Stack & Architecture Focus |
| :--- | :--- |
| **Architecture & Systems** | Microservices, Micro-frontends, Design Systems, Two-Plane Local-First Runtimes, AI Agent Workflows (MCP, Skills) |
| **Frontend & Client** | TypeScript, React, Next.js, Vue, React Native (WebView Bridge), Tauri, Tailwind CSS, TanStack Query |
| **Backend & Streaming** | Java (Spring Boot), Rust (Tokio, Axum), C# (.NET Core), Python, REST, GraphQL, gRPC, WebSockets, Kafka, RabbitMQ |
| **Data, Cloud & QA** | PostgreSQL, ClickHouse, Apache Solr, MS SQL, Redis, Docker, Kubernetes (AKS / AWS), OpenTelemetry, Playwright, JUnit |

## WORK EXPERIENCE

<CvExperienceTable lang="en" />

## FEATURED PROJECTS

### 1. [09/2024 – Present] VinFast Digital Twin Portal ([vinfastauto.com](https://vinfastauto.com)) <span id="vinfast"></span>

- **Role:** Technical Leader · 6-member cross-functional squad (Hybrid Remote & Onsite · Active)
- **Key Impact:**
  - Owned fullstack architecture uniting modular **React** dashboards (shared Design System, ECharts, TanStack Query) with **Java / Spring Boot** microservices and real-time WebSocket telemetry streams on Azure AKS.
  - Cut Data Warehouse query latency below **`< 150ms`** (QueryDSL/JOOQ, materialized views, Redis Pub/Sub) while keeping high-density live grids responsive at **`60fps`**.
  - Standardized spec contracts, automated CI quality gates, and AI-assisted delivery workflows across the team.
- **Architecture Notes:** [100k+ EV Telemetry Architecture](/posts/telemetry-architecture-100k-evs) · [Sustaining 60 FPS Dashboards](/posts/optimizing-60fps-ev-dashboard)

### 2. [01/2025] Lotte World Adventure App ([adventure.lotteworld.com](https://adventure.lotteworld.com)) – Phase 1 Delivery <span id="lotte"></span>

- **Role:** Technical Leader · Concurrent Engagement (6 members · Korea · Hybrid Remote & Onsite)
- **Key Impact:**
  - Led mobile **React Native <-> React WebView** bridges and **Java / Spring Boot** park & partner backend integrations for Seoul & Busan parks.
  - Engineered a fail-closed device-ID verification flow (MS SQL, Redis) for sub-second ticketless staff entry and synced 5-minute ride wait-time feeds with 3D Unity park maps.
- **Architecture Notes:** [Theme Park Ticketing & Mobile WebView Bridge](/posts/theme-park-ticketing-flash-sale-architecture)

### 3. [05/2020 – 08/2024] SocialBeat ([socialbeat.vn](https://socialbeat.vn)) – Enterprise Social Listening & BI <span id="socialbeat"></span>

- **Role:** PM, Chief Product Officer (CPO) & Principal Architect · 5+ engineers
- **Key Impact:**
  - Owned product strategy and OLAP architecture (**Kafka -> ClickHouse / Apache Solr -> React & ECharts**) powering real-time dashboards across **`100,000+`** data points.
  - Sustained **`99.9%`** SLA uptime through Kubernetes CI/CD and automated Playwright suites for major banking & aviation enterprises.
- **Enterprise Clients:** <CvClientList company-id="icomm" :exclude-ids="['socialbeat']" />

### 4. [12/2018 – 04/2020] ShopBase ([shopbase.com](https://www.shopbase.com)) – Cross-Border E-Commerce <span id="shopbase"></span>

- **Role:** Senior Fullstack Engineer · 10 members
- **Key Impact:**
  - Engineered high-speed Vue/React storefronts (`LCP < 1.8s`) and Spring Boot upsell APIs (`< 60ms`), lifting merchant conversion by **`15–20%`**.
  - Built distributed inventory locks, RabbitMQ webhook workers, and Stripe/PayPal checkout flows resilient under flash-sale spikes.

### 5. [2014 – 2018] Earlier Engineering Foundation (Fintech, Telemedicine & Enterprise Web) <span id="foundation"></span>

- **Confidential Fintech Platform (`Project Waku`, TDT Asia · 2018):** Angular/RxJS trading UI and Java/Spring Boot/Batch ledger services with exact currency math, RBAC security, and JUnit coverage.
- **Dr.HereOnline Telemedicine ([dochereonline.com](https://dochereonline.com), Lush Era · 2016–2018):** Shared Java/Spring REST APIs across Web, iOS, and Android clients plus WebRTC video consultation rooms.
- **Enterprise & SEO Portals (50+ Clients, Bao Phat · 2014–2016):** Technical SEO and PHP/WordPress platforms including <CvClientList company-id="baophat" />.

## OPEN-SOURCE ARCHITECTURE

### [2024 – Present] Operon ([github.com/operon-system/operon](https://github.com/operon-system/operon) · [operon.tuquet.com](https://operon.tuquet.com/)) – Local-First Runtime & Console <span id="operon"></span>

- **Role:** Creator & Principal Architect · Open-Source R&D
- **Key Impact:**
  - Designed a decoupled two-plane architecture separating a device-local Rust engine (**`opn` `:8765`**, Axum, Tokio, SQLite) from a Supabase PostgreSQL control plane (multi-workspace RLS, Vault secrets, `SKIP LOCKED` job leases).
  - Enforced single-instance daemon arbitration, asymmetric UI/worker process isolation, deterministic Chromium profile sandboxing, and a **Vue 3 / Tauri v2** micro-app `host shell` (`@operon/kernel`) with built-in **MCP server** & reusable **Agent Skills**.
- **Deep Dive:** [Building an Antidetect Browser from C++ Patched Chromium](/posts/building-antidetect-browser-native-chromium)
- **Ecosystem:** <CvEcosystemList />
- **Stack:** Rust, Tokio, Axum, SQLite, TypeScript, Vue 3, Tauri v2, Shadcn UI, Supabase, MCP, Docker.

## EDUCATION & AWARDS

<CvAwardsTable lang="en" />

</div>

<div class="lang-vi">

## TÓM TẮT

- **Software Engineer & Architect** với **hơn 10 năm** trực tiếp thiết kế và làm chủ các nền tảng Web, Mobile, Desktop, Java Microservices và Data Warehouse (**Tech Lead, PM, CPO**).
- **Hiệu năng & Độ tin cậy:** Thực chiến chuyên sâu **TypeScript (React, Vue, Tauri)**, **Java (Spring Boot)** và **Rust (Tokio)** — tối ưu truy vấn Data Warehouse dưới **`< 150ms`**, giữ giao diện telemetry mượt **`60fps`** và vận hành ổn định **`99.9%`** uptime.
- **Nghiên cứu Hệ thống & Lãnh đạo:** Technical Leader dẫn dắt đội ngũ đa chức năng cho các đối tác Hàn Quốc và quốc tế; tác giả của [Operon](https://github.com/operon-system/operon), nền tảng runtime Rust local-first hai tầng và desktop console kiến trúc micro-app.

## NĂNG LỰC CỐT LÕI & CÔNG NGHỆ

| Lĩnh vực | Trọng tâm Kiến trúc & Công nghệ |
| :--- | :--- |
| **Kiến trúc & Hệ thống** | Microservices, Micro-frontends, Design Systems, Two-Plane Local-First Runtimes, AI Agent Workflows (MCP, Skills) |
| **Frontend & Client** | TypeScript, React, Next.js, Vue, React Native (WebView Bridge), Tauri, Tailwind CSS, TanStack Query |
| **Backend & Streaming** | Java (Spring Boot), Rust (Tokio, Axum), C# (.NET Core), Python, REST, GraphQL, gRPC, WebSockets, Kafka, RabbitMQ |
| **Dữ liệu, Cloud & QA** | PostgreSQL, ClickHouse, Apache Solr, MS SQL, Redis, Docker, Kubernetes (AKS / AWS), OpenTelemetry, Playwright, JUnit |

## KINH NGHIỆM LÀM VIỆC

<CvExperienceTable lang="vi" />

## DỰ ÁN TIÊU BIỂU

### 1. [09/2024 – Hiện tại] VinFast Digital Twin Portal ([vinfastauto.com](https://vinfastauto.com))

- **Vai trò:** Technical Leader · Squad 6 thành viên (Hybrid Remote & Onsite · Đang triển khai)
- **Đóng góp chính:**
  - Làm chủ kiến trúc fullstack kết nối giao diện **React** dạng module (Design System dùng chung, ECharts, TanStack Query) với các microservice **Java / Spring Boot** và luồng WebSocket telemetry trên Azure AKS.
  - Giảm độ trễ truy vấn Data Warehouse xuống **`< 150ms`** (QueryDSL/JOOQ, materialized view, Redis Pub/Sub) và giữ các bảng dữ liệu telemetry mật độ cao ổn định ở **`60fps`**.
  - Chuẩn hóa đặc tả kỹ thuật, automated CI gates và quy trình phát triển có AI hỗ trợ cho toàn đội ngũ.
- **Bài viết kiến trúc:** [Kiến trúc Telemetry 100k+ xe điện](/posts/telemetry-architecture-100k-evs) · [Tối ưu Dashboard 60 FPS](/posts/optimizing-60fps-ev-dashboard)

### 2. [01/2025] Lotte World Adventure App ([adventure.lotteworld.com](https://adventure.lotteworld.com)) – Hoàn tất GĐ 1

- **Vai trò:** Technical Leader · Triển khai song song (6 thành viên · Hàn Quốc · Hybrid Remote & Onsite)
- **Đóng góp chính:**
  - Dẫn dắt phát triển cầu nối **React Native <-> React WebView** và các microservice **Java / Spring Boot** tích hợp hệ thống công viên và đối tác tại Seoul & Busan.
  - Xây dựng luồng xác thực device-ID fail-closed (MS SQL, Redis) cho nhân viên vào cổng không cần vé dưới 1 giây và đồng bộ thời gian chờ trò chơi mỗi 5 phút lên bản đồ 3D Unity.
- **Bài viết kiến trúc:** [Kiến trúc Flash-Sale Vé Công Viên & WebView](/posts/theme-park-ticketing-flash-sale-architecture)

### 3. [05/2020 – 08/2024] SocialBeat ([socialbeat.vn](https://socialbeat.vn)) – Nền tảng Social Listening & BI

- **Vai trò:** PM, Giám đốc Sản phẩm (CPO) & Kiến trúc sư trưởng · Đội ngũ 5+ kỹ sư
- **Đóng góp chính:**
  - Làm chủ chiến lược sản phẩm và kiến trúc OLAP (**Kafka -> ClickHouse / Apache Solr -> React & ECharts**) phục vụ dashboard BI trực quan **`100,000+`** điểm dữ liệu.
  - Duy trì **`99.9%`** SLA uptime thông qua Kubernetes CI/CD và kiểm thử tự động Playwright cho các ngân hàng và hãng hàng không lớn.
- **Khách hàng tiêu biểu:** <CvClientList company-id="icomm" :exclude-ids="['socialbeat']" />

### 4. [12/2018 – 04/2020] ShopBase ([shopbase.com](https://www.shopbase.com)) – Thương mại điện tử xuyên biên giới

- **Vai trò:** Senior Fullstack Engineer · 10 thành viên
- **Đóng góp chính:**
  - Phát triển storefront Vue/React tốc độ cao (`LCP < 1.8s`) và API upsell thời gian thực bằng Spring Boot (`< 60ms`), giúp tăng tỷ lệ chuyển đổi cho nhà bán thêm **`15–20%`**.
  - Xây dựng cơ chế khóa tồn kho phân tán, RabbitMQ webhook worker và luồng thanh toán Stripe/PayPal chịu tải flash-sale.

### 5. [2014 – 2018] Nền tảng Kỹ thuật Giai đoạn Đầu (Fintech, Y tế & Web Doanh nghiệp)

- **Nền tảng Giao dịch Fintech (`Project Waku`, TDT Asia · 2018):** Giao diện Angular/RxJS và dịch vụ sổ cái Java/Spring Boot/Batch tính toán tiền tệ chính xác, phân quyền RBAC và kiểm thử JUnit.
- **Dr.HereOnline Y tế từ xa ([dochereonline.com](https://dochereonline.com), Lush Era · 2016–2018):** Hệ thống REST API Java/Spring dùng chung cho Web, iOS, Android và phòng khám video trực tuyến WebRTC.
- **Cổng thông tin Doanh nghiệp & SEO (50+ Khách hàng, Bao Phat · 2014–2016):** Technical SEO và nền tảng PHP/WordPress cho hơn 50 doanh nghiệp, tiêu biểu <CvClientList company-id="baophat" />.

## KIẾN TRÚC MÃ NGUỒN MỞ

### [2024 – Hiện tại] Operon ([github.com/operon-system/operon](https://github.com/operon-system/operon) · [operon.tuquet.com](https://operon.tuquet.com/)) – Runtime Local-First & Console

- **Vai trò:** Tác giả & Kiến trúc sư trưởng · R&D Mã nguồn mở
- **Đóng góp chính:**
  - Thiết kế kiến trúc 2 tầng tách rời giữa engine Rust chạy trên thiết bị (**`opn` `:8765`**, Axum, Tokio, SQLite) và tầng điều phối Supabase PostgreSQL (`workspace` RLS, Vault secrets, `SKIP LOCKED` job leases).
  - Triển khai single-instance daemon arbitration, cô lập vòng đời tiến trình UI/worker, sandboxing hồ sơ trình duyệt Chromium và `host shell` micro-app **Vue 3 / Tauri v2** (`@operon/kernel`) tích hợp sẵn **MCP server** & **Agent Skills**.
- **Phân tích chuyên sâu:** [Xây dựng Antidetect Browser từ Chromium C++](/posts/building-antidetect-browser-native-chromium)
- **Hệ sinh thái:** <CvEcosystemList />
- **Công nghệ:** Rust, Tokio, Axum, SQLite, TypeScript, Vue 3, Tauri v2, Shadcn UI, Supabase, MCP, Docker.

## HỌC VẤN & GIẢI THƯỞNG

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

@media (min-width: 640px) {
  .cv-page .prose table {
    display: table;
    width: 100%;
  }

  .cv-page .prose table th,
  .cv-page .prose table td {
    min-width: auto;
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
