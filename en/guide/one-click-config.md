---
title: One-Click Config (CC-Switch Full Guide)
icon: shuffle
order: 2
---

# CC-Switch One-Click Setup & Complete Guide

> **Beginner-friendly all-in-one management** — Configure **QuickAPI** once in CC-Switch and centrally manage API switching, one-click CLI installation/updates, node speed tests, balance/quota queries, usage analytics, MCP servers, Skills, Prompts, and session history across **20+ AI tools** (Claude Code, Claude Desktop, Codex, Gemini CLI, Grok Build, Antigravity, OpenCode, OpenClaw, Hermes, Pi, MiniMax Code, Kimi Code, DeepSeek Harness, Oh My Pi, GitHub Copilot CLI, WorkBuddy, CodeBuddy CLI, ZCode, Qoder CLI, Step Code).

<MacosWindow title="💡 About This Guide" variant="tip">

Adapted from the [CC-Switch Official User Manual (v4.0)](https://github.com/farion1231/cc-switch/blob/main/docs/user-manual/zh/README.md). Since QuickAPI already aggregates mainstream LLMs, this guide **focuses exclusively on QuickAPI** (skipping other third-party providers) while walking step-by-step through **installation, interface basics, App Management, Usage & Quota Query, Usage Analytics, MCP, Skills, Prompts, Session Manager, Local Routing, and Troubleshooting**.

</MacosWindow>

---

## Step 1: Download & Install CC-Switch (All Platforms)

Always download CC-Switch **only** from official channels:
- Official download page: [https://ccswitch.io/download](https://ccswitch.io/download)
- GitHub Releases: [https://github.com/farion1231/cc-switch/releases](https://github.com/farion1231/cc-switch/releases)

| OS | Minimum Requirement | Architecture |
|----|---------------------|--------------|
| **Windows** | Windows 10 or later | x64 / ARM64 |
| **macOS** | macOS 12 (Monterey) or later | Apple Silicon (arm64) / Intel (x64) |
| **Linux** | glibc 2.35+ & WebKitGTK 4.1 (Ubuntu 22.04+, Debian 12+, newer Fedora) | x64 / ARM64 |

> 💡 CC-Switch itself does **not** require Node.js — install and launch it directly.

### Windows Installation

**Option 1: Installer (Recommended)**
1. Download `CC-Switch-v{version}-Windows.msi` (or `Windows-arm64.msi` for ARM laptops).
2. Double-click the `.msi` file and follow the wizard.
3. If you customize the install folder via **Change...**, the installer automatically appends a `CC Switch` subfolder.

::: warning ⚠️ Windows Tip: Double-clicking the `.msi` does nothing?
Windows may block downloaded `.msi` files:
1. **Right-click** the `.msi` file → **Properties**.
2. On the **General** tab, find **Security** at the bottom → check **Unblock** → click **OK**.
3. Double-click again to install normally.
:::

**Option 2: Portable (No Install)**
1. Download `CC-Switch-v{version}-Windows-Portable.zip`.
2. Extract to any folder without special characters.
3. Run `CC-Switch.exe`.

### macOS Installation

**Option 1: Homebrew (Recommended)**
```bash
# Install
brew install --cask cc-switch

# Upgrade later
brew upgrade --cask cc-switch
```

**Option 2: Manual Download**
1. Download `CC-Switch-v{version}-macOS.dmg` (Universal binary for Apple Silicon and Intel).
2. Open the DMG and drag `CC Switch.app` into **Applications**.
3. The app is Apple-signed and notarized — open directly.

### Linux Installation

- **Debian / Ubuntu**:
  ```bash
  sudo dpkg -i CC-Switch-v*-Linux-*.deb
  # If dependencies are missing:
  sudo apt-get install -f
  ```
- **Fedora / RPM**:
  ```bash
  sudo dnf install ./CC-Switch-v*-Linux-*.rpm
  ```
- **ArchLinux (AUR)**:
  ```bash
  paru -S cc-switch-bin
  # or: yay -S cc-switch-bin
  ```
- **AppImage**:
  ```bash
  chmod +x CC-Switch-v*-Linux-*.AppImage
  ./CC-Switch-v*-Linux-*.AppImage
  ```

> 💡 On headless Linux servers or older distros (below Ubuntu 22.04), use the [Full 21-Tool Manual Configuration Guide](./manual-config.md).

### Verify Installation

Launch CC-Switch and confirm:
1. The main window opens cleanly.
2. The CC-Switch icon appears in your system tray / menu bar.
3. The left sidebar displays your managed apps plus **Apps** and **Settings**.

<img src="../../public/images/one-click-config/cc-switch-main.png" alt="CC-Switch Main Interface" style="border-radius:8px;border:1px solid var(--border-color);" />

---

## Step 2: Interface Basics & Shortcuts

The main window has a **left sidebar** and a **right content panel**:

| Sidebar Section | What's Inside |
|-----------------|---------------|
| **App List** | Enabled AI tools (Claude Code, Codex, Gemini CLI, etc.). Click any app to open its provider page. |
| **Global Pages** | **MCP**, **Skills**, **Plugins**, **Prompts**, **Sessions**, **Auth Center**, **Usage Analytics** — shared across apps. |
| **Bottom** | **Apps** (install/upgrade CLIs and choose which apps to enable) and **Settings** (`Ctrl/Cmd + ,`). |

**Keyboard Shortcuts**:
- `Ctrl/Cmd + ,`: Open Settings
- `Ctrl/Cmd + F`: Search providers
- `Ctrl/Cmd + =` / `-` / `0`: Zoom in / out / reset 100%
- `Esc`: Close search or exit Settings

---

## Step 3: App Management (One-Click CLI Install & Updates)

Haven't installed Claude Code, Codex, Gemini CLI, or OpenCode yet? Install them directly inside CC-Switch!

<img src="../../public/images/manual-config/cc-switch-tool-list.png" alt="CC-Switch App List" style="border-radius:8px;border:1px solid var(--border-color);" />

### 1. Install or Upgrade Tools

1. Click **Apps** at the bottom of the left sidebar.
2. View each tool's **installed version** and **latest available version**.
3. Click **Install** next to any uninstalled tool:
   - CC-Switch shows all official install methods for your OS (`curl`, `Homebrew`, `npm`, `pnpm`, etc.) — click to install directly or copy the command.
   - **Desktop apps** (Claude Desktop, WorkBuddy, ZCode, Antigravity Desktop, OpenCode Desktop) provide official download links or install commands.
4. Click **Upgrade** whenever a new version badge appears.
5. If multiple copies of a CLI are installed, click **⋯ → Manage** to pick which binary CC-Switch uses or uninstall duplicates.

::: tip 💡 Slow npm Downloads in Mainland China?
Run once in your terminal:
```bash
npm config set registry https://registry.npmmirror.com

# Optional nvm mirror (macOS / Linux):
export NVM_NODEJS_ORG_MIRROR=https://npmmirror.com/mirrors/node
# Windows PowerShell:
$env:NVM_NODEJS_ORG_MIRROR="https://npmmirror.com/mirrors/node"
```
(Switch back to official registry anytime with `npm config set registry https://registry.npmjs.org`.)
:::

### 2. Enable / Disable / Hide Apps

- **Enable toggle**: Turning off an app removes it from the sidebar, tray, and MCP/Skills tables without deleting its existing data.
- **Hide from sidebar**: Click **⋯ → Hide in sidebar** on an app page to keep the sidebar clean while still syncing configs.
- **Tool not detected?**: Click **Retry** on that row or fully restart CC-Switch.

---

## Step 4: Connect QuickAPI

Select your target tool in the left sidebar, click **Add Provider** in the top-right corner, and enter your QuickAPI details:

<img src="../../public/images/one-click-config/cc-switch-config-form.png" alt="CC-Switch Configuration Form" style="border-radius:8px;border:1px solid var(--border-color);" />

| Field | Value | Beginner Notes |
|-------|-------|----------------|
| **Name** | `QuickAPI` | Any recognizable label |
| **API Key** | Your `sk-...` key | Copy from [QuickAPI Console](https://api.quickapi.store) → **API Keys** (no extra spaces) |
| **Base URL** | Match your tool type below | **⚠️ Different tools require different URL formats!** |
| **Model** | e.g., `gpt-4o-mini`, `claude-sonnet-4-6` | Copy exact Model ID from Console → **Model Square** |

### ⚠️ Which Base URL Format for Each Tool?

| Tool Group | QuickAPI URL | Tools |
|------------|--------------|-------|
| **Native (No `/v1`)** | `https://api.quickapi.store` | **Claude Code**, **Claude Desktop (Direct)**, **Gemini CLI** |
| **OpenAI-Compatible (`/v1`)** | `https://api.quickapi.store/v1` | **Codex**, **Grok Build**, **Antigravity**, **OpenCode**, **Hermes**, **Pi**, **MiniMax Code**, **Kimi Code**, **DeepSeek Harness**, **Oh My Pi**, **Copilot CLI**, **ZCode**, **Qoder CLI**, **Step Code**, **MIMODesktop**, **mimocode** |
| **Full Chat Endpoint** | `https://api.quickapi.store/v1/chat/completions` | **WorkBuddy**, **CodeBuddy CLI** |

### Applying Your Config (Two App Modes)

1. **Switch-style apps** (Claude Code, Claude Desktop, Codex, Gemini CLI, Grok Build, Antigravity):
   - Click the **Switch (▶)** button on the QuickAPI card until it shows **Active**.
   - **Claude Code** takes effect immediately; **Codex, Gemini CLI, Grok Build, Claude Desktop, and Antigravity Desktop** require a **full quit and restart**.
2. **Additive / Coexist apps** (OpenCode, OpenClaw, Hermes, Pi, MiniMax Code, Kimi Code, DeepSeek Harness, Oh My Pi, WorkBuddy, CodeBuddy CLI, ZCode, Qoder CLI, Step Code):
   - Click **Add / Enable** on the QuickAPI card to write it into the tool's config file, then pick the model inside the tool.

### Special Guide: Using QuickAPI in Claude Desktop

1. **One-click import**: If you already configured QuickAPI in Claude Code, open **Claude Desktop** in the sidebar and click **Import providers from Claude Code**.
2. **Two modes**:
   - **Direct mode**: Best for native Claude role IDs (`claude-sonnet-*` / `claude-opus-*` / `claude-haiku-*` / `claude-fable-*`) with `https://api.quickapi.store`.
   - **Model Mapping mode** (to use **DeepSeek / Kimi / GPT** inside Claude Desktop): Edit the QuickAPI card → switch mode to **Model Mapping** → map `Sonnet / Opus / Haiku` to your real QuickAPI model IDs → click the top **Route** tab → **Start Routing** → **fully quit and restart Claude Desktop**!
   > ⚠️ Keep CC-Switch running in the background while using Claude Desktop in Route mode.

---

## Step 5: Node Management & Auto Speed Test

Add all 4 QuickAPI nodes so CC-Switch can benchmark latency and pick the fastest route:

| Node Name | With `/v1` (Most Tools) | Root Domain (Claude/Gemini) | Best For |
|-----------|-------------------------|-----------------------------|----------|
| **Default (Recommended)** | `https://api.quickapi.store/v1` | `https://api.quickapi.store` | General / Alibaba Cloud ESA |
| **Beijing Node** | `https://api-bj.quickapi.store/v1` | `https://api-bj.quickapi.store` | North China |
| **Hong Kong Node** | `https://quickapi.lz-0315.com/v1` | `https://quickapi.lz-0315.com` | Overseas / HK |
| **IX Direct Link** | `https://api-bj.lz-0315.com/v1` | `https://api-bj.lz-0315.com` | IX backbone direct to Beijing |

1. Open **Node Management** and add the 4 nodes above (all starting with `https://`).
2. Click **🔄 Auto Speed Test** to select the lowest-latency node.
3. Enable **Auto Switch / Failover** to automatically switch nodes if one becomes unreachable.

<img src="../../public/images/one-click-config/cc-switch-speed-test.png" alt="CC-Switch Speed Test" style="border-radius:8px;border:1px solid var(--border-color);" />

---

## Step 6: Quota / Balance Query & Usage Analytics

### 1. Live Balance on the QuickAPI Card

<MacosWindow title="⚠️ Do Not Confuse: API Key ≠ Access Token!" variant="danger">

| Type | Where to Get | Purpose |
|------|--------------|---------|
| **API Key** (`sk-...`) | Console → **API Keys** | **Call AI models / chat** |
| **Access Token** | Console → **Personal Security Settings** | **Query QuickAPI balance in CC-Switch** |

</MacosWindow>

<img src="../../public/images/one-click-config/cc-switch-usage-query.png" alt="CC-Switch Usage Query" style="border-radius:8px;border:1px solid var(--border-color);" />

**Step-by-step setup**:
1. Hover over your QuickAPI card → click **More (⋯)** → **Configure Usage Query**.
2. Toggle **Enable Usage Query** ON at the top.
3. Choose the **NewAPI** preset template.
4. Fill in all **3 fields**:
   - **Base URL**: `https://api.quickapi.store` (no `/v1`)
   - **Access Token**: Generate & copy from Console → **Personal Security Settings**
   - **User ID**: Your numeric user ID from your Console profile
5. Keep **Auto-refresh interval** at **5 minutes** (set `0` to disable auto-refresh).
6. Click **Test Script** to confirm your USD balance returns properly, then click **Save**.

### 2. Global "Usage Analytics" Page (Works Even Without Local Routing!)

Click **Usage Analytics** in the left sidebar:
- **Dual data sources**: Automatically scans local session logs across **17 CLI tools** every 10 minutes even in Direct mode, plus detailed latency/TTFT/tok-per-sec logs when Local Routing is enabled.
- **Visualizations**: 53-week heatmap, bar/area trend charts, per-request logs, per-provider and per-model breakdowns.
- **Export**: Click the gear icon (**Usage Settings**) → **Export…** to export **Excel (`.xlsx`)** or **CSV (`.csv`)** locally (API keys and prompt text are never included).
- **Pricing**: Manage custom model pricing or auto-sync from `models.dev` / `modelinfo.dev` under **Usage Settings → Pricing**.

---

## Step 7: MCP Server Management (Configure Once, Share Across 18 Apps)

Click **MCP** in the left sidebar to open the global matrix (**rows = MCP servers, columns = apps**):

1. **Add an MCP server** via **Add MCP**:
   - **Built-in templates (easiest)**: `fetch` (`mcp-server-fetch`), `time` (`mcp-server-time`), `memory` (`@modelcontextprotocol/server-memory`), `sequential-thinking`, `context7` (`@upstash/context7-mcp`).
   - **Paste Config**: Paste any JSON or TOML `mcpServers` snippet to auto-fill the form.
   - **Manual**: Enter a no-space name and choose transport: `stdio` (e.g., `npx` or `uvx` + args), `HTTP`, or `SSE` (note: Pi, Antigravity, and DeepSeek Harness do not support SSE).
2. **Import existing MCPs**: Click **Import from Apps** to pull in MCP servers you previously configured manually.
3. **Enable per app**: Toggle switches in each app column (or click column headers for bulk enable/disable), click **Check Connectivity** to verify, and **restart your CLI tool**.

> 💡 Supports 18 apps (all managed apps except Claude Desktop and OpenClaw).

---

## Step 8: Skills Management (Reusable Agent Skills)

Click **Skills** in the left sidebar (**Installed**, **Repositories**, and **skills.sh** tabs):

1. **Discover & Install**: Browse preconfigured repos (`anthropics/skills`, `ComposioHQ/awesome-claude-skills`) or search [skills.sh](https://skills.sh) (enter 2+ characters and press Enter). Select target apps under **Install to**, then click **Install**.
2. **ZIP / Local Import**: Use **Add Skill → Install from ZIP** (containing `SKILL.md`) or **Import local skills**.
3. **Custom Repositories**: Click **⋯ → Manage Repositories** to add GitHub (`owner/repo`) or GitLab/Gitea `https://` repos (with read-only tokens for private repos).
4. **Update & Restore**: Click **Check Updates** (SHA-256 hash comparison) → **Update All**. Uninstalling automatically creates a backup in `~/.cc-switch/skill-backups/` — recover anytime via **⋯ → Restore from Backup**.
5. **Sync Method**: Configure symlink vs. copy under **⋯ → Storage & Sync** (default **Auto** uses symlinks/junctions with copy fallback; Antigravity uses copy by default for compatibility).

---

## Step 9: Prompts Management

Click **Prompts** in the left sidebar:
1. Select the target app in the top-left dropdown (shows the exact target file path, e.g. `~/.claude/CLAUDE.md`, `~/.codex/AGENTS.md`, `~/.gemini/GEMINI.md`, `~/.hermes/SOUL.md`, `~/.codebuddy/CODEBUDDY.md`).
2. Click **Add Prompt** (or **⋯ → Import current file** first so you don't lose existing instructions), write Markdown instructions, and save.
3. Click **Enable** (one active preset per app at a time).
4. Click **⋯ → Copy to other apps** to share the same prompt across tools.

---

## Step 10: Session Manager

Click **Sessions** in the left sidebar:
- Filter by any of the 19 supported apps, group by **Time** or **Project**, and search titles/paths (or enable **⋯ → Search message body** for full-text search).
- Click **Resume** to jump back into the conversation (macOS opens your preferred terminal in the original project directory; Windows/Linux copies the resume command to your clipboard).
- Open any session to switch between **All / Chat / File Changes** views or export to **Markdown**.

---

## Step 11: Local Routing & High Availability (Advanced)

Use **Direct mode** for everyday QuickAPI usage. Enable **Local Routing** (supported by Claude Code, Claude Desktop, Codex, Gemini CLI, Grok Build, Antigravity) when you need:
- **Protocol conversion** (e.g., Anthropic ↔ OpenAI ↔ Gemini)
- **Claude Desktop model mapping**
- **Hot switching without restarting CLIs** or **automatic failover queues**

Go to an app page → click the **Route** tab → click **Start Routing** → pick **QuickAPI** (default local port `127.0.0.1:15721`). Click **Back to Direct** anytime to restore direct config.

> 💡 **WSL2 users**: Set Listen Address to `0.0.0.0`, Connect Address to your Windows WSL interface IP, and allow port `15721` in Windows Firewall.

---

## Step 12: Backups, Migration & FAQ

- **Automatic First-Write Backup**: Before modifying any tool's config file for the first time, CC-Switch saves the original in `~/.cc-switch/backups/live-first-write/`.
- **Migration**: Go to **Settings → Data → Data Management → Export SQL Backup** to move all configs to a new machine.
- **Environment Variable Conflicts**: Old `OPENAI_BASE_URL` / `ANTHROPIC_BASE_URL` exports in your shell profile (`~/.zshrc`, `~/.bashrc`, or Windows Environment Variables) can override CC-Switch. Remove them and restart your terminal if switches don't take effect.

### FAQ
- **Usage Query failing?** Verify: ① Preset = **NewAPI**, ② Token = **Access Token** (from Personal Security Settings, not `sk-...`), ③ **User ID** filled in, ④ Base URL = `https://api.quickapi.store` (no `/v1`).
- **Config change not taking effect?** Fully restart Codex, Gemini CLI, Grok Build, Claude Desktop, or Antigravity Desktop after switching.
- **Need manual setup instead?** See the [Full 21-Tool Manual Configuration Guide](./manual-config.md).
