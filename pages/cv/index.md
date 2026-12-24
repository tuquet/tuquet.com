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
  <div class="cv-header-top flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
    <div>
      <strong class="cv-name text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Nguyen Dinh Tu</strong>
    </div>
    <div class="cv-role-badges flex flex-wrap gap-1.5">
      <span class="cv-role-badge inline-flex items-center rounded border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-300">Engineering Manager</span>
      <span class="cv-role-badge inline-flex items-center rounded border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-300">Technical Leader</span>
      <span class="cv-role-badge inline-flex items-center rounded border border-zinc-200 dark:border-zinc-800 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-300">Product Leader</span>
    </div>
  </div>

  <div class="cv-contact-grid flex flex-wrap gap-x-4 gap-y-1.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 pt-2 border-t border-zinc-200 dark:border-zinc-800">
    <div><strong class="text-zinc-500 dark:text-zinc-400"><span class="lang-en">Phone:</span><span class="lang-vi">Điện thoại:</span></strong> <a href="tel:+84936683088" class="hover:underline">+84 936 683 088</a></div>
    <div><strong class="text-zinc-500 dark:text-zinc-400">Email:</strong> <a href="mailto:tunyk.93@gmail.com" class="hover:underline">tunyk.93@gmail.com</a></div>
    <div><strong class="text-zinc-500 dark:text-zinc-400"><span class="lang-en">Location:</span><span class="lang-vi">Địa điểm:</span></strong> <span class="cv-contact-val"><span class="lang-en">Ha Noi, Vietnam</span><span class="lang-vi">Hà Nội, Việt Nam</span></span></div>
    <div><strong class="text-zinc-500 dark:text-zinc-400">Website:</strong> <a href="https://tuquet.com/" target="_blank" rel="noopener">tuquet.com</a></div>
    <div><strong class="text-zinc-500 dark:text-zinc-400">GitHub:</strong> <a href="https://github.com/tuquet" target="_blank" rel="noopener">github.com/tuquet</a></div>
  </div>

  <CvActions />
</div>

<div class="lang-en">

## Summary

- Over 10 years building platforms across Technical Leader, PM, Principal Architect, and **CPO** roles with teams up to **12 members**.
- Led delivery of enterprise systems for **VinFast / Vingroup** and **Lotte World / Lotte Group (Korea)**, plus high-volume data platforms for banking and public-sector clients.
- Turns complex data and operations problems into reliable products, combining people leadership, OLAP/real-time systems, and practical AI & browser automation.

## Technical skills

| Domain | Technologies |
| :--- | :--- |
| Leadership & Product | Engineering Management (Hiring, 1-on-1, Mentoring, Performance Reviews), Product KPI Delivery, Multi-Project Risk Management, Microservices, Micro-frontends, Event-Driven, Design Systems, Local-First Architecture |
| Core Production | Java (Spring Boot), Golang, Rust (Axum, Tokio), C# (.NET Core), Node.js, PHP (CakePHP, WordPress), TypeScript, Vue, React, React Native, Tauri v2, Shadcn, Tailwind CSS, TanStack Query, ECharts |
| Data & Infrastructure | Apache Doris (DorisDB), ClickHouse, Elasticsearch, Apache Solr, Apache Cassandra, PostgreSQL, MS SQL (SQL Server), MySQL, Redis, Kafka, RabbitMQ, Supabase (Realtime, Edge Functions), Docker, AWS, Azure AKS, Kubernetes |
| AI, Automation & QA | AI Tooling (Claude, Codex, Antigravity, OpenRouter), Model Context Protocol (MCP), Agent Skills & Harnesses, Chrome DevTools Protocol (CDP), Playwright, Selenium, Appium, ADB, Automa, Browser Extensions, Python (AI model integration), AI Quality Evaluation (OCR, Vision), JUnit |
| Working Knowledge | Next.js, GraphQL, gRPC *(personal projects)* |
| Languages | Vietnamese (Native), English (Working conversational proficiency) |

## Work experience

<CvExperienceTable lang="en" />

## Featured projects

<h3 class="cv-entry-head"><span class="cv-entry-title">VinFast Digital Twin Portal <span class="cv-entry-meta">— Vingroup · <a href="https://vinfastauto.com" target="_blank" rel="noopener">vinfastauto.com</a></span></span><span class="cv-entry-date">09/2024 – Present</span><span id="vinfast" data-cv-anchor="vinfast"></span></h3>

- **Role:** Technical Leader, 6-member team (FE/BE/QA/BA, ~70% hands-on, Hybrid Remote and Onsite)
- **Key Impact:**
  - Led fleet DTC & FOTA delivery across **nearly 30 countries**, adapting to market-specific environments and rules.
  - Adopted **Apache Doris (DorisDB)** before release to offload heavy **DTC × VIN × model × platform** joins from the main DB; built **Kafka consumer → batch** ingestion cutting grouped DTC queries from **~30s to ~150ms** (~20M records/day).
  - Designed a **unified API contract** for dynamic dashboard widgets (`timeRange`, dynamic filters, distinct `VIN`/`DTC`/`location`), lightweight **choropleth world map** (GeoJSON/TopoJSON via Mapshaper), **TanStack Query** background cache, and **virtual scroll** at **60fps**.
  - Built **FOTA campaign** scheduling (filtering `platform`/`model` to VIN lists) with real-time rollout status via **Redis Pub/Sub → SSE**.
  - Delivered async DTC exports (worker zip → **S3 presigned URL** with configurable TTL → **notification**) and migrated the Twin frontend from **JS to TypeScript (SOLID)**.
  - Contributed to an internal agentic harness *(confidential)*, shared API contracts, automated CI checks, and AI-assisted coding workflows.
