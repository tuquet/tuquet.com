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
    </div>
    <span class="cv-role-badge text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-medium">Engineering Manager · Technical Leader · Product Leader</span>
  </div>

  <div class="cv-contact-grid flex flex-wrap gap-x-4 gap-y-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 pt-2 border-t border-zinc-200 dark:border-zinc-800">
    <div><strong class="text-zinc-800 dark:text-zinc-200"><span class="lang-en">Phone:</span><span class="lang-vi">Điện thoại:</span></strong> <a href="tel:+84936683088" class="hover:underline">+84 936 683 088</a></div>
    <div><strong class="text-zinc-800 dark:text-zinc-200">Email:</strong> <a href="mailto:tunyk.93@gmail.com" class="hover:underline">tunyk.93@gmail.com</a></div>
    <div><strong class="text-zinc-800 dark:text-zinc-200"><span class="lang-en">Location:</span><span class="lang-vi">Địa điểm:</span></strong> <span class="lang-en">Ha Noi, Vietnam</span><span class="lang-vi">Hà Nội, Việt Nam</span></div>
    <div><strong class="text-zinc-800 dark:text-zinc-200">Website:</strong> <a href="https://tuquet.com/" target="_blank" rel="noopener">tuquet.com</a></div>
    <div><strong class="text-zinc-800 dark:text-zinc-200">GitHub:</strong> <a href="https://github.com/tuquet" target="_blank" rel="noopener">github.com/tuquet</a></div>
  </div>

  <CvActions />
</div>

<div class="lang-en">

## SUMMARY

- Over 10 years building software platforms for real users, working as **Technical Leader, PM, Principal Architect, and Chief Product Officer (CPO)** with teams of up to **12 people**.
- Led delivery of enterprise-scale platforms for major clients (**VinFast / Vingroup**, **Lotte World / Lotte Group – Korea**), alongside high-volume data systems for banking and public-sector organizations.
- I enjoy turning hard data and operations problems into simple, reliable products—combining **people leadership**, **OLAP / real-time systems**, and **practical AI & browser automation**.

## TECHNICAL SKILLS

| Domain | Technologies |
| :--- | :--- |
| Leadership & Product | Engineering Management (Hiring, 1-on-1, Mentoring, Performance Reviews), Product KPI Delivery, Multi-Project Risk Management, Microservices, Micro-frontends, Event-Driven, Design Systems, Local-First Architecture |
| Core Production | Java (Spring Boot), Golang, Rust (Axum, Tokio), C# (.NET Core), Node.js, PHP (CakePHP, WordPress), TypeScript, Vue, React, React Native, Tauri v2, Shadcn, Tailwind CSS, TanStack Query, ECharts |
| Data & Infrastructure | Apache Doris (DorisDB), ClickHouse, Apache Solr, Apache Cassandra, PostgreSQL, MS SQL (SQL Server), MySQL, Redis, Kafka, RabbitMQ, Supabase (Realtime, Edge Functions), Docker, AWS, Azure AKS, Kubernetes |
| AI, Automation & QA | Model Context Protocol (MCP), Agent Skills, Chrome DevTools Protocol (CDP), Playwright, Selenium, Appium, ADB, Automa, Browser Extensions, Python (AI model integration), AI Quality Evaluation (OCR, Vision), JUnit |
| Working Knowledge | Next.js, GraphQL, gRPC *(personal projects)* |

## WORK EXPERIENCE

<CvExperienceTable lang="en" />

## FEATURED PROJECTS

### 1. [09/2024 – Present] VinFast Digital Twin Portal (Vingroup · [vinfastauto.com](https://vinfastauto.com)) <span id="vinfast" data-cv-anchor="vinfast"></span>

- **Role:** Technical Leader, 6-member team (FE/BE/QA/BA, ~70% hands-on, Hybrid Remote and Onsite)
- **Key Impact:**
  - Led technical delivery for fleet telemetry and **FOTA campaign** modules supporting EV operations across **nearly 30 countries**, adapting to market-specific environments and compliance rules.
  - Cut grouped vehicle diagnostic (**DTC**) query time from **~30s to ~150ms** (at **~20M records/day** including duplicates during testing) and kept large live tables at **60fps**.
  - Built **FOTA campaign** tools that map ECUs to vehicle lines and release rules, supporting automated and semi-automated rollouts with clear analytics dashboards.
  - Set up shared API contracts, automated CI checks, and AI-assisted coding workflows with the team.
