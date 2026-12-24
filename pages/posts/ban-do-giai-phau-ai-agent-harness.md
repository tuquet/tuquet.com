---
title: "Lộ trình & Bản đồ giải phẫu AI Agent & LLM Harness: Context, KV Cache, RAG và Guardrails"
date: 2026-12-20T08:00:00Z
lang: vi
duration: 6min
type: blog
art: plum
image: https://tuquet.com/posts/ban-do-giai-phau-ai-agent-harness/og.png
description: "Model thông minh đến mấy vẫn hỏng nếu harness rối. Cách nhìn thẳng vào Context Window, KV Cache, RAG và vòng lặp tool để dựng AI agent chạy ổn định."
---

> [!TIP]
> **Bản đồ tương tác 7 tab (rẽ nhánh Agent, ngân sách Context 200K, slider Prefill/Decode & KV Cache, RAG vs Fine-tune, 18 công cụ & 24 thuật ngữ):**
> <a href="/posts/ban-do-giai-phau-ai-agent-harness/lab.html" target="_blank" rel="noopener">Mở AI Harness Lab toàn màn hình →</a>

Mục tiêu: **Không chạy theo từng framework Agent mới mỗi tuần.** Hiểu đúng **6 câu hỏi vật lý của AI Harness & LLM Inference** là bạn đọc vị, thiết kế và debug được mọi hệ thống từ chatbot RAG nội bộ đến Coding Agent đa công cụ.

---

## Phần 1 — Khung 6 câu hỏi giải phẫu mọi hệ thống AI Agent / LLM

Mỗi khi bước vào 1 codebase AI hoặc đọc sơ đồ kiến trúc mới, hỏi đúng 6 câu:

1. **Context & Token Budget (Cái gì đang chiếm Context Window?)**
   - Mọi LLM đều mù ngoài cửa sổ ngữ cảnh hiện tại (stateless). Thực chất mỗi lượt gọi là gửi lại `System Prompt + Rules + Tool Schemas + Retrieved RAG + History + Thinking/Output`.
   - Đổ thừa 50 schema tool MCP hoặc nhồi history không nén gây **context bloat**, tốn tiền, tăng TTFT và kích hoạt lỗi **Lost in the Middle**.

2. **Model & Inference Physics (Nghẽn ở Prefill, Decode hay KV Cache?)**
   - **Prefill** (đọc input song song) là *compute-bound* → quyết định **TTFT** (thời gian ra chữ đầu).
   - **Decode** (sinh từng token tuần tự) là *memory-bandwidth-bound* → quyết định **TPOT / TPS** (tốc độ gõ chữ).
   - **Prefix / KV Cache HIT** giữ lại trạng thái tính toán của phần đầu prompt ổn định (System + Rules + Tool Schemas) để né tính lại Prefill.

3. **Memory & Knowledge (Tri thức lấy từ đâu & nhớ dài hạn thế nào?)**
   - Tri thức ít đổi và cần hành vi/format đặc thù → **Fine-tuning (LoRA/SFT)** hoặc **Prefix Cache**.
   - Tri thức cập nhật liên tục, cần trích dẫn nguồn và phân quyền ACL → **Hybrid RAG (BM25 + Vector + Reranker)**.
   - Bộ nhớ phiên dài → **Context Compaction**, tóm tắt trượt và cô lập tác vụ nặng vào **Subagent**.

4. **Tools, Protocol & Sandbox (Model chạm vào thế giới thật an toàn bằng gì?)**
   - Chuẩn giao tiếp công cụ: **Function Calling / JSON Schema** và **MCP (Model Context Protocol)**.
   - **Bẫy chết người:** Chạy shell/browser/SQL trực tiếp trên máy thật mà không có **Sandbox Isolation** (container/MicroVM), allowlist quyền và **Idempotent Tools**.

5. **Control Flow & Harness Loop (Ai giữ vô lăng: Code hay LLM?)**
   - Tác vụ cố định, lặp lại → **Deterministic Workflow (Graph/DAG)** do code kiểm soát.
   - Tác vụ mở, cần tự tìm lỗi/sửa file → **Agentic Loop (`Observe → Think → Act → Verify`)** kèm **Max-Turn Cap**, **Token Budget** và **Human-in-the-Loop (HITL)** trước hành động không thể hoàn tác.

6. **Evals, Guardrails & Observability (Làm sao biết sửa prompt xong tốt hơn hay tệ đi?)**
   - Không test bằng *"cảm giác vài câu chat"*. Bắt buộc có **Golden Dataset + Evals Regression Suite**, **Structured Output Validation**, chống **Prompt Injection** & rò rỉ secret.
   - Gắn trace từng lượt: số token input/cached/output, tool calls, latency TTFT/TPOT, lý do dừng vòng lặp và chi phí trên mỗi tác vụ thành công.

---

## Phần 2 — So sánh 5 kiến trúc hệ thống AI phổ biến