- **Tech Stack:** React, TypeScript, Design System, ECharts, TanStack Query, Java, Spring Boot, SSE, Apache Doris, MySQL, S3, Kafka, QueryDSL, JOOQ, Redis Pub/Sub, Azure AKS.
- <span class="print:hidden"><strong>Architecture Notes:</strong> <a href="/posts/telemetry-architecture-100k-evs">100k+ EV Telemetry Architecture</a> · <a href="/posts/optimizing-60fps-ev-dashboard">Sustaining 60 FPS Dashboards</a></span>

<h3 class="cv-entry-head"><span class="cv-entry-title">Lotte World Adventure App <span class="cv-entry-meta">— Lotte Group, Korea · <a href="https://adventure.lotteworld.com" target="_blank" rel="noopener">adventure.lotteworld.com</a> · Phase 1</span></span><span class="cv-entry-date">01/2025</span><span id="lotte" data-cv-anchor="lotte"></span></h3>

- **Role:** Technical Leader, 6 members (Jamsil/Seoul & Busan, Korea)
- **Key Impact:**
  - Mapped multi-year legacy flows across standalone web, React Native, embedded **WebView** (`postMessage` session/role handoff), device-fingerprint checks, and department rules to prevent regressions and pass Phase 1 QA **concurrently with VinFast**.
  - Enabled ticketless staff gate entry in **under 1 second** and synced ride wait times every 5 minutes to park maps.
- **Tech Stack:** React Native, React WebView/iframe, Java, Spring Boot, MS SQL, Redis, 3D Unity.
- <span class="print:hidden"><strong>Architecture Notes:</strong> <a href="/posts/theme-park-ticketing-flash-sale-architecture">Theme Park Ticketing and Mobile WebView Bridge</a></span>

<h2 class="cv-page2-head">Featured projects <span class="cv-entry-meta">(continued)</span></h2>

<h3 class="cv-entry-head"><span class="cv-entry-title">Media, Traffic &amp; Smart-City Intelligence Suite <span class="cv-entry-meta">— iCOMM Tech. JSC · <a href="https://icomm.vn" target="_blank" rel="noopener">icomm.vn</a></span></span><span class="cv-entry-date">05/2020 – 08/2024</span><span id="socialbeat" data-cv-anchor="socialbeat"></span></h3>

- **Role:** PM · Principal Architect → **Chief Product Officer (CPO)** (2022–2023 awards), leading up to **12 members**
- **Key Impact:**
  - Handled Agile delivery, hiring, 1-on-1s, and roadmaps with the CEO (**≥ 6 new products or major features/year**).
  - **Shared UI & BFF Query Builder:** Designed an internal component library and BFF query layer; hand-built dynamic-filter tables, infinite scroll, and table-to-card layouts in a library-restricted public-sector environment.
  - **Media & Press Monitoring (<a href="https://socialbeat.vn" target="_blank" rel="noopener">SocialBeat</a>):** Tracked press and media authors using **Apache Solr** for crawled news articles, saved page snapshots as enforcement evidence, and sent alerts via a crawler Command Center.
  - **Traffic Camera Monitoring:** Planned with the core team a **Kafka → ClickHouse / Redis** pipeline with **TimescaleDB / PostGIS** storage and **S3 / MinIO** presigned snapshots, powering virtual fences and alerts across **thousands of cameras**.
  - **Avatar (Windows & Android Automation):** Built multi-channel crawlers (extensions, APIs, Android) for **300–400 concurrent bots** with a **low-code action-to-workflow** builder and **ClickHouse** reporting.
  - **Command Center (Smart-City Ops):** Built cluster and camera-schema management screens with interactive maps and POI layers.
  - **Umami Analytics Migration:** Added a **ClickHouse** stream alongside PostgreSQL for Umami (Node.js) dashboards, cutting queries from **~3s to 500ms–1s**.
  - **Applied AI & Reliability:** Built app microsites and joined AI quality reviews for facial recognition & OCR; maintained **99.9% uptime** with DevOps.