- **Tech Stack:** React, Design System, ECharts, TanStack Query, Java, Spring Boot, WebSocket, Apache Doris (DorisDB), MySQL, QueryDSL, JOOQ, Redis Pub/Sub, Azure AKS.
- <span class="print:hidden"><strong>Architecture Notes:</strong> <a href="/posts/telemetry-architecture-100k-evs">100k+ EV Telemetry Architecture</a> · <a href="/posts/optimizing-60fps-ev-dashboard">Sustaining 60 FPS Dashboards</a></span>

### 2. [01/2025] Lotte World Adventure App (Lotte Group, Korea · [adventure.lotteworld.com](https://adventure.lotteworld.com)) – Phase 1 Delivery <span id="lotte" data-cv-anchor="lotte"></span>

- **Role:** Technical Leader, 6 members (Jamsil/Seoul & Busan, Korea)
- **Key Impact:**
  - Led technical delivery across two flagship parks in Korea (**Jamsil/Seoul & Busan**), shipping Phase 1 on schedule **concurrently with VinFast** by coordinating scope, cadences, and risks without overlap.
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
  - **Umami Analytics Migration:** Moved **Umami (Node.js)** from **PostgreSQL to ClickHouse**, cutting dashboard query time from **~3s to 500ms–1s**.
  - **Applied AI & Reliability:** Built app microsites and joined cross-team AI quality reviews for **facial recognition and OCR**. Worked closely with DevOps to keep **99.9% uptime**.
