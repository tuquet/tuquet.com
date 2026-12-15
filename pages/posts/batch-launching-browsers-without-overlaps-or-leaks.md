---
title: "Batch-Launching 8 Chromium Profiles Without OOM Crashes, Window Overlaps, or IP Leaks"
date: 2026-12-12T10:00:00Z
lang: en
duration: 8min
type: blog
description: "How Operon enforces staggered RAM/CPU admission caps, single-flight driver downloads, fail-closed proxy forwarding, and DPI-safe window tiling across concurrent Chromium profiles."
---

Launching one patched Chromium window on a developer laptop is easy. Launching eight profiles at once across two monitors of different DPI scales exposes every edge case you did not plan for:

- Eight Chromium instances spike CPU and RAM together until the host swaps or OOM-kills active sessions.
- Window 7 spawns right on top of Window 0, hiding running tabs behind identical bounds.
- A user clicks the native OS `X` button to close a window, leaving the profile marked "Running" and its grid slot permanently occupied.
- A profile needs an uninstalled `browser driver`, leaving a half-downloaded zip or cryptic CLI instructions.
- An authenticated proxy triggers Chromium's native basic-auth popup, or silently falls back to the direct host IP when the proxy config breaks.

These exact failure modes shaped Operon's browser runtime contracts (`SPEC-0301`, `SPEC-0303`, `SPEC-0304`).

---

## 1. Decision 1: Staggered Admission & Host Capacity Caps (`SPEC-0303`, `SPEC-0304`)

Spawning eight Chromium process trees in the same millisecond creates a massive CPU and disk I/O burst.

We placed an explicit admission pipeline in front of every launch (`SPEC-0303 BR-2`, `SPEC-0304 BR-5`):

```mermaid
flowchart TD
    Req["Launch Request (Single or Batch)"] --> Lock{"Per-Profile Lock Active?"}
    Lock -- "Yes" --> Reuse["Return Running wsUrl (Idempotent)"]
    Lock -- "No" --> Driver{"Driver Installed?"}
    Driver -- "No" --> Download["Single-Flight Download Lock + Progress"]
    Download -- "Fail/Cancel" --> Clean["Delete Partial Archive, Keep Cookies"]
    Download -- "Ready" --> Cap
    Driver -- "Yes" --> Cap{"Under CPU/RAM & Stagger Caps?"}
    Cap -- "Exceeded" --> Reject["Abort (429 Too Many Requests)"]
    Cap -- "OK" --> Proxy{"Proxy Policy Check"}
    Proxy -- "Fail-Closed Invalid" --> Abort["Abort (409 Conflict)"]
    Proxy -- "Valid" --> Spawn["Spawn Forwarder + Tile in Grid"]
```

- **Idempotent double-click lock (`SPEC-0304 BR-5`):** Clicking **Launch** twice quickly locks on the profile ID and returns the existing running WebSocket (`wsUrl`) instead of spawning two browsers against the same `user-data-dir`.
- **Stagger delay and live host capacity (`SPEC-0303 BR-2`):** Launches serialize behind a configurable stagger delay, clamp renderer threads safely to logical host CPU cores, and verify free RAM headroom before starting. If host limits are exceeded, the gateway returns `429 Too Many Requests` instead of triggering an OS crash.
- **Batch resilience (`SPEC-0304 BR-5`):** During a batch launch, individual `Queued` profiles can be canceled without stopping profiles that already started, and any `429` or profile error leaves surviving sessions running while summarizing results (`Launched M of N profiles`).

---

## 2. Decision 2: Single-Flight Missing Driver Recovery (`SPEC-0304`)

Nothing stops first-time onboarding faster than clicking **Launch** and hitting a raw error telling the user to install a driver via terminal.

When a profile references a driver that is not installed yet (`SPEC-0304 BR-1` to `BR-3`):