- **Tech Stack:** .NET Core (C#), Node.js, Vue (~80%), React (~20%), PostgreSQL, TimescaleDB, PostGIS, ClickHouse, SQL Server, Elasticsearch, Apache Solr, Redis, Kafka, RabbitMQ, WebSocket, S3 / MinIO, ADB, Appium, Selenium → Playwright, Automa, Browser Extensions, Python (AI integration), Kubernetes CI/CD.
- **Enterprise Clients:** <CvClientList company-id="icomm" :exclude-ids="['socialbeat']" />, Tam Anh General Hospital, Bao Thanh Tra, and Public Sector / Government Agencies.

<h3 class="cv-entry-head"><span class="cv-entry-title">ShopBase / Beeketing <span class="cv-entry-meta">— Cross-Border E-Commerce · <a href="https://www.shopbase.com" target="_blank" rel="noopener">shopbase.com</a></span></span><span class="cv-entry-date">12/2018 – 04/2020</span><span id="shopbase" data-cv-anchor="shopbase"></span></h3>

- **Role:** Senior Fullstack Engineer, 10 members
- **Key Impact:**
  - Built fast storefronts (**LCP < 1.8s**) and cross-sell/upsell APIs (**< 60ms**), helping B2B merchants lift store conversion by **15–20%**.
  - Contributed to **Golang** checkout services, webhook workers, and **Elasticsearch / Apache Cassandra** services.
- **Tech Stack:** Golang, Elasticsearch, Apache Cassandra, Vue, React, RabbitMQ, Stripe, PayPal.

<h3 class="cv-entry-head"><span class="cv-entry-title">Project Waku <span class="cv-entry-meta">— TDT Asia JSC · <a href="https://tdt-asia.com" target="_blank" rel="noopener">tdt-asia.com</a></span></span><span class="cv-entry-date">05/2018 – 12/2018</span><span id="waku" data-cv-anchor="waku"></span></h3>

- **Role:** Fullstack Engineer
- **Key Impact:** Built and maintained backend/frontend features (user wallet, wallet history, and loan flows) for a confidential fintech trading platform deployed on AWS Cloud.
- **Tech Stack:** Java, Spring Boot, Spring Batch, Angular, RxJS, SQL Server, AWS.

<h3 class="cv-entry-head"><span class="cv-entry-title">Dr.HereOnline <span class="cv-entry-meta">— Lush Era · <a href="https://dochereonline.com" target="_blank" rel="noopener">dochereonline.com</a></span></span><span class="cv-entry-date">12/2016 – 04/2018</span><span id="drhereonline" data-cv-anchor="drhereonline"></span></h3>

- **Role:** Fullstack Web &amp; Mobile Developer
- **Key Impact:** Developed telemedicine web/mobile features including credit top-up/deduction billing and real-time consultation updates via WebSocket.
- **Tech Stack:** PHP, CakePHP, WebSocket, MySQL.

<h3 class="cv-entry-head"><span class="cv-entry-title">Corporate &amp; SEO Websites <span class="cv-entry-meta">— Bao Phat Web Solutions · <a href="https://baophat.com" target="_blank" rel="noopener">baophat.com</a></span></span><span class="cv-entry-date">09/2014 – 11/2016</span><span id="baophat" data-cv-anchor="baophat"></span></h3>

- **Role:** Fullstack Web Developer
- **Key Impact:** Built **50+** corporate websites and SEO portals (including <CvClientList company-id="baophat" />).
- **Tech Stack:** WordPress, PHP, MySQL.

## Open-source & product lab

<h3 class="cv-entry-head"><span class="cv-entry-title">Operon <span class="cv-entry-meta">— Local-First Browser Runtime · <a href="https://operon.tuquet.com/" target="_blank" rel="noopener">operon.tuquet.com</a></span></span><span class="cv-entry-date">2024 – Present</span><span id="operon" data-cv-anchor="operon"></span></h3>

- **Role:** Creator, Open-Source Maintainer (MIT)
- **Key Impact:**
  - Built a local-first browser runtime grounded in **5 years of experience building Avatar**, aiming for a small and reliable tool.
  - Paired the local daemon with a desktop/web console of **10 micro-apps**, isolated Chromium profiles, an MCP server, and reusable Agent Skills.
- **Tech Stack:** Rust, Axum, Tokio, SQLite, AES-256-GCM, CDP, Vue 3, Tauri v2, Shadcn UI, MCP.

<h3 class="cv-entry-head"><span class="cv-entry-title">Operon Agent Skills <span class="cv-entry-meta">— First-Party Skills Pack (MIT) · <a href="https://github.com/operon-system/skills" target="_blank" rel="noopener">github.com/operon-system/skills</a></span></span><span class="cv-entry-date">2026</span><span id="operon-skills" data-cv-anchor="operon-skills"></span></h3>

- **Role:** Creator, Maintainer
- **Key Impact:** Packaged **11 reusable skills** for AI agents covering SOLID, conventions, and stack playbooks (plus <a href="https://github.com/tuquet/skills-pack" target="_blank" rel="noopener">skills-pack</a>).
- **Tech Stack:** TypeScript, Agent Skills, MCP, Claude, Codex, Antigravity, OpenRouter, GitHub Actions.

<h3 class="cv-entry-head"><span class="cv-entry-title">Hugo BBQ <span class="cv-entry-meta">— POS &amp; QR Table Ordering · <a href="https://hugobbq.com" target="_blank" rel="noopener">hugobbq.com</a></span></span><span class="cv-entry-date">Live</span><span id="hugobbq" data-cv-anchor="hugobbq"></span></h3>

- **Role:** Creator, Solo Engineer · 9-branch Operations
- **Key Impact:** Built and maintain a live POS & QR table-ordering app for **9 restaurant branches** I manage.
- **Tech Stack:** Vue, Supabase (Realtime, Edge Functions).

<h3 class="cv-entry-head"><span class="cv-entry-title">Quiz <span class="cv-entry-meta">— Free Offline-First Learning App · <a href="https://quiz.tuquet.com/" target="_blank" rel="noopener">quiz.tuquet.com</a></span></span><span class="cv-entry-date">Live</span><span id="operon-quiz" data-cv-anchor="operon-quiz"></span></h3>

- **Role:** Creator, Open-Source Maintainer (MIT)
- **Key Impact:** Created a free, ad-free, no-login study app with **30 starter packs**, CSV/AI-prompt authoring, A4 printable tests (1–4 shuffled codes), and the community quiz-packs repo published via CI.
- **Tech Stack:** Vue 3, TypeScript, Dexie (IndexedDB), Pinia, PWA.

## Education and awards

<CvAwardsTable lang="en" />

</div>

<div class="lang-vi">

## Tóm tắt

- Hơn 10 năm xây dựng phần mềm qua các vai trò Technical Leader, PM, Principal Architect và **CPO** với đội ngũ tối đa **12 thành viên**.
- Trực tiếp dẫn dắt hệ thống quy mô doanh nghiệp cho **VinFast / Vingroup** và **Lotte World / Lotte Group (Hàn Quốc)**, cùng nền tảng dữ liệu lớn cho ngân hàng và cơ quan Nhà nước.
- Biến bài toán dữ liệu và vận hành phức tạp thành sản phẩm bền bỉ, kết hợp quản lý đội ngũ, OLAP/thời gian thực và AI/tự động hóa.

## Kỹ năng chuyên môn

| Lĩnh vực | Công nghệ chính |
| :--- | :--- |
| Lãnh đạo & Sản phẩm | Quản lý đội ngũ (Tuyển dụng, 1-on-1, Mentoring, Đánh giá hiệu suất), Quản trị KPI sản phẩm, Quản lý rủi ro đa dự án, Kiến trúc Microservices, Micro-frontends, Hướng sự kiện, Design Systems, Local-First |
| Production Core | Java (Spring Boot), Golang, Rust (Axum, Tokio), C# (.NET Core), Node.js, PHP (CakePHP, WordPress), TypeScript, Vue, React, React Native, Tauri v2, Shadcn, Tailwind CSS, TanStack Query, ECharts |
| Dữ liệu & Hạ tầng | Apache Doris (DorisDB), ClickHouse, Elasticsearch, Apache Solr, Apache Cassandra, PostgreSQL, MS SQL (SQL Server), MySQL, Redis, Kafka, RabbitMQ, Supabase (Realtime, Edge Functions), Docker, AWS, Azure AKS, Kubernetes |
| AI, Automation & QA | Công cụ AI (Claude, Codex, Antigravity, OpenRouter), Model Context Protocol (MCP), Agent Skills & Harness, Chrome DevTools Protocol (CDP), Playwright, Selenium, Appium, ADB, Automa, Browser Extensions, Python (tích hợp model AI), Đánh giá chất lượng AI (OCR, Vision), JUnit |
| Kiến thức mở rộng | Next.js, GraphQL, gRPC *(dự án cá nhân)* |
| Ngôn ngữ | Tiếng Việt (Bản ngữ), Tiếng Anh (Giao tiếp & trao đổi công việc hàng ngày) |

## Kinh nghiệm làm việc

<CvExperienceTable lang="vi" />

## Dự án tiêu biểu

<h3 class="cv-entry-head"><span class="cv-entry-title">VinFast Digital Twin Portal <span class="cv-entry-meta">— Vingroup · <a href="https://vinfastauto.com" target="_blank" rel="noopener">vinfastauto.com</a></span></span><span class="cv-entry-date">09/2024 – Hiện tại</span><span data-cv-anchor="vinfast"></span></h3>

- **Vai trò:** Technical Leader, đội ngũ 6 người (FE/BE/QA/BA, ~70% trực tiếp code, Hybrid Remote & Onsite)
- **Đóng góp chính:**
  - Dẫn dắt phân hệ DTC & FOTA tại **gần 30 quốc gia**, đảm bảo ổn định theo môi trường và quy định từng thị trường.
  - Chuyển sang **Apache Doris (DorisDB)** trước khi release để tách tải **DTC × VIN × model × platform** khỏi DB nghiệp vụ; dựng luồng **Kafka consumer → batch** giảm truy vấn nhóm DTC từ **~30s xuống ~150ms** (~20M bản ghi/ngày).
  - Thiết kế **1 API contract thống nhất** cho toàn bộ widget dynamic (`timeRange`, bộ lọc, distinct `VIN`/`DTC`/`location`), bản đồ **choropleth thế giới** nhẹ (GeoJSON/TopoJSON qua Mapshaper), **TanStack Query** cache nền và **virtual scroll** giữ **60fps**.
  - Xây dựng **FOTA Campaign** (lọc `platform`/`model` ra danh sách VIN để đặt lịch update) với tiến trình cập nhật trực tiếp qua **Redis Pub/Sub → SSE**.
  - Làm luồng xuất file DTC bất đồng bộ (worker zip → **S3 presigned URL** mở config TTL → **notification**) và chuyển toàn bộ frontend Twin từ **JS sang TypeScript (SOLID)**.
  - Tham gia xây dựng agentic harness nội bộ *(bảo mật)*, cùng nhóm thống nhất hợp đồng API, kiểm tra CI tự động và quy trình phát triển có AI hỗ trợ.
- **Công nghệ:** React, TypeScript, Design System, ECharts, TanStack Query, Java, Spring Boot, SSE, Apache Doris, MySQL, S3, Kafka, QueryDSL, JOOQ, Redis Pub/Sub, Azure AKS.
- <span class="print:hidden"><strong>Bài viết kiến trúc:</strong> <a href="/posts/telemetry-architecture-100k-evs">Kiến trúc Telemetry 100k+ xe điện</a> · <a href="/posts/optimizing-60fps-ev-dashboard">Tối ưu Dashboard 60 FPS</a></span>

<h3 class="cv-entry-head"><span class="cv-entry-title">Lotte World Adventure App <span class="cv-entry-meta">— Lotte Group, Korea · <a href="https://adventure.lotteworld.com" target="_blank" rel="noopener">adventure.lotteworld.com</a> · GĐ 1</span></span><span class="cv-entry-date">01/2025</span><span data-cv-anchor="lotte"></span></h3>

- **Vai trò:** Technical Leader, 6 thành viên (Hàn Quốc — Jamsil/Seoul & Busan)
- **Đóng góp chính:**
  - Bóc tách toàn bộ luồng legacy nhiều năm giữa web độc lập, React Native, **WebView** nhúng (lắng nghe `postMessage` session/role), device-fingerprint và rule phòng ban để chặn rủi ro và pass QA test GĐ 1 **song song với VinFast**.
  - Hỗ trợ nhân viên qua cổng không cần vé trong **dưới 1 giây**, đồng bộ thời gian chờ trò chơi mỗi 5 phút lên bản đồ công viên.
- **Công nghệ:** React Native, React WebView/iframe, Java, Spring Boot, MS SQL, Redis, 3D Unity.
- <span class="print:hidden"><strong>Bài viết kiến trúc:</strong> <a href="/posts/theme-park-ticketing-flash-sale-architecture">Kiến trúc Flash-Sale Vé Công Viên và WebView</a></span>

<h2 class="cv-page2-head">Dự án tiêu biểu <span class="cv-entry-meta">(tiếp)</span></h2>

<h3 class="cv-entry-head"><span class="cv-entry-title">Hệ sinh thái Giám sát Báo chí, Camera &amp; Thành phố Thông minh <span class="cv-entry-meta">— iCOMM Tech. JSC · <a href="https://icomm.vn" target="_blank" rel="noopener">icomm.vn</a></span></span><span class="cv-entry-date">05/2020 – 08/2024</span><span data-cv-anchor="socialbeat"></span></h3>

- **Vai trò:** PM · Principal Architect → **Giám đốc Sản phẩm (CPO)** (giải thưởng 2022–2023), quản lý tối đa **12 thành viên**
- **Đóng góp chính:**
  - Điều phối theo **Agile**, phụ trách tuyển dụng, 1-on-1 và lộ trình cùng CEO bám sát KPI bộ phận (**≥ 6 sản phẩm/tính năng lớn mỗi năm**).
  - **Component Library & BFF Query Builder:** Tự thiết kế microsite, thư viện component nội bộ và lớp truy vấn kiểu BFF; tự viết tay bảng dynamic filter, infinite scroll và table-to-card trong môi trường Nhà nước hạn chế thư viện ngoài.
  - **Giám sát Báo chí & Truyền thông (<a href="https://socialbeat.vn" target="_blank" rel="noopener">SocialBeat</a>):** Dùng **Apache Solr** tìm kiếm bài viết đã crawl, tự động lưu snapshot làm dẫn chứng và cảnh báo qua Command Center.
  - **Giám sát Camera Giao thông:** Phối hợp core team dựng luồng **Kafka → ClickHouse / Redis**, lưu trữ **TimescaleDB / PostGIS** và ảnh **S3 / MinIO** (presigned URL), phục vụ hàng rào ảo và cảnh báo trên **hàng nghìn camera**.
  - **Avatar (Tự động hóa Windows & Android):** Xây dựng crawler đa kênh (extension, API, Android) cho **300–400 bot song song**, nền tảng **low-code ghép action thành workflow** và báo cáo **ClickHouse**.
  - **Command Center (Thành phố Thông minh):** Xây dựng màn quản lý cluster, camera schema, bản đồ tương tác và các lớp POI.
  - **Chuyển đổi Umami (Phân tích hành vi):** Bổ sung luồng **ClickHouse** bên cạnh PostgreSQL cho dashboard Umami (Node.js), giảm thời gian truy vấn từ **~3s xuống 500ms–1s**.
  - **Ứng dụng AI & Hạ tầng:** Xây dựng microsite ứng dụng, đánh giá chất lượng AI (nhận diện khuôn mặt, OCR); cùng DevOps giữ **uptime 99.9%**.
- **Công nghệ:** .NET Core (C#), Node.js, Vue (~80%), React (~20%), PostgreSQL, TimescaleDB, PostGIS, ClickHouse, SQL Server, Elasticsearch, Apache Solr, Redis, Kafka, RabbitMQ, WebSocket, S3 / MinIO, ADB, Appium, Selenium → Playwright, Automa, Browser Extensions, Python (tích hợp AI), Kubernetes CI/CD.
- **Khách hàng tiêu biểu:** <CvClientList company-id="icomm" :exclude-ids="['socialbeat']" />, Bệnh viện Đa khoa Tâm Anh, Báo Thanh Tra và Khối cơ quan Nhà nước / Chính phủ.

<h3 class="cv-entry-head"><span class="cv-entry-title">ShopBase / Beeketing <span class="cv-entry-meta">— Thương mại điện tử xuyên biên giới · <a href="https://www.shopbase.com" target="_blank" rel="noopener">shopbase.com</a></span></span><span class="cv-entry-date">12/2018 – 04/2020</span><span data-cv-anchor="shopbase"></span></h3>

- **Vai trò:** Senior Fullstack Engineer, 10 thành viên
- **Đóng góp chính:**
  - Xây dựng storefront tải nhanh (**LCP < 1.8s**) cùng API cross-sell/upsell (**< 60ms**), giúp tỷ lệ chuyển đổi nhà bán B2B tăng **15–20%**.
  - Tham gia phát triển các luồng **Golang** checkout & webhook cùng dịch vụ **Elasticsearch / Apache Cassandra**.
- **Công nghệ:** Golang, Elasticsearch, Apache Cassandra, Vue, React, RabbitMQ, Stripe, PayPal.

<h3 class="cv-entry-head"><span class="cv-entry-title">Project Waku <span class="cv-entry-meta">— TDT Asia JSC · <a href="https://tdt-asia.com" target="_blank" rel="noopener">tdt-asia.com</a></span></span><span class="cv-entry-date">05/2018 – 12/2018</span><span data-cv-anchor="waku"></span></h3>

- **Vai trò:** Fullstack Engineer
- **Đóng góp chính:** Phát triển tính năng backend/frontend (user wallet, lịch sử ví, luồng khoản vay) cho nền tảng giao dịch fintech bảo mật triển khai trên AWS Cloud.
- **Công nghệ:** Java, Spring Boot, Spring Batch, Angular, RxJS, SQL Server, AWS.

<h3 class="cv-entry-head"><span class="cv-entry-title">Dr.HereOnline <span class="cv-entry-meta">— Lush Era · <a href="https://dochereonline.com" target="_blank" rel="noopener">dochereonline.com</a></span></span><span class="cv-entry-date">12/2016 – 04/2018</span><span data-cv-anchor="drhereonline"></span></h3>

- **Vai trò:** Lập trình viên Web &amp; Mobile
- **Đóng góp chính:** Phát triển chức năng nền tảng y tế từ xa (web/mobile), luồng nạp xu/trừ tiền và cập nhật thời gian thực qua WebSocket.
- **Công nghệ:** PHP, CakePHP, WebSocket, MySQL.

<h3 class="cv-entry-head"><span class="cv-entry-title">Website Doanh nghiệp &amp; SEO <span class="cv-entry-meta">— Bao Phat Web Solutions · <a href="https://baophat.com" target="_blank" rel="noopener">baophat.com</a></span></span><span class="cv-entry-date">09/2014 – 11/2016</span><span data-cv-anchor="baophat"></span></h3>

- **Vai trò:** Fullstack Web Developer
- **Đóng góp chính:** Triển khai hơn **50** website doanh nghiệp và cổng thông tin SEO (tiêu biểu <CvClientList company-id="baophat" />).
- **Công nghệ:** WordPress, PHP, MySQL.

## Mã nguồn mở & dự án thực tế

<h3 class="cv-entry-head"><span class="cv-entry-title">Operon <span class="cv-entry-meta">— Runtime Trình duyệt Local-First · <a href="https://operon.tuquet.com/" target="_blank" rel="noopener">operon.tuquet.com</a></span></span><span class="cv-entry-date">2024 – Hiện tại</span><span data-cv-anchor="operon"></span></h3>

- **Vai trò:** Tác giả, mã nguồn mở (MIT)
- **Đóng góp chính:**
  - Xây dựng lõi runtime trình duyệt local-first từ **5 năm kinh nghiệm làm Avatar**, hướng tới công cụ gọn nhẹ và ổn định.
  - Kết hợp daemon cục bộ với giao diện desktop/web gồm **10 micro-app**, cô lập hồ sơ Chromium, MCP server và Agent Skills.
- **Công nghệ:** Rust, Axum, Tokio, SQLite, AES-256-GCM, CDP, Vue 3, Tauri v2, Shadcn UI, MCP.

<h3 class="cv-entry-head"><span class="cv-entry-title">Operon Agent Skills <span class="cv-entry-meta">— Bộ Skills Chính Chủ (MIT) · <a href="https://github.com/operon-system/skills" target="_blank" rel="noopener">github.com/operon-system/skills</a></span></span><span class="cv-entry-date">2026</span><span data-cv-anchor="operon-skills"></span></h3>

- **Vai trò:** Tác giả, bảo trì
- **Đóng góp chính:** Đóng gói **11 skill** chuẩn hóa SOLID, convention và techstack cho AI agent (cùng <a href="https://github.com/tuquet/skills-pack" target="_blank" rel="noopener">skills-pack</a>).
- **Công nghệ:** TypeScript, Agent Skills, MCP, Claude, Codex, Antigravity, OpenRouter, GitHub Actions.

<h3 class="cv-entry-head"><span class="cv-entry-title">Hugo BBQ <span class="cv-entry-meta">— POS &amp; Gọi món QR tại bàn · <a href="https://hugobbq.com" target="_blank" rel="noopener">hugobbq.com</a></span></span><span class="cv-entry-date">Live</span><span data-cv-anchor="hugobbq"></span></h3>

- **Vai trò:** Tác giả, tự phát triển · Vận hành 9 cửa hàng
- **Đóng góp chính:** Tự xây dựng và duy trì ứng dụng POS & gọi món QR tại bàn cho **9 cửa hàng** tôi quản lý.
- **Công nghệ:** Vue, Supabase (Realtime, Edge Functions).

<h3 class="cv-entry-head"><span class="cv-entry-title">Quiz <span class="cv-entry-meta">— Ứng dụng học tập offline miễn phí · <a href="https://quiz.tuquet.com/" target="_blank" rel="noopener">quiz.tuquet.com</a></span></span><span class="cv-entry-date">Live</span><span data-cv-anchor="operon-quiz"></span></h3>

- **Vai trò:** Tác giả, mã nguồn mở (MIT)
- **Đóng góp chính:** Tạo ứng dụng ôn tập miễn phí, không quảng cáo, không cần đăng nhập với **30 bộ đề khởi điểm**, soạn đề CSV/AI Prompt, in phiếu A4 (1–4 mã đề đảo) và kho đề quiz-packs tự xuất bản qua CI.
- **Công nghệ:** Vue 3, TypeScript, Dexie (IndexedDB), Pinia, PWA.

## Học vấn và giải thưởng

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

.cv-page .prose .cv-page2-head {
  display: none;
}

.cv-page .prose h3.cv-entry-head {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.25rem 0.75rem;
}

.cv-page .prose h3.cv-entry-head > [data-cv-anchor] {
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 0;
  pointer-events: none;
}

.cv-page .prose h3.cv-entry-head .cv-entry-meta {
  font-weight: 400;
  font-size: 0.9em;
  opacity: 0.72;
}

.cv-page .prose h3.cv-entry-head .cv-entry-meta a {
  font-weight: 400;
}

.cv-page .prose h3.cv-entry-head .cv-entry-date {
  font-weight: 400;
  font-size: 0.85em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  opacity: 0.7;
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
    margin: 11mm 13mm 13mm 13mm;
  }

  html,
  body,
  html.dark,
  html.dark body {
    font-family: Roboto, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Arial, sans-serif !important;
    background: #fff !important;
    color: #27272a !important;
    overflow: visible !important;
    height: auto !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  header.header,
  .footer,
  .copyright,
  #nprogress,
  .plum,
  [class*='ArtPlum'],
  .back-to-top {
    display: none !important;
  }

  main:has(.cv-page) {
    padding: 0 !important;
    margin: 0 !important;
    overflow: visible !important;
  }

  main:has(.cv-page) > .prose.mb-8 {
    display: none !important;
  }

  .cv-page,
  .cv-page *,
  .cv-page .prose {
    font-family: Roboto, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Arial, sans-serif !important;
  }

  .cv-page .prose {
    --fg-light: #52525b;
    --fg: #27272a;
    --fg-deep: #09090b;
    --fg-deeper: #09090b;
    max-width: 100% !important;
    font-size: 9.35px !important;
    line-height: 1.37 !important;
    color: #27272a !important;
  }

  /* Open editorial masthead — NO grey box */
  .cv-page .cv-header {
    background: transparent !important;
    border: none !important;
    border-bottom: 1px solid #d4d4d8 !important;
    border-radius: 0 !important;
    padding: 0 0 10px !important;
    margin-bottom: 14px !important;
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .cv-page .cv-header-top {
    display: flex !important;
    flex-direction: row !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 12px !important;
    margin-bottom: 0 !important;
  }

  .cv-page .cv-header-top .cv-name {
    font-size: 25px !important;
    font-weight: 700 !important;
    line-height: 1.1 !important;
    letter-spacing: -0.03em !important;
    color: #09090b !important;
  }

  .cv-page .cv-role-badges {
    display: flex !important;
    flex-wrap: nowrap !important;
    gap: 4.5px !important;
  }

  .cv-page .cv-role-badge {
    font-size: 7.9px !important;
    font-weight: 500 !important;
    color: #3f3f46 !important;
    background: transparent !important;
    border: 1px solid #d4d4d8 !important;
    border-radius: 4px !important;
    padding: 2px 6.5px !important;
    white-space: nowrap;
  }

  /* Uniform contact row — no pale gap in middle */
  .cv-page .cv-contact-grid {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 2px 14px !important;
    margin-top: 7px !important;
    padding-top: 0 !important;
    border-top: none !important;
    font-size: 8.8px !important;
    line-height: 1.38 !important;
    color: #18181b !important;
  }

  .cv-page .cv-contact-grid strong {
    color: #71717a !important;
    font-weight: 500 !important;
  }

  .cv-page .cv-contact-grid a,
  .cv-page .cv-contact-grid .cv-contact-val {
    color: #18181b !important;
    font-weight: 500 !important;
  }

  .cv-page .prose strong,
  .cv-page .prose h1,
  .cv-page .text-zinc-900,
  .cv-page .text-zinc-800,
  .cv-page [class*='dark:text-zinc-50'],
  .cv-page [class*='dark:text-zinc-200'] {
    color: #09090b !important;
  }

  .cv-page .prose strong {
    font-weight: 600 !important;
  }

  .cv-page .prose a {
    color: #18181b !important;
    border-bottom: none !important;
    text-decoration: none !important;
  }

  .cv-page .prose em,
  .cv-page .text-zinc-600,
  .cv-page .text-zinc-500,
  .cv-page [class*='dark:text-zinc-400'] {
    color: #52525b !important;
  }

  .cv-page .prose em {
    font-family: inherit !important;
    font-size: 1em !important;
  }

  /* Clear hierarchy: h2 unmistakably leads h3 */
  .cv-page .prose h2 {
    font-size: 11.4px !important;
    font-weight: 700 !important;
    letter-spacing: -0.015em !important;
    text-transform: none !important;
    color: #09090b !important;
    margin-top: 11.5px !important;
    margin-bottom: 4.5px !important;
    padding-bottom: 0 !important;
    border-bottom: none !important;
    break-after: avoid;
    page-break-after: avoid;
  }

  .cv-page .cv-header + .lang-en > h2:first-child,
  .cv-page .cv-header + .lang-vi > h2:first-child {
    margin-top: 0 !important;
  }

  .cv-page .prose .cv-page2-head {
    display: block !important;
    break-before: page;
    page-break-before: always;
    margin-top: 0 !important;
    margin-bottom: 7px !important;
  }

  .cv-page .prose .cv-page2-head .cv-entry-meta {
    font-weight: 400 !important;
    font-size: 9.2px !important;
    color: #71717a !important;
  }

  /* Two-end editorial entry row: title + meta left, tabular date right */
  .cv-page .prose h3.cv-entry-head {
    display: flex !important;
    flex-wrap: nowrap !important;
    align-items: baseline !important;
    justify-content: space-between !important;
    gap: 10px !important;
    margin-top: 8px !important;
    margin-bottom: 2px !important;
    opacity: 1 !important;
    break-after: avoid;
    page-break-after: avoid;
  }

  .cv-page .prose h2 + h3.cv-entry-head {
    margin-top: 3px !important;
  }

  .cv-page .prose h3.cv-entry-head .cv-entry-title {
    font-size: 9.95px !important;
    font-weight: 600 !important;
    letter-spacing: -0.01em !important;
    color: #09090b !important;
    line-height: 1.3 !important;
  }

  .cv-page .prose h3.cv-entry-head .cv-entry-meta,
  .cv-page .prose h3.cv-entry-head .cv-entry-meta a {
    font-size: 8.9px !important;
    font-weight: 400 !important;
    color: #52525b !important;
    opacity: 1 !important;
  }

  .cv-page .prose h3.cv-entry-head .cv-entry-date {
    font-size: 8.5px !important;
    font-weight: 500 !important;
    color: #71717a !important;
    font-variant-numeric: tabular-nums !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
    opacity: 1 !important;
  }

  .cv-page .prose p {
    margin-top: 2px !important;
    margin-bottom: 4px !important;
    orphans: 3;
    widows: 3;
  }

  .cv-page .prose ul {
    list-style-type: disc !important;
    padding-left: 13px !important;
    margin-top: 1.5px !important;
    margin-bottom: 3.5px !important;
    orphans: 3;
    widows: 3;
  }

  .cv-page .prose ul ul {
    list-style-type: circle !important;
    margin-top: 1.5px !important;
    margin-bottom: 1.5px !important;
  }

  .cv-page .prose ul > li {
    padding-left: 1.5px !important;
    margin-top: 0.9px !important;
    margin-bottom: 0.9px !important;
    color: #27272a !important;
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .cv-page .prose ul > li::marker {
    color: #a1a1aa !important;
  }

  .cv-page .prose ul > li::before {
    display: none !important;
  }

  .cv-page .prose li:has(> .print\:hidden) {
    display: none !important;
  }

  /* Clean horizontal editorial ledger — NO outer SaaS box */
  .cv-page .prose table {
    display: table !important;
    width: 100% !important;
    margin-top: 0 !important;
    margin-bottom: 2px !important;
    font-size: 8.85px !important;
    line-height: 1.39 !important;
    border-collapse: collapse !important;
    border: none !important;
  }

  .cv-page .prose table th,
  .cv-page .prose table td {
    min-width: auto !important;
    padding: 3.3px 10px 3.3px 0 !important;
    vertical-align: top !important;
    border: none !important;
    text-align: left !important;
  }

  .cv-page .prose table th:last-child,
  .cv-page .prose table td:last-child {
    padding-right: 0 !important;
  }

  .cv-page .prose thead th {
    background: transparent !important;
    color: #52525b !important;
    font-size: 8px !important;
    font-weight: 600 !important;
    letter-spacing: 0.02em !important;
    border-bottom: 1px solid #d4d4d8 !important;
    padding-top: 2px !important;
    padding-bottom: 4px !important;
  }

  .cv-page .prose tbody tr {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .cv-page .prose tbody tr td {
    border-bottom: 1px solid #e4e4e7 !important;
    color: #27272a !important;
  }

  .cv-page .prose tbody tr:last-child td {
    border-bottom: 1px solid #e4e4e7 !important;
  }

  .cv-page .prose tbody tr td:first-child {
    color: #52525b !important;
    font-weight: 500 !important;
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
