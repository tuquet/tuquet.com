---
title: "Killing Cloud Creep: Why We Dropped Remote Sync & OAuth for 100% Local-First"
date: 2026-12-10T10:00:00Z
lang: en
duration: 7min
type: blog
description: "Why removing remote auth, paid-tier flags, and cloud sync eliminated schema shims, blocking UI screens, and credential exposure in Operon."
---

Every developer tool starts simple. Then someone asks: "Can I see my profiles on another laptop?" Suddenly, a local browser tool grows an OAuth login flow, a remote Postgres database, background sync workers, and a subscription tier flag.

We built that two-plane architecture in Operon. Then we deleted the cloud runtime completely.

This decision did not come from theory. It came from operational pain across local reliability, schema drift, UI deadlocks, and security boundaries documented in Operon's architecture contracts (`CONSTRAINTS.md`, `SPEC-0102`, `SPEC-0201`, `SPEC-0203`).

---

## 1. The Pain: Four Ways Cloud Sync Broke a Local Tool

Running remote state beside local Chromium processes created friction on every layer:

1. **Compatibility shims masking schema drift:** Whenever a cloud table and local SQLite diverged, developers added fallback adapters and union types to paper over missing columns. Bugs surfaced days later during edge transitions instead of failing fast at startup.
2. **Blocking screens when offline:** The UI treated an unreachable gateway or missing remote session as a fatal state, locking normal tables behind full-screen waiting spinners.
3. **Token churn across restarts:** When a local gateway restarted and rotated its ephemeral token, open desktop windows got `401 Unauthorized` errors and dropped users back to login prompts.
4. **Trusting remote infrastructure with local secrets:** Antidetect browser operators store proxy credentials, session cookies, and account logins. Routing those payloads through a remote backend creates a permanent breach target for a feature most single-machine operators did not ask for.

---

## 2. Decision 1: Enforce One Local Root and Fail Fast (`SPEC-0102`)

We removed remote database fallbacks, OAuth callbacks, paid-tier workspace flags, and multi-tenant user tables from the runtime.

All state now lives under one machine root (`~/.operon/`):

```text
~/.operon/
├── bin/          # CLI binary (opn)
├── browser/      # Versioned Chromium runtimes & isolated profile folders
├── gateway/       # Loopback token & PID lock files
├── data/         # Local SQLite database (operon.sqlite)
├── logs/         # Local gateway and CI logs
└── system/       # Encrypted secrets store & local machine key
```

Two rules keep this storage layer predictable:

- **Single root ownership:** No scattered state in legacy folders or ungrouped temp directories (`Invariant S1`).
- **Fail-fast additive migrations (`SPEC-0102 BR-2`):** On startup, the gateway runs forward SQLite migrations for existing `workspaces`, `browser profiles`, `proxies`, and `tasks`. If a migration encounters invalid state or missing configuration, startup aborts with an explicit error instead of guessing defaults with shims (`Invariant S2`).

---

## 3. Decision 2: Encrypt Secrets at Rest With Atomic Writes (`Invariant Z1`)

Dropping the cloud backend does not mean storing passwords in plaintext SQLite columns or `.env` files.

Saved account secrets and inline proxy credentials follow strict local encryption rules (`SPEC-0102 BR-3`):

- Payloads encrypt with **AES-256-GCM** using a machine-local key before hitting `~/.operon/system/secrets.json`.
- Writes serialize behind an in-process mutex and persist using **write-to-temp + atomic rename** so a sudden power loss or crash never corrupts the secret file.
- Secret values never appear in HTTP error logs or gateway diagnostics.

---

## 4. Decision 3: One Gateway, Independent UI Lifecycles (`P1`, `P2`, `SPEC-0201`)

In early desktop prototypes, closing a window could leave orphan Chromium processes behind, or worse, send `SIGTERM` to a running gateway started by the CLI.

We split process ownership cleanly across `Invariant P1`, `P2`, and `P3`:

```mermaid
flowchart LR
    CLI["CLI (opn)"] -->|"HTTP + Bearer Token"| Guard["Loopback Auth Guard (127.0.0.1:8765)"]
    Console["Desktop / Web Console"] -->|"HTTP + Bearer Token"| Guard
    MCP["MCP Server (opn mcp)"] -->|"HTTP + Bearer Token"| Guard
    Guard --> Gateway["Single Local Gateway"]
    Gateway --> SQLite["SQLite (~/.operon/data)"]
    Gateway --> Secrets["AES-256-GCM Secrets"]
    Gateway --> Chromium["Isolated Chromium Sessions"]
```

- **Single gateway arbitration (`P1`):** Before spawning a gateway, CLI and UI clients call `GET /api/v1/health`. If one responds, they attach to it instead of binding a second instance.
- **Independent lifecycles (`P2`):** Reloading or closing the Desktop app cleans up only client state and never stops running browser sessions.
- **PID lock verification (`P3`):** Before terminating a stale PID lock, the gateway matches the target executable against the OS process list so it never kills an unrelated host process.
- **Zero-account loopback auth (`SPEC-0201`):** A single local identity (`local_operator`) authenticates via a rotated per-boot `gateway.token` (with restrictive OS file permissions) or revocable personal tokens (`opn_tok_*`). When the gateway restarts, Desktop and local dev consoles reload the rotated token automatically instead of interrupting the operator.

---

## 5. Decision 4: Never Block the Workbench Offline (`SPEC-0203`)

Removing remote state also forced us to fix how the UI behaves when the local gateway is stopped.

Instead of gating every route behind a blocking "Connecting to gateway..." overlay (`b932362b`), micro-apps (`@operon/browsers`, `@operon/tasks`, and siblings) render normal navigation and standard empty tables immediately (`SPEC-0203 BR-4`). Gateway health lives quietly in the status bar popover, and mutations fail with clear local errors until the service starts.

---

## Key Takeaways

| Pain Point | Architectural Decision | Source Contract |
| :--- | :--- | :--- |
| Schema drift & sync shims | Delete cloud sync; use additive local SQLite + fail-fast startup | `SPEC-0102`, `Invariant S2` |
| Credential exposure risk | Encrypt at rest with AES-256-GCM and atomic temp+rename writes | `Invariant Z1`, `SPEC-0102 BR-3` |
| UI closing active browser work | Decouple UI lifecycle from a single loopback gateway (`127.0.0.1:8765`) | `Invariant P1`, `Invariant P2` |
| Blocking startup spinners | Render normal views & empty tables offline; surface health in status bar | `SPEC-0203 BR-4` |

Local-first is simpler to reason about, faster to debug, and safer for sensitive browser data, provided you have the discipline to stop bolting remote sync back on.
