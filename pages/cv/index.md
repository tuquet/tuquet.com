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

- Software leader with 10+ years of experience building and shipping enterprise platforms, having served as **Technical Leader, PM, Principal Architect, and Chief Product Officer (CPO)** leading teams of up to **12 engineers**.
- Combines **people and delivery leadership** (hiring, 1-on-1s, mentoring, performance reviews, parallel multi-project execution) with deep **OLAP and real-time systems** expertise (DorisDB, ClickHouse, Apache Solr, Kafka) and **applied AI / browser automation** (MCP, CDP, Agent Skills).
- Targeting **Engineering Manager, Technical Leader, or Chief Product Officer (CPO)** roles delivering measurable product and engineering outcomes.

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
  - Designed fullstack React (Design System, ECharts, TanStack Query) and Java Spring Boot services with live WebSocket telemetry on Azure AKS, supporting operations across **nearly 30 international markets** with distinct regional policies and environment configs.
  - Cut grouped vehicle diagnostic (**DTC**) query latency from **~30s down to ~150ms** (at **~20M records/day** including duplicates during testing) by introducing **Apache Doris (DorisDB)** OLAP alongside MySQL bottlenecks with QueryDSL, JOOQ, materialized views, and Redis Pub/Sub; kept large live data tables at **60fps**.
  - Built **FOTA campaign** modules mapping ECUs to vehicle lines and release rules, supporting automated and semi-automated rollouts with enterprise analytics dashboards.
  - Standardized API contracts, automated CI checks, and AI-assisted coding workflows while coordinating delivery in parallel with Lotte World without schedule overlap.
- <span class="print:hidden"><strong>Architecture Notes:</strong> <a href="/posts/telemetry-architecture-100k-evs">100k+ EV Telemetry Architecture</a> · <a href="/posts/optimizing-60fps-ev-dashboard">Sustaining 60 FPS Dashboards</a></span>

### 2. [01/2025] Lotte World Adventure App ([adventure.lotteworld.com](https://adventure.lotteworld.com)) – Phase 1 Delivery <span id="lotte" data-cv-anchor="lotte"></span>

- **Role:** Technical Leader, 6 members (parallel with VinFast; Jamsil/Seoul & Busan, Korea)
- **Key Impact:**
  - Balanced meeting cadences, scope, and delivery plans across **two concurrent projects** to prevent schedule conflicts and operational risk.
  - Built seamless **React Native to React WebView/iframe** bridges and Java Spring Boot integrations, including **device-fingerprint filtering** rules tailored to client requirements.
  - Built a device-ID check with MS SQL and Redis enabling ticketless staff gate entry in **under 1 second**, and synced ride wait times every 5 minutes to **3D Unity** park maps.
- <span class="print:hidden"><strong>Architecture Notes:</strong> <a href="/posts/theme-park-ticketing-flash-sale-architecture">Theme Park Ticketing and Mobile WebView Bridge</a></span>

### 3. [05/2020 – 08/2024] Media, Traffic & Smart-City Intelligence Suite – iCOMM Tech. JSC <span id="socialbeat" data-cv-anchor="socialbeat"></span>