- **Tech Stack:** .NET Core (C#), Node.js, Vue (~80%), React (~20%), Apache Solr, ClickHouse, PostgreSQL, Kafka, RabbitMQ, WebSocket, ADB, Appium, Selenium → Playwright, Automa, Browser Extensions, Python (AI integration), Kubernetes CI/CD.
- **Enterprise Clients:** <CvClientList company-id="icomm" :exclude-ids="['socialbeat']" />, Tam Anh General Hospital, Thanh Tra Newspaper, and Public Sector / Government Agencies.

### 4. [12/2018 – 04/2020] ShopBase / Beeketing ([shopbase.com](https://www.shopbase.com)) – Cross-Border E-Commerce <span id="shopbase" data-cv-anchor="shopbase"></span>

- **Role:** Senior Fullstack Engineer, 10 members
- **Key Impact:**
  - Built fast storefronts (**LCP < 1.8s**) and cross-sell/upsell APIs (**< 60ms**), helping B2B merchants lift store conversion by **15–20%**.
  - Contributed to **Golang** checkout services, webhook workers, and distributed inventory locks on **Apache Cassandra** for flash sales.
- **Tech Stack:** Golang, Apache Cassandra, Vue, React, RabbitMQ, Stripe, PayPal.

### 5. [05/2018 – 12/2018] Project Waku – TDT Asia JSC <span id="waku" data-cv-anchor="waku"></span>

- **Role:** Fullstack Engineer
- **Key Impact:** Built and maintained backend/frontend features for a confidential fintech trading platform deployed on **AWS Cloud**.
- **Tech Stack:** Java, Spring Boot, Spring Batch, Angular, RxJS, SQL Server, AWS.

### 6. [12/2016 – 04/2018] Dr.HereOnline ([dochereonline.com](https://dochereonline.com)) – Lush Era <span id="drhereonline" data-cv-anchor="drhereonline"></span>

- **Role:** Fullstack Web & Mobile Developer
- **Key Impact:** Developed telemedicine web/mobile features and real-time consultation updates via **WebSocket**.
- **Tech Stack:** PHP, CakePHP, WebSocket, MySQL.

### 7. [09/2014 – 11/2016] Corporate & SEO Websites – Bao Phat Web Solutions ([baophat.com](https://baophat.com)) <span id="baophat" data-cv-anchor="baophat"></span>

- **Role:** Fullstack Web Developer
- **Key Impact:** Built 50+ corporate websites and SEO portals (including <CvClientList company-id="baophat" />).
- **Tech Stack:** WordPress, PHP, MySQL.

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
- Trực tiếp dẫn dắt triển khai các hệ thống quy mô doanh nghiệp cho đối tác lớn (**VinFast / Vingroup**, **Lotte World / Lotte Group – Hàn Quốc**), cũng như nền tảng dữ liệu lớn phục vụ khối ngân hàng và cơ quan Nhà nước.
- Tôi thích biến những bài toán dữ liệu và vận hành khó thành sản phẩm đơn giản, bền bỉ—kết hợp **quản lý đội ngũ**, **hệ thống OLAP / thời gian thực** và **ứng dụng AI / tự động hóa trình duyệt**.

## KỸ NĂNG CHUYÊN MÔN

| Lĩnh vực | Công nghệ chính |
| :--- | :--- |
| Lãnh đạo & Sản phẩm | Quản lý đội ngũ (Tuyển dụng, 1-on-1, Mentoring, Đánh giá hiệu suất), Quản trị KPI sản phẩm, Quản lý rủi ro đa dự án, Kiến trúc Microservices, Micro-frontends, Hướng sự kiện, Design Systems, Local-First |
| Production Core | Java (Spring Boot), Golang, Rust (Axum, Tokio), C# (.NET Core), Node.js, PHP (CakePHP, WordPress), TypeScript, Vue, React, React Native, Tauri v2, Shadcn, Tailwind CSS, TanStack Query, ECharts |
| Dữ liệu & Hạ tầng | Apache Doris (DorisDB), ClickHouse, Apache Solr, Apache Cassandra, PostgreSQL, MS SQL (SQL Server), MySQL, Redis, Kafka, RabbitMQ, Supabase (Realtime, Edge Functions), Docker, AWS, Azure AKS, Kubernetes |
| AI, Automation & QA | Model Context Protocol (MCP), Agent Skills, Chrome DevTools Protocol (CDP), Playwright, Selenium, Appium, ADB, Automa, Browser Extensions, Python (tích hợp model AI), Đánh giá chất lượng AI (OCR, Vision), JUnit |
| Kiến thức mở rộng | Next.js, GraphQL, gRPC *(dự án cá nhân)* |

## KINH NGHIỆM LÀM VIỆC

<CvExperienceTable lang="vi" />

## DỰ ÁN TIÊU BIỂU

### 1. [09/2024 – Hiện tại] VinFast Digital Twin Portal (Vingroup · [vinfastauto.com](https://vinfastauto.com)) <span data-cv-anchor="vinfast"></span>

- **Vai trò:** Technical Leader, đội ngũ 6 người (FE/BE/QA/BA, ~70% trực tiếp code, Hybrid Remote & Onsite)
- **Đóng góp chính:**
  - Dẫn dắt kỹ thuật phân hệ dữ liệu vận hành & chiến dịch cập nhật phần mềm từ xa (**FOTA**) phục vụ xe điện tại **gần 30 quốc gia**, đảm bảo ổn định theo chuẩn môi trường và quy định từng thị trường.
  - Giảm thời gian truy vấn tổng hợp mã lỗi xe (**DTC**) từ **~30 giây xuống ~150ms** (với **~20 triệu bản ghi/ngày** gồm trùng lặp giai đoạn thử nghiệm) và giữ bảng dữ liệu lớn ổn định ở **60fps**.
  - Xây dựng công cụ chiến dịch **FOTA** (cập nhật phần mềm xe từ xa), ghép nối **ECU** theo dòng xe và quy tắc phát hành, hỗ trợ triển khai tự động & bán tự động cùng bảng phân tích rõ ràng.
  - Cùng nhóm thống nhất hợp đồng API, kiểm tra CI tự động và quy trình phát triển có AI hỗ trợ.
- **Công nghệ:** React, Design System, ECharts, TanStack Query, Java, Spring Boot, WebSocket, Apache Doris (DorisDB), MySQL, QueryDSL, JOOQ, Redis Pub/Sub, Azure AKS.
- <span class="print:hidden"><strong>Bài viết kiến trúc:</strong> <a href="/posts/telemetry-architecture-100k-evs">Kiến trúc Telemetry 100k+ xe điện</a> · <a href="/posts/optimizing-60fps-ev-dashboard">Tối ưu Dashboard 60 FPS</a></span>

### 2. [01/2025] Lotte World Adventure App (Lotte Group, Korea · [adventure.lotteworld.com](https://adventure.lotteworld.com)) – Hoàn tất GĐ 1 <span data-cv-anchor="lotte"></span>

- **Vai trò:** Technical Leader, 6 thành viên (Hàn Quốc — Jamsil/Seoul & Busan)
- **Đóng góp chính:**
  - Phụ trách kỹ thuật cho 2 công viên lớn tại Hàn Quốc (**Jamsil/Seoul & Busan**), triển khai **song song với VinFast** và bàn giao đúng mốc GĐ 1 nhờ điều phối chặt phạm vi, lịch họp và rủi ro.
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
  - **Chuyển đổi Umami (Phân tích hành vi):** Chuyển cơ sở dữ liệu **Umami (Node.js)** từ **PostgreSQL sang ClickHouse**, giảm thời gian truy vấn dashboard từ **~3 giây xuống 500ms–1s**.
  - **Ứng dụng AI & Hạ tầng:** Xây dựng microsite ứng dụng và tham gia đánh giá chất lượng AI cho **nhận diện khuôn mặt & OCR**; phối hợp cùng DevOps giữ **uptime 99.9%**.
- **Công nghệ:** .NET Core (C#), Node.js, Vue (~80%), React (~20%), Apache Solr, ClickHouse, PostgreSQL, Kafka, RabbitMQ, WebSocket, ADB, Appium, Selenium → Playwright, Automa, Browser Extensions, Python (tích hợp AI), Kubernetes CI/CD.
- **Khách hàng tiêu biểu:** <CvClientList company-id="icomm" :exclude-ids="['socialbeat']" />, Bệnh viện Đa khoa Tâm Anh, Báo Thanh Tra và Khối cơ quan Nhà nước / Chính phủ.

### 4. [12/2018 – 04/2020] ShopBase / Beeketing ([shopbase.com](https://www.shopbase.com)) – Thương mại điện tử xuyên biên giới <span data-cv-anchor="shopbase"></span>

- **Vai trò:** Senior Fullstack Engineer, 10 thành viên
- **Đóng góp chính:**
  - Xây dựng storefront tải nhanh (**LCP < 1.8s**) cùng API cross-sell/upsell (**< 60ms**), góp phần giúp tỷ lệ chuyển đổi cho nhà bán B2B tăng thêm **15–20%**.
  - Tham gia phát triển luồng **checkout & webhook bằng Golang**, cơ chế khóa tồn kho phân tán trên **Apache Cassandra** cho các đợt flash sale.
- **Công nghệ:** Golang, Apache Cassandra, Vue, React, RabbitMQ, Stripe, PayPal.

### 5. [05/2018 – 12/2018] Project Waku – TDT Asia JSC <span data-cv-anchor="waku"></span>

- **Vai trò:** Fullstack Engineer
- **Đóng góp chính:** Phát triển tính năng backend/frontend cho nền tảng giao dịch fintech bảo mật triển khai trên **AWS Cloud**.
- **Công nghệ:** Java, Spring Boot, Spring Batch, Angular, RxJS, SQL Server, AWS.

### 6. [12/2016 – 04/2018] Dr.HereOnline ([dochereonline.com](https://dochereonline.com)) – Lush Era <span data-cv-anchor="drhereonline"></span>

- **Vai trò:** Lập trình viên Web & Mobile
- **Đóng góp chính:** Phát triển chức năng nền tảng y tế từ xa (web/mobile) và cập nhật thời gian thực qua **WebSocket**.
- **Công nghệ:** PHP, CakePHP, WebSocket, MySQL.

### 7. [09/2014 – 11/2016] Website Doanh nghiệp & SEO – Bao Phat Web Solutions ([baophat.com](https://baophat.com)) <span data-cv-anchor="baophat"></span>

- **Vai trò:** Fullstack Web Developer
- **Đóng góp chính:** Triển khai hơn 50 website doanh nghiệp và cổng thông tin SEO (tiêu biểu <CvClientList company-id="baophat" />).
- **Công nghệ:** WordPress, PHP, MySQL.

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
    margin: 10.5mm 12.5mm 12.5mm 12.5mm;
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
    --fg-light: #71717a;
    --fg: #27272a;
    --fg-deep: #09090b;
    --fg-deeper: #09090b;
    max-width: 100% !important;
    font-size: 9.35px !important;
    line-height: 1.4 !important;
    color: #27272a !important;
  }

  /* shadcn Card-style header */
  .cv-page .cv-header {
    background-color: #fafafa !important;
    border: 1px solid #e4e4e7 !important;
    border-radius: 8px !important;
    padding: 11px 14px 10px !important;
    margin-bottom: 12px !important;
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .cv-page .cv-header-top {
    display: flex !important;
    flex-direction: row !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    margin-bottom: 0 !important;
  }

  .cv-page .cv-header-top strong {
    font-size: 20px !important;
    font-weight: 700 !important;
    line-height: 1.15 !important;
    letter-spacing: -0.02em;
    color: #09090b !important;
  }

  /* shadcn Badge (outline) */
  .cv-page .cv-role-badge {
    font-size: 8.2px !important;
    font-weight: 500 !important;
    color: #3f3f46 !important;
    background-color: #ffffff !important;
    border: 1px solid #e4e4e7 !important;
    border-radius: 9999px !important;
    padding: 2.5px 9px !important;
    white-space: nowrap;
  }

  .cv-page .cv-contact-grid {
    display: flex !important;
    flex-wrap: wrap !important;
    gap: 3px 13px !important;
    margin-top: 9px !important;
    padding-top: 8px !important;
    font-size: 8.8px !important;
    line-height: 1.38 !important;
    border-top: 1px solid #e4e4e7 !important;
    color: #52525b !important;
  }

  .cv-page .cv-contact-grid strong {
    color: #71717a !important;
    font-weight: 500 !important;
  }

  .cv-page .cv-contact-grid a {
    color: #18181b !important;
    font-weight: 500 !important;
  }

  .cv-page .prose strong,
  .cv-page .prose h1,
  .cv-page .prose h3,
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
  .cv-page .profile-nickname,
  .cv-page [class*='dark:text-zinc-400'] {
    color: #71717a !important;
  }

  .cv-page .prose em {
    font-family: inherit !important;
    font-size: 1em !important;
  }

  /* shadcn Badge (secondary) for inline code */
  .cv-page .prose code {
    font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace !important;
    font-size: 0.84em !important;
    font-weight: 500 !important;
    color: #18181b !important;
    background-color: #f4f4f5 !important;
    border: 1px solid #e4e4e7 !important;
    padding: 0.5px 4px !important;
    border-radius: 4px !important;
  }

  .cv-page .prose .border-zinc-200,
  .cv-page [class*='dark:border-zinc-800'] {
    border-color: #e4e4e7 !important;
  }

  /* Section eyebrows — NO bottom horizontal rule */
  .cv-page .prose h2 {
    font-size: 8.6px !important;
    font-weight: 600 !important;
    letter-spacing: 0.09em !important;
    text-transform: uppercase !important;
    color: #71717a !important;
    margin-top: 12px !important;
    margin-bottom: 5px !important;
    padding-bottom: 0 !important;
    border-bottom: none !important;
    break-after: avoid;
    page-break-after: avoid;
  }

  .cv-page .prose h3 {
    font-size: 10px !important;
    font-weight: 600 !important;
    letter-spacing: -0.01em !important;
    margin-top: 8px !important;
    margin-bottom: 2px !important;
    opacity: 1 !important;
    color: #09090b !important;
    break-after: avoid;
    page-break-after: avoid;
  }

  .cv-page .prose h2 + h3 {
    margin-top: 4px !important;
  }

  .cv-page .prose h3:has([data-cv-anchor='socialbeat']) {
    break-before: page;
    page-break-before: always;
    margin-top: 0 !important;
  }

  .cv-page .prose p {
    margin-top: 3px !important;
    margin-bottom: 5px !important;
    orphans: 3;
    widows: 3;
  }

  .cv-page .prose ul {
    list-style-type: disc !important;
    padding-left: 14px !important;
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
    padding-left: 2px !important;
    margin-top: 1.2px !important;
    margin-bottom: 1.2px !important;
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

  /* shadcn rounded bordered Table card */
  .cv-page .prose table {
    display: table !important;
    width: 100% !important;
    margin-top: 0 !important;
    margin-bottom: 4px !important;
    font-size: 8.85px !important;
    line-height: 1.4 !important;
    border-collapse: separate !important;
    border-spacing: 0 !important;
    border: 1px solid #e4e4e7 !important;
    border-radius: 7px !important;
    overflow: hidden !important;
  }

  .cv-page .prose table th,
  .cv-page .prose table td {
    min-width: auto !important;
    padding: 4.2px 8.5px !important;
    vertical-align: top !important;
    border: none !important;
    text-align: left !important;
  }

  .cv-page .prose thead th {
    background-color: #fafafa !important;
    color: #71717a !important;
    font-size: 8.1px !important;
    font-weight: 600 !important;
    letter-spacing: 0.025em !important;
    border-bottom: 1px solid #e4e4e7 !important;
    padding-top: 5px !important;
    padding-bottom: 5px !important;
  }

  .cv-page .prose tbody tr {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  .cv-page .prose tbody tr td {
    border-bottom: 1px solid #f4f4f5 !important;
    color: #27272a !important;
  }

  .cv-page .prose tbody tr:last-child td {
    border-bottom: none !important;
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
