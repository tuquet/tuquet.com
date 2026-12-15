---
title: "Keeping AI Coding Agents Honest: Spec DAGs, Anti-Slop Glossary Gates, and Single-Gateway MCP"
date: 2026-12-14T10:00:00Z
lang: en
duration: 6min
type: blog
description: "Why we built a single-ownership spec tree, an automated glossary CI gate, and single-gateway MCP routing to stop AI coding agents from drifting schemas, bloating docs, and spawning rogue browsers."
---

AI coding agents write code fast. Give an agent a large monorepo (Rust crates, SQLite migrations, a Vue/Tauri desktop shell, and an MCP server) and it will ship features in minutes.

It will also ship four subtle failures that compound silently until you stop them at the specification and CI level:

1. **Synonym drift masking schema drift:** One prompt names a concept `profile`, the next writes `account`, and the third adds a "compatibility shim" fallback field when an API key stops matching.
2. **Ornate AI prose hiding missing guarantees:** Docs fill up with "robust", "seamlessly", and "comprehensive", while nobody writes down what happens when a step returns `409 Conflict` or sits `Out-of-Scope`.
3. **Resurrecting deleted architecture:** Agents reading stale comments attempt to restore removed cloud sync flags unless every spec explicitly fences off what is forbidden.
4. **Rogue browsers and broken `stdio` framing:** An MCP tool spawns Chromium directly instead of going through the local gateway (bypassing RAM limits), or prints a debug line to `stdout`, corrupting JSON-RPC framing for the IDE host.

Those pains led directly to three guardrails in Operon (`SPEC-0100`, `SPEC-0402`, `SPEC-0501`, `GLOSSARY.json`).

---

## 1. Decision 1: Single-Ownership Spec DAG (`docs/specs/`)

When multiple specs overlap on the same lifecycle behavior (for example, profile CRUD vs launch admission vs stop cleanup), both humans and agents edit the wrong file or contradict each other.

We refactored Operon's product specifications (`120f8b7e`) into a strict dependency DAG from **Foundations (`01-`)** through **Delivery & Ops (`05-`)**:

```mermaid
flowchart LR
    S100["SPEC-0100 Conventions"] --> S102["SPEC-0102 Local Storage"]
    S102 --> S201["SPEC-0201 Local Auth"]
    S102 --> S203["SPEC-0203 Host Shell Kernel"]
    S203 --> S301["SPEC-0301 Browsers & Profiles"]
    S301 --> S303["SPEC-0303 Settings & Grid"]
    S301 --> S304["SPEC-0304 Launch Recovery"]
    S301 --> S402["SPEC-0402 MCP Server"]
```

Every spec obeys a strict contract (`docs/specs/README.md`):

- **Single ownership:** One behavior belongs to one spec (`SPEC-0301` owns profile/session lifecycle; `SPEC-0303` owns global settings, admission caps, and window grids; `SPEC-0304` owns missing-driver downloads and launch recovery).
- **Explicit fences:** Every document declares **In-Scope**, **Out-of-Scope**, and **Deferred** boundaries so agents do not re-implement removed remote auth or speculative automation engines.
- **No fake completion:** Incomplete rules stay visibly marked (`status: partial` with explicit `Gap:` notes in `SPEC-0304`) instead of pretending edge cases are finished.
- **Separation of concerns:** Sections 1 to 4 state **what** the system guarantees (`BR-1`, acceptance scenarios, error codes); Section 5 isolates **where** code lives and how CI verifies it.

---

## 2. Decision 2: Treat Terminology & Slop as a Failing CI Gate (`SPEC-0100`)

Asking an LLM nicely to "use consistent names and write concise English" fails under context pressure. Moving those rules into CI does not.

In Operon (`SPEC-0100`), `GLOSSARY.json` and `scripts/check-glossary.mjs` act as a hard pre-push gate (`node scripts/local-ci.mjs glossary`):

- **Canonical nouns:** `browser profile`, `browser session`, `browser driver`, `workspace`, `proxy pool`, `gateway`, `host shell`, `micro-app`. Introducing non-canonical synonyms fails the check with exact file and line numbers.
- **Simple English enforcement (`SPEC-0100 BR-2`):** Banned ornate slop words and vague marketing adjectives trigger immediate CI failures across UI English locales, specs, and docs.
- **No compatibility shims (`Invariant S2`):** Instead of hiding mismatched API payloads behind fallback chains, code fails fast on schema drift.

---

## 3. Decision 3: Route Every MCP Call Through the Single Gateway (`SPEC-0402`)

Giving an AI assistant browser automation tools via Model Context Protocol (`opn mcp`) is useful, right up until the MCP server spawns browsers behind the gateway's back or breaks its own wire protocol.

`SPEC-0402` enforces three hard rules on `opn mcp`:

1. **Strict `stdout` / `stderr` separation (`BR-3`):** In `stdio` JSON-RPC 2.0 mode, `stdout` belongs exclusively to protocol frames. Even one stray `println!` log breaks the host IDE parser, so all diagnostics go strictly to `stderr`.
2. **Single-gateway routing (`BR-1`):** Browser tools (`browser_launch`, `browser_stop`, `browser_tile`, `browser_navigate`, `browser_screenshot`, `browser_evaluate`, `browser_interact`) never spawn Chromium out-of-band. Every mutation routes through the active gateway HTTP API (`127.0.0.1:8765`), preserving PID locks, SQLite consistency, proxy forwarders, and host RAM/CPU admission limits across CLI, Console UI, and AI agents alike.
3. **Soft-delete default (`BR-2`):** When an AI assistant calls `browser_delete`, profiles move cleanly into `trash` rather than purging user-data directories immediately; permanent deletion requires passing `permanent: true` explicitly.

---

## 4. The Local Pre-Push Pipeline (`SPEC-0501`)

Rules only protect velocity when contributors can run them cheaply before pushing:

```bash
node scripts/local-ci.mjs all
```

Running `glossary`, `core` (`cargo fmt`, `clippy -D warnings`, `cargo test`), `console` (architecture circular checks, typechecks, lint, unit tests), and `docker` in one sequence catches drift locally while still fresh in context, instead of burning CI minutes after the fact.

---

Good tooling for AI-assisted engineering looks surprisingly similar to good tooling for distributed human teams: clear ownership per module, fail-fast contracts, one shared execution gateway, and automated gates that refuse vague wording before it lands on `main`.
