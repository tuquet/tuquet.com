---
title: "Lộ trình & Bản đồ giải phẫu hạ tầng Linux, Docker và Kubernetes"
date: 2026-12-21T06:00:00Z
lang: vi
duration: 6min
type: blog
art: plum
image: https://tuquet.com/posts/ban-do-giai-phau-ha-tang-linux-docker-k8s/og.png
description: "Đừng học thuộc YAML Kubernetes khi chưa hiểu Docker cô lập tiến trình và kernel giết pod thế nào. Một khung 6 câu hỏi từ con VPS nhỏ đến cụm đa node."
---

> [!TIP]
> **Bản đồ tương tác 7 tab (đường đi packet, OverlayFS Docker layer, mô phỏng `cgroups v2` OOM 137 & CFS throttling, K8s rollout, 18 công cụ & 24 thuật ngữ):**
> <a href="/posts/ban-do-giai-phau-ha-tang-linux-docker-k8s/lab.html" target="_blank" rel="noopener">Mở Infra Lab toàn màn hình →</a>

Mục tiêu: **Không học vẹt từng lệnh YAML hay nút bấm Cloud.** Hiểu đúng **6 câu hỏi vật lý của Infra** là bạn giải phẫu được mọi hệ thống từ 1 con VPS 5 USD/tháng đến cụm Kubernetes đa vùng hay mạng Edge toàn cầu.

---

## Phần 1 — Khung 6 câu hỏi giải phẫu mọi hạ tầng Linux / Docker / K8s

Mỗi khi bước vào 1 hệ thống hạ tầng mới (hoặc sự cố lúc 2 giờ sáng), hỏi đúng 6 câu:

1. **Ingress, DNS & TLS (Gói tin đi từ Internet tới Process bằng đường nào?)**
   - `DNS / Anycast` → `TLS Termination` → `L4/L7 Load Balancer` / `Ingress` → `Host NIC` → `iptables / IPVS / eBPF` → `veth pair` → `Socket` bên trong process.
   - Luôn tách rõ điểm cắt TLS (Edge / Proxy) và MTU/keep-alive giữa các chặng.

2. **Isolation & Compute (Tiến trình bị cô lập và cấp CPU/RAM bằng gì?)**
   - **VM:** Hypervisor giả lập phần cứng + mỗi máy 1 Guest OS Kernel riêng (nặng RAM, boot chậm, cách ly cực mạnh).
   - **Container:** Dùng chung **Host Linux Kernel**, cô lập góc nhìn bằng **Namespaces** (`PID`, `NET`, `MNT`, `UTS`, `IPC`, `USER`) và khóa trần tài nguyên bằng **cgroups v2** (`memory.max`, `cpu.max`).
   - **Isolate (Workers):** Cô lập cấp V8 runtime, cold start vài ms nhưng bị khóa chặt syscall & thời gian chạy.

3. **Storage & Filesystem (Image lưu ở đâu, dữ liệu bền giữ ở đâu?)**
   - Container filesystem dùng **OverlayFS** (`lowerdir` read-only + `upperdir` copy-on-write tạm thời). **Container xóa là mất `upperdir`!**
   - Dữ liệu bền bắt buộc tách ra **Volume / Bind Mount / Block Storage / Object Storage (S3/R2)** hoặc managed DB. Luôn canh cả dung lượng đĩa lẫn **inode**.

4. **Orchestration & Rollout (Ai khởi động, chữa lành và đổi phiên bản không sập?)**
   - **Systemd:** Quản lý process trực tiếp trên 1 máy (Restart policy, journald, socket activation).
   - **Kubernetes Control Loop:** Bạn khai báo trạng thái mong muốn (`Desired State`) → `API Server` ghi `etcd` → `Scheduler` chọn Node → `Kubelet` gọi `containerd` kéo thực tế về khớp.
   - Rollout an toàn dựa vào **Readiness / Liveness / Startup Probe** + **Graceful Shutdown (`SIGTERM`)** + chiến lược **Rolling / Blue-Green / Canary**.

5. **IaC, CI/CD & Supply Chain (Hạ tầng có tái tạo được từ Git không?)**
   - Không SSH sửa tay trên production (*Snowflake Server*).
   - Hạ tầng khai báo bằng **Terraform / OpenTofu / Ansible**, image build qua **Multi-stage + Distroless + scan lỗ hổng (Trivy)**, gắn tag bất biến (`git SHA` thay vì `:latest`).
   - **Secrets** tách khỏi Git và container image (Vault / External Secrets / KMS).

6. **Observability, Security & DR (Chết ở đâu biết ngay, cháy trung tâm dữ liệu có sống lại không?)**
   - **4 Golden Signals:** `Latency (P95/P99)`, `Traffic`, `Errors`, `Saturation` (CPU throttling, RAM near limit, disk/inode, conntrack).
   - Security mặc định tối thiểu quyền (**non-root**, `readOnlyRootFilesystem`, `drop ALL capabilities`, NetworkPolicy).
   - **DR thực chiến:** Xác định rõ **RPO** (chấp nhận mất bao nhiêu dữ liệu) & **RTO** (cho phép chết bao lâu) — và **bắt buộc diễn tập restore backup!**

---