- **Role:** PM · Principal Architect → **Chief Product Officer (CPO)** (appointed alongside 2022–2023 awards), leading up to **12 members**
- **Leadership & Product Delivery:**
  - Owned full engineering management (**hiring, interviewing, 1-on-1s, mentoring, performance reviews**), planned roadmaps directly **with the CEO**, and delivered against an annual department KPI of **at least 6 new software products or major features per year**.
  - **Media & Press Compliance Monitoring ([SocialBeat](https://socialbeat.vn)):** Owned end-to-end from concept to release—tracking press/media authors for policy violations, capturing **verifiable page snapshots** for administrative enforcement, and delivering evidence-backed alerts via a centralized crawler Command Center and Apache Solr.
  - **Traffic Camera Monitoring:** Owned end-to-end processing streams across **thousands of cameras** powered by a **Kafka** engine, integrating **virtual fences** and AI outputs (vehicle detection, congestion, license plates, violation alerts).
  - **Avatar (Cross-Platform Automation & Orchestration – Windows & Android):** Owned end-to-end from concept to release, orchestrating automated bot and data-collection workflows spanning **Android mobile apps** and **Chromium browsers on Windows** via **ADB, Appium, and WebSocket**.
  - **Smart City Operations (IOC):** Extended the traffic camera core into a unified operations interface combining interactive maps with **POI** layers.
  - **Umami Behavioral Analytics Migration:** Migrated **Umami** from **PostgreSQL to ClickHouse**, cutting dashboard query latency from **~3s down to 500ms–1s**.
  - **Applied AI & Reliability:** Delivered application microsites and led cross-team AI quality evaluation for **facial recognition and OCR** products (**Python** for AI model integration). Partnered with DevOps to maintain **99.9% uptime** on Kubernetes CI/CD.
- **Core Stack:** .NET Core (C#), Vue (~80%) / React (~20%), Apache Solr, ClickHouse, Kafka, RabbitMQ, PostgreSQL, WebSocket, ADB, Appium, Selenium → Playwright, Automa, Browser Extensions, Python (AI integration).
- **Enterprise Clients:** <CvClientList company-id="icomm" :exclude-ids="['socialbeat']" />, Tam Anh General Hospital, Thanh Tra Newspaper, and Public Sector / Government Agencies.

### 4. [12/2018 – 04/2020] ShopBase ([shopbase.com](https://www.shopbase.com)) – Cross-Border E-Commerce <span id="shopbase" data-cv-anchor="shopbase"></span>

- **Role:** Senior Fullstack Engineer, 10 members
- **Key Impact:**
  - Built Vue and React storefronts (**LCP < 1.8s**) and Spring Boot cross-sell/upsell APIs (**< 60ms**), helping B2B merchants lift store conversion by **15–20%**.
  - Contributed to distributed inventory locks, RabbitMQ webhook workers, and Stripe/PayPal checkout flows for flash sales.

### 5. [2014 – 2018] Foundation Experience <span id="foundation"></span>

- <span data-cv-anchor="waku"></span><span data-cv-anchor="drhereonline"></span><span data-cv-anchor="baophat"></span>Delivered web, mobile, and client requirement engagements across **TDT Asia JSC** (Project Waku, 2018), **Lush Era** (Dr.HereOnline, 2016–2018), and **Bao Phat Web Solutions** (50+ corporate/SEO sites, 2014–2016, including <CvClientList company-id="baophat" />).

## OPEN-SOURCE & PRODUCT LAB

### 1. [2024 – Present] Operon ([github.com/operon-system/operon](https://github.com/operon-system/operon) · [operon.tuquet.com](https://operon.tuquet.com/)) – Local-First Browser Runtime & Console <span id="operon" data-cv-anchor="operon"></span>

- **Role:** Creator, Principal Architect, Open-Source R&D
- **Key Impact:**
  - **Local-First Rust Core:** Rebuilt the runtime entirely in **Rust** (`crates/cli`, `crates/browser` — Axum, Tokio, `rusqlite`/SQLite, AES-256-GCM, Clap, `tokio-tungstenite` CDP, `utoipa` OpenAPI, `portable-pty`), fully replacing an earlier Node.js/NestJS prototype.
  - **Micro-Frontend Console & Desktop:** Paired the daemon with a **Vue 3 + Tauri v2 + Shadcn UI + Turbo** monorepo (`workbench`, `browsers`, `workflows`, `actions`, `secrets`, `tasks`, `workspaces`, `chat`, `access-tokens`, `system`).
  - **Browser Isolation & AI Tooling:** Implemented isolated Chromium profiles, a **Model Context Protocol (MCP)** server, and reusable **Agent Skills**.
- **Ecosystem:** <CvEcosystemList />
- **Stack:** Rust, Axum, Tokio, SQLite, AES-256-GCM, CDP, TypeScript, Vue 3, Tauri v2, Shadcn UI, Turbo, MCP, Docker.

### 2. Hugo BBQ ([hugobbq.com](https://hugobbq.com)) – Multi-Branch POS & QR Table Ordering <span id="hugobbq" data-cv-anchor="hugobbq"></span>

- **Role:** Creator, Solo Engineer (100% self-built) · 9-branch Operations
- **Key Impact:**
  - Built and operate a production **POS and QR table-ordering** web application serving **9 restaurant branches** under my management.
  - Powered by **Vue** and **Supabase** (**Realtime** order synchronization and **Edge Functions**), with live table-side QR ordering at [hugobbq.com](https://hugobbq.com).
- **Stack:** Vue, Supabase, Supabase Realtime, Edge Functions.

## EDUCATION AND AWARDS

<CvAwardsTable lang="en" />

</div>

<div class="lang-vi">

## TÓM TẮT

- Hơn 10 năm kinh nghiệm xây dựng và dẫn dắt các nền tảng phần mềm doanh nghiệp, từng đảm nhiệm vai trò **Technical Leader, PM, Principal Architect và Giám đốc Sản phẩm (CPO)**, quản lý trực tiếp đội ngũ tối đa **12 thành viên**.
- Thế mạnh kết hợp **quản lý đội ngũ & delivery** (tuyển dụng, 1-on-1, mentoring, đánh giá hiệu suất, điều phối đa dự án song song) với **chiều sâu hệ thống dữ liệu lớn / OLAP** (DorisDB, ClickHouse, Apache Solr, Kafka) và **ứng dụng AI / tự động hóa** (MCP, CDP, Agent Skills).
- Định hướng vai trò lãnh đạo kỹ thuật hoặc sản phẩm (**Engineering Manager, Technical Leader, Giám đốc Sản phẩm / CPO**) tại các doanh nghiệp Việt Nam.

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
  - Thiết kế kiến trúc fullstack React (Design System, ECharts, TanStack Query) và Java Spring Boot cùng luồng WebSocket telemetry trên Azure AKS, hỗ trợ vận hành cho **gần 30 thị trường quốc tế** với chính sách và cấu hình môi trường riêng biệt.
  - Giảm độ trễ truy vấn tổng hợp mã lỗi xe (**DTC**) từ **~30 giây xuống ~150ms** (trong bối cảnh **~20 triệu bản ghi/ngày** bao gồm trùng lặp ở giai đoạn thử nghiệm) bằng **Apache Doris (DorisDB)** song song/thay thế điểm nghẽn MySQL, kết hợp QueryDSL, JOOQ, materialized view và Redis Pub/Sub; giữ bảng dữ liệu lớn ổn định ở **60fps**.
  - Phát triển hệ thống chiến dịch **FOTA** (cập nhật phần mềm xe từ xa): ghép nối từng **ECU** với từng chiến dịch/dòng xe theo nghiệp vụ, hỗ trợ phát hành tự động & bán tự động cùng biểu đồ phân tích doanh nghiệp.
  - Chuẩn hóa hợp đồng API, kiểm tra CI tự động, quy trình code có AI hỗ trợ và điều phối tiến độ để chạy **song song với dự án Lotte World** không bị chồng chéo.
- <span class="print:hidden"><strong>Bài viết kiến trúc:</strong> <a href="/posts/telemetry-architecture-100k-evs">Kiến trúc Telemetry 100k+ xe điện</a> · <a href="/posts/optimizing-60fps-ev-dashboard">Tối ưu Dashboard 60 FPS</a></span>

### 2. [01/2025] Lotte World Adventure App ([adventure.lotteworld.com](https://adventure.lotteworld.com)) – Hoàn tất GĐ 1 <span data-cv-anchor="lotte"></span>

- **Vai trò:** Technical Leader, 6 thành viên (chạy song song với VinFast; đối tác Hàn Quốc — Jamsil/Seoul & Busan)
- **Đóng góp chính:**
  - Linh hoạt quản lý họp, phạm vi và phương án giao hàng để triển khai **song song 2 dự án** mà không xung đột tiến độ hay rủi ro vận hành.
  - Xây dựng cầu nối mượt mà giữa **React Native** và **React WebView / iframe**, tích hợp backend **Java Spring Boot** và logic sàng lọc **device-fingerprint** theo quy tắc nghiệp vụ của khách hàng.
  - Triển khai kiểm tra device-ID với MS SQL & Redis giúp nhân viên qua cổng không cần vé trong **dưới 1 giây** và đồng bộ thời gian chờ trò chơi mỗi 5 phút lên bản đồ **3D Unity**.
- <span class="print:hidden"><strong>Bài viết kiến trúc:</strong> <a href="/posts/theme-park-ticketing-flash-sale-architecture">Kiến trúc Flash-Sale Vé Công Viên và WebView</a></span>

### 3. [05/2020 – 08/2024] Hệ sinh thái Giám sát Báo chí, Camera & Thành phố Thông minh – iCOMM Tech. JSC <span data-cv-anchor="socialbeat"></span>

- **Vai trò:** PM · Principal Architect → **Giám đốc Sản phẩm (CPO)** (bổ nhiệm gắn với các giải thưởng 2022–2023), quản lý trực tiếp tối đa **12 thành viên**
- **Lãnh đạo & Sản phẩm:**
  - Phụ trách đầy đủ nghiệp vụ quản lý đội ngũ (**tuyển dụng, phỏng vấn, 1-on-1, mentoring, đánh giá hiệu suất**), lập kế hoạch tiến độ trực tiếp **cùng CEO** và chịu trách nhiệm **KPI doanh số bộ phận (≥ 6 sản phẩm/tính năng lớn mỗi năm)**.
  - **Dịch vụ Giám sát Báo chí & Truyền thông ([SocialBeat](https://socialbeat.vn)):** Phụ trách xuyên suốt từ ý tưởng đến phát hành; giám sát nguồn tin và tác giả vi phạm quy định, tự động lưu **snapshot đối chứng** phục vụ xử lý hành chính và cảnh báo vi phạm kèm dẫn chứng trên nền tảng Command Center & Apache Solr.
  - **Giám sát Camera Giao thông:** Phụ trách xuyên suốt từ đầu đến khi phát hành trên luồng dữ liệu **hàng nghìn camera** với **Kafka Engine**; tích hợp **hàng rào ảo** và đầu ra AI (phát hiện phương tiện, ùn tắc, biển số, cảnh báo vi phạm).
  - **Avatar (Điều phối Tự động hóa Đa nền tảng – Windows & Android):** Phụ trách xuyên suốt từ đầu đến khi phát hành; xây dựng phần mềm điều khiển và điều phối bot thu thập dữ liệu từ **ứng dụng di động (Android)** tới **trình duyệt Chromium (Windows)** qua **ADB, Appium và WebSocket**.
  - **Giám sát Thành phố Thông minh (Smart City / IOC):** Mở rộng từ lõi nền tảng camera thành giao diện điều hành tập trung kết hợp các lớp điểm quan tâm (**POI**) trên bản đồ số tương tác.
  - **Chuyển đổi Umami (Phân tích hành vi người dùng):** Chuyển đổi cơ sở dữ liệu từ **PostgreSQL → ClickHouse**, giảm thời gian truy vấn dashboard từ **~3 giây xuống 500ms–1s**.
  - **Ứng dụng AI & Hạ tầng:** Xây dựng microsite tầng ứng dụng và quản lý đánh giá chất lượng AI cho các bài toán **nhận diện khuôn mặt & OCR** (dùng **Python** ở mức tích hợp model); phối hợp chặt chẽ cùng DevOps duy trì **uptime 99.9%** trên Kubernetes CI/CD.
- **Công nghệ chính:** .NET Core (C#), Vue (~80%) / React (~20%), Apache Solr, ClickHouse, Kafka, RabbitMQ, PostgreSQL, WebSocket, ADB, Appium, Selenium → Playwright, Automa, Browser Extensions, Python (tích hợp AI).
- **Khách hàng tiêu biểu:** <CvClientList company-id="icomm" :exclude-ids="['socialbeat']" />, Bệnh viện Đa khoa Tâm Anh, Báo Thanh Tra và Khối cơ quan Nhà nước / Chính phủ.

### 4. [12/2018 – 04/2020] ShopBase ([shopbase.com](https://www.shopbase.com)) – Thương mại điện tử xuyên biên giới <span data-cv-anchor="shopbase"></span>

- **Vai trò:** Senior Fullstack Engineer, 10 thành viên
- **Đóng góp chính:**
  - Xây dựng storefront Vue và React (**LCP < 1.8s**) cùng API cross-sell/upsell bằng Spring Boot (**< 60ms**), góp phần giúp tỷ lệ chuyển đổi cho nhà bán B2B tăng thêm **15–20%**.
  - Tham gia cơ chế khóa tồn kho phân tán, worker xử lý webhook bằng RabbitMQ và luồng thanh toán Stripe/PayPal chịu tải trong các đợt flash sale.

### 5. [2014 – 2018] Kinh nghiệm Nền tảng

- <span data-cv-anchor="waku"></span><span data-cv-anchor="drhereonline"></span><span data-cv-anchor="baophat"></span>Phát triển ứng dụng web, mobile và làm việc trực tiếp thu thập yêu cầu khách hàng tại **TDT Asia JSC** (Project Waku, 2018), **Lush Era** (Dr.HereOnline, 2016–2018) và **Bao Phat Web Solutions** (50+ website doanh nghiệp/SEO, 2014–2016, tiêu biểu <CvClientList company-id="baophat" />).

## MÃ NGUỒN MỞ & DỰ ÁN THỰC TẾ

### 1. [2024 – Hiện tại] Operon ([github.com/operon-system/operon](https://github.com/operon-system/operon) · [operon.tuquet.com](https://operon.tuquet.com/)) – Runtime Trình duyệt Local-First & Console <span data-cv-anchor="operon"></span>

- **Vai trò:** Tác giả, Kiến trúc sư trưởng, Mã nguồn mở
- **Đóng góp chính:**
  - **Lõi Rust Local-First:** Viết lại hoàn toàn runtime bằng **Rust** (`crates/cli`, `crates/browser` — Axum, Tokio, `rusqlite`/SQLite, AES-256-GCM, Clap, `tokio-tungstenite` CDP, `utoipa` OpenAPI, `portable-pty`), thay thế hẳn bản thử nghiệm Node.js/NestJS trước đó.
  - **Console & Desktop Micro-Frontend:** Kết hợp daemon với monorepo **Vue 3 + Tauri v2 + Shadcn UI + Turbo** (`workbench`, `browsers`, `workflows`, `actions`, `secrets`, `tasks`, `workspaces`, `chat`, `access-tokens`, `system`).
  - **Cô lập trình duyệt & AI Tooling:** Hỗ trợ tách riêng từng hồ sơ Chromium an toàn, tích hợp máy chủ **Model Context Protocol (MCP)** và các **Agent Skills**.
- **Hệ sinh thái:** <CvEcosystemList />
- **Công nghệ:** Rust, Axum, Tokio, SQLite, AES-256-GCM, CDP, TypeScript, Vue 3, Tauri v2, Shadcn UI, Turbo, MCP, Docker.

### 2. Hugo BBQ ([hugobbq.com](https://hugobbq.com)) – POS & Gọi món QR tại bàn (9 cửa hàng) <span data-cv-anchor="hugobbq"></span>

- **Vai trò:** Tác giả, tự phát triển 100% · Quản lý vận hành 9 cửa hàng
- **Đóng góp chính:**
  - Tự thiết kế, lập trình 100% và đưa vào vận hành thực tế ứng dụng **POS và gọi món QR tại bàn** cho hệ thống **9 cửa hàng** do bản thân quản lý.
  - Xây dựng trên **Vue** và **Supabase** (**Realtime** đồng bộ đơn hàng và **Edge Functions**), trải nghiệm trực tiếp luồng gọi món qua QR tại [hugobbq.com](https://hugobbq.com).
- **Công nghệ:** Vue, Supabase, Supabase Realtime, Edge Functions.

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