| Kiến trúc | Luồng điều khiển | Dữ liệu tươi / Nguồn sự thật | Độ trễ & Token Cost | Điểm mạnh nhất | Bẫy / Rủi ro chính |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Prompt đơn (+ Cache)** | 1 gọi vào → 1 trả ra (tuyến tính) | Chỉ tri thức trong weights + input đưa kèm | Thấp nhất, dễ cache prefix | Rẻ, dễ kiểm soát, TTFT nhanh cho phân loại / tóm tắt / trích xuất | Không tự tra cứu dữ liệu nội bộ mới; dễ bịa nếu thiếu nguồn |
| **RAG (Hybrid + Rerank)** | Truy xuất → Ghép context → 1 lần sinh | Rất tươi (index lại là cập nhật ngay, có ACL & citation) | Trung bình, ổn định | Trả lời bám tài liệu nội bộ, giảm hallucination, truy vết nguồn | Chunking kém hoặc chỉ dùng Vector bỏ sót mã lỗi/SKU chính xác |
| **Tool-Calling Agent** | Vòng lặp `Observe → Think → Act → Verify` | Rất tươi (gọi API/DB/Shell trực tiếp) | Cao hơn & khó đoán (nhân theo số turn) | Giải quyết bài toán mở, sửa code đa file, tự sửa sai từ output tool | Lặp vô hạn đốt token, tool side-effect nguy hiểm, prompt injection |
| **Multi-Agent / Workflow (DAG)** | Code định tuyến DAG hoặc phân vai Subagent | Tươi theo từng node / tool | Biến thiên (tách context giúp giảm bloat từng agent) | Cô lập ngữ cảnh sạch, kiểm soát nhánh quyết định rõ ràng ở production | Over-engineering cho bài toán nhỏ; lỗi truyền sai state giữa các agent |
| **Fine-tuning (LoRA / SFT)** | Đổi trọng số model → suy luận trực tiếp | Tĩnh theo mốc train (cần train lại khi đổi kiến thức) | Rẻ/nhanh khi phục vụ model nhỏ ở khối lượng cực lớn | Học giỏi giọng văn, format khắt khe, domain hẹp với latency thấp | Chi phí chuẩn bị dữ liệu sạch & eval cao; **không thay thế RAG** cho dữ liệu đổi hàng ngày |

> **Quy luật thiết kế của Senior AI Engineer:** Dùng kiến trúc **đơn giản nhất còn giải quyết được bài toán** (`Prompt + Cache → Workflow/RAG → Single Agent → Multi-Agent`). Phần quyết định độ tin cậy ở production thường không nằm ở model "thông minh hơn", mà nằm ở **Harness** (context sạch, tool idempotent, sandbox, evals và giới hạn ngân sách).

---

## Phần 3 — Lộ trình học AI Harness 6 tuần (từ gốc lên ngọn)

1. **Tuần 1 — Vật lý LLM (Transformer, Token, KV Cache):** BPE Tokenizer, Attention cơ bản, Context Window, **Prefill (TTFT)** vs **Decode (TPOT/TPS)**, KV Cache, Prefix Caching, Quantization (`FP16 → INT4/FP8`).
2. **Tuần 2 — Prompt & Structured Output:** Phân vai System/Developer/User, Few-shot sạch, JSON Schema & Constrained Decoding, Temperature/Top-p, Thinking/Reasoning Tokens, xử lý lỗi parse & retry có kiểm soát.
3. **Tuần 3 — RAG, Embeddings & Hybrid Search:** Chunking theo cấu trúc tài liệu, Dense Vector vs `BM25`, RRF (Reciprocal Rank Fusion), Cross-Encoder Reranker, Grounding & Citation, phân quyền ACL trước khi đưa vào prompt.
4. **Tuần 4 — Tool Calling, MCP & Sandbox:** Thiết kế schema tool gọn và rõ nghĩa, **MCP (Model Context Protocol)**, Idempotent Tools, cô lập thực thi bằng container/MicroVM sandbox, permission allowlist và **Human-in-the-Loop**.
5. **Tuần 5 — Context Engineering & Memory:** Ngân sách 200K token, chống tool/MCP bloat, **Lost in the Middle**, **Context Compaction**, phân tầng bộ nhớ (Working / Episodic / Semantic), tách ngữ cảnh nặng sang **Subagent**.
6. **Tuần 6 — Evals, Guardrails, Observability & Cost:** Xây Golden Set 50–200 case thực tế, deterministic checks + LLM-as-Judge, chặn Prompt Injection & lộ secret, OTel GenAI tracing, tối ưu tỷ lệ Cache HIT & routing model lớn/nhỏ.

---

## Cùng series & đọc thêm

- Bài thực chiến liên quan: [Giữ AI agent trung thực bằng Spec DAG, Glossary và MCP](/posts/keeping-ai-agents-honest-spec-dags-glossary-mcp) · Ôn trắc nghiệm tại [quiz.tuquet.com](https://quiz.tuquet.com/)
- [Database Engine: Cache, Pages, Read, Write và Cost](/posts/ban-do-giai-phau-database-engine)
- [Backend: Request, Concurrency, Queue và Reliability](/posts/ban-do-giai-phau-he-thong-backend)
- [Frontend & Browser Engine: Render, Event Loop, SSR và 60fps](/posts/ban-do-giai-phau-frontend-browser-engine)
- [Hạ tầng Linux, Docker và Kubernetes](/posts/ban-do-giai-phau-ha-tang-linux-docker-k8s)