1. The backend takes a **single-flight download lock** per driver version so launching five profiles on the same missing runtime triggers one shared background download, not five competing writes.
2. Admission slots (`maxConcurrentSessions`) are acquired only after the download finishes extracting.
3. If the download fails or the user clicks `Cancel`, the gateway removes partial archives cleanly without touching saved cookies or profile folders, and surfaces inline `Retry` and `Open Drivers` actions.

> **Honest implementation note (`SPEC-0304` `partial` status):** Single-flight locking, rollback cleanup, and background gateway downloads across navigation are live. Two UX gaps remain open in our own spec: console batch launches still dispatch sequentially (so queued rows display waiting state rather than live shared `Driver XX%` bars), and refreshing the browser console clears active progress state until a dedicated live-download query attaches to the gateway.

---

## 3. Decision 3: Local Proxy Forwarder & Fail-Closed Guards (`SPEC-0301`, `SPEC-0303`)

Chromium does not accept inline `user:pass` credentials reliably in `--proxy-server` flags for HTTP or SOCKS5 upstreams without showing modal auth dialogs.

Operon resolves proxies in strict priority order (per-launch override, inline profile `proxy`, then linked workspace `proxy pool` in `SPEC-0301 BR-4`) and routes authenticated upstreams through a lightweight localhost `proxy forwarder`. Chromium connects only to an unauthenticated local loop port while the Rust forwarder injects upstream credentials transparently, preventing auth popups and password leaks in command-line process lists.

When **Proxy Fail-Closed** is enabled (`SPEC-0303 BR-4`, `SPEC-0304 BR-6`):

- If an attached pool proxy is disabled, empty, or fails URI/forwarder initialization, launch aborts immediately with `409 Conflict` rather than leaking raw host IP traffic.
- One open gap noted in `SPEC-0304`: launch validates configuration and forwarder startup, not live upstream reachability prior to opening Chromium.

---

## 4. Decision 4: DPI-Safe Window Grid & Unified Stop Hygiene (`SPEC-0303`)

Tiling eight windows cleanly sounds trivial until you test Windows mixed-DPI displays (`100%` next to `150%`) with auto-hide taskbars and invisible window shadow borders.

- **Verified work areas (`SPEC-0303 BR-3`):** Operon stores saved monitor regions as the single source of truth, compensates for OS window frame insets, verifies actual window bounds right after resizing, and supports live **Tile Windows** reordering across `normal` or `minimized` windows without restarting sessions.
- **Unified cleanup (`SPEC-0303 BR-5`):** Whether a session ends via UI Stop, CLI `stop`, idle auto-stop timeout, or the user clicking the OS titlebar `X` close button, the same supervisor hook runs: it frees the grid slot, clears profile locks and optional volatile caches while preserving login cookies, auto-retiles remaining windows in `Auto-Fit` mode, and sets status back to `Stopped`.

---

## 5. Bonus Ergonomics: Per-Profile Drivers & Input Sync Auto-Yield (`SPEC-0301`)

Two smaller pains forced clean boundary rules in `SPEC-0301`:

- **Per-profile driver pinning (`BR-1`, `BR-2`):** Moving driver files into a global store (`~/.operon/browser/runtimes/`) while binding `runtimeVersion` per profile lets teams run `v142` and `v148` profiles side by side. Switching a profile's driver adapts supported form fields dynamically without erasing saved custom parameters, and deleting a driver in active use is blocked (`409 Conflict`).
- **Input sync auto-yield (`BR-10`):** Mirroring pointer clicks, scrolls, and typing from one leader session to follower sessions operates strictly inside **1 active tab per session**, with page-navigation mirroring off by default to stop double page loads. Higher-priority controls (tab switches, batch navigation, stealth audit, storage clear, evaluate, or stopping a session) automatically turn `input sync` off so manual automation never fights active mirroring.

Keeping eight browsers predictable is rarely about one clever Chromium flag. It is mostly admission discipline, atomic cleanup, and refusing to fail silently.