## Phần 2 — So sánh 4 mô hình triển khai hạ tầng phổ biến

| Mô hình | Lớp cô lập | Boot / Scale | Chi phí Ops | Điểm mạnh nhất | Điểm đau / Bẫy chí mạng |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Bare Metal / VPS (`Nginx + Systemd`)** | Process / OS User (dùng chung máy) | Phút–giờ (thủ công) | Rất thấp (1 người làm được) | Tiền rẻ nhất, hiệu năng thô cao, zero lớp trừu tượng thừa | Khó tái tạo môi trường, dễ thành *Snowflake Server*, SPOF nếu chỉ có 1 máy |
| **Docker Compose** | Namespace + cgroup v2 (`OverlayFS`) | Vài giây (trên 1 host) | Thấp–Trung bình | Dev/Prod đồng nhất, rollback nhanh, cực hợp SaaS nhỏ–vừa & side project | Vẫn bị giới hạn bởi 1 máy host; không tự reschedule sang máy khác khi host chết |
| **Kubernetes (`EKS / GKE / k3s`)** | Pod / Namespace + cgroup + CNI | Giây–phút (tự co giãn đa node) | Cao (Managed) đến Rất cao (Self-hosted) | Self-healing, zero-downtime rollout, autoscaling, multi-AZ HA, hệ sinh thái chuẩn | Phức tạp vượt nhu cầu, **OOMKilled 137 / CFS Throttling / CNI debug khó**, tiền Control Plane + NAT |
| **Serverless / Workers (Edge)** | V8 Isolate / MicroVM (Firecracker) | **< 5–50 ms** (scale về 0) | Rất thấp | Toàn cầu Anycast, zero quản trị server/OS/patch, trả tiền theo request | **Vendor lock-in**, giới hạn CPU/RAM/TCP socket, khó chạy tác vụ dài hoặc stateful |

> **Quy luật chọn hạ tầng của Senior:** Luôn chọn mô hình **đơn giản nhất chịu được tải + SLA hiện tại**. Một cặp VPS + Docker Compose + backup tự động thường rẻ hơn 5–10× và dễ ngủ ngon hơn 1 cụm Kubernetes dựng quá sớm!

---

## Phần 3 — Lộ trình học Infra 6 tuần (từ Kernel đến Production)

1. **Tuần 1 — Linux Kernel & Network Fundamentals:** Tiến trình, `PID/NET/MNT` Namespaces, `cgroups v2`, `systemd`, `ulimit`/inode, `ss`/`ip`/`dig`/`curl -v`, TCP/UDP, NAT, `iptables`/conntrack, `Page Cache`.
2. **Tuần 2 — Docker Internals & Storage:** Build image tối ưu bằng **Multi-stage & Distroless**, đọc hiểu **OverlayFS** (`lowerdir/upperdir/merged`), Docker Bridge vs Host network, Bind Mount vs Volume vs `tmpfs`, chạy **non-root** & read-only rootfs.
3. **Tuần 3 — Reverse Proxy, TLS & DNS:** DNS records / TTL / Anycast, **TLS Termination** & HTTP/2, cấu hình `Nginx` / `Caddy` / `HAProxy`, rate limit, header `X-Forwarded-For`, bảo mật cổng firewall (`ufw`/`nftables`).
4. **Tuần 4 — Kubernetes Control & Data Plane:** `API Server → etcd → Scheduler → Kubelet → containerd`, `Pod / Deployment / Service / Ingress`, `veth` + CNI (`Cilium`/`Calico`), `requests` vs `limits` (**OOM 137** & **CFS throttling**), **Readiness/Liveness**, **Rolling/Blue-Green/Canary**.
5. **Tuần 5 — CI/CD, IaC & GitOps:** Pipeline build/test/scan (`GitHub Actions` + `Trivy` + SHA tags), **Terraform / OpenTofu** state & drift detection, **Ansible**, **Helm / Kustomize / ArgoCD**, quản lý secrets (Vault / External Secrets).
6. **Tuần 6 — Observability, Security & DR:** **Prometheus + Grafana + Loki + OpenTelemetry**, 4 Golden Signals, cảnh báo đúng triệu chứng (giảm alert fatigue), `seccomp`/RBAC/NetworkPolicy, **backup bất biến (3-2-1)** và diễn tập **RPO/RTO** thực tế.

---

## Cùng series & đọc thêm

- Bài thực chiến liên quan: [Kiến trúc telemetry cho 100.000 xe điện](/posts/telemetry-architecture-100k-evs) · [Telegram ChatOps giám sát VPS](/posts/telegram-chatops-vps-monitoring) · Ôn trắc nghiệm tại [quiz.tuquet.com](https://quiz.tuquet.com/)
- [Database Engine: Cache, Pages, Read, Write và Cost](/posts/ban-do-giai-phau-database-engine)
- [Backend: Request, Concurrency, Queue và Reliability](/posts/ban-do-giai-phau-he-thong-backend)
- [Frontend & Browser Engine: Render, Event Loop, SSR và 60fps](/posts/ban-do-giai-phau-frontend-browser-engine)
- [AI Agent & LLM Harness: Context, KV Cache, RAG và Guardrails](/posts/ban-do-giai-phau-ai-agent-harness)
