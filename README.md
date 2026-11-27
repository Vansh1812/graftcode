# GraftCode — AI Visual Code Splicer & Graftcode.com Integration Studio

> A production-grade visual code grafting workspace and architecture studio built to demonstrate and utilize the core tenets of **[graftcode.com](https://graftcode.com)**.

---

## 🚀 Overview

**GraftCode** eliminates traditional API boilerplate, REST/gRPC endpoint maintenance, and manual client SDK generation by implementing **Graftcode** principles:
- **Direct Service Contracts**: Write typed methods in your language of choice and invoke them directly across frontends and backends as local code.
- **Hypertube™ Binary Transport**: Zero-REST binary communication layer that processes calls with minimal latency and CPU overhead.
- **Automatic MCP (Model Context Protocol) Exposure**: Every backend service contract automatically exposes an MCP endpoint so autonomous reasoning modules can call methods natively.
- **Modular Graft Registry**: Install strongly-typed Grafts (`@graftcode/auth`, `@graftcode/db-pool`, `@graftcode/ai-gateway`) via regular package manager workflows.
- **Topology Switching**: Seamlessly switch between Monolith, Distributed Microservices, and Edge execution via configuration.

---

## 🛠️ Graftcode Features Integrated in This Project

1. **Hypertube™ Topology Switcher**:
   - Located in the **Hypertube** tab, developers can toggle between `monolith`, `distributed`, and `edge` execution modes to verify zero-rewrite architecture scaling.
2. **Interactive Graft Registry**:
   - Located in the **Graft Registry** tab, browse and install/uninstall official Graft packages (`@graftcode/auth`, `@graftcode/db-pool`, `@graftcode/ai-gateway`, `@graftcode/event-bus`).
3. **MCP Auto-Exposure**:
   - Located in the **MCP Agents** tab, inspect how backend service contracts automatically expose `tool://` endpoints for autonomous tool execution.
4. **Autonomous Code Splicer Studio**:
   - The workspace includes a fully interactive code Splicer studio with built-in sandbox execution and fallback handling for refactoring and grafting service contracts.

---

## 📦 Getting Started for Developers & Sponsors

### Prerequisites
- Node.js `18+` or `22+`
- npm or pnpm

### Installation

1. Clone the repository or open the project workspace.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server (runs Express + Vite middleware):
   ```bash
   npm run dev
   ```
5. Open your browser at `http://localhost:3000`.

---

## 📄 Proof for Sponsors

This project serves as a concrete, working implementation of Graftcode integration principles. It demonstrates:
- Elimination of REST/gRPC endpoints in favor of direct Graft service contracts.
- Hypertube binary protocol telemetry and topology configuration.
- Native Model Context Protocol tool generation for autonomous modules.
- Full IDE type safety and zero-boilerplate module integration.
