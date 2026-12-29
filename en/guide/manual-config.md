---
title: Manual Config (All 21 Tools)
icon: file-gear
order: 3
---

# Full Manual Configuration Guide (21 Popular Tools — Step-by-Step)

> For headless Linux servers, environments where CC-Switch cannot be installed, or anyone who prefers editing configs directly. **On Windows or macOS, we strongly recommend [CC-Switch One-Click Config](./one-click-config.md) first** so you don't have to edit files by hand.

---

## ⚡ Quick Lookup: URL Format & Config File for All 21 Tools

90% of beginner errors come from **omitting `/v1`**, **adding `/v1` where it shouldn't be**, or **omitting `/chat/completions` in WorkBuddy / CodeBuddy**. Find your tool here and click to jump straight to its full instructions:

| Group | Tool | QuickAPI URL to Enter | Config File Path |
|-------|------|-----------------------|------------------|
| Flagship / Official | [Claude Code](#_1-claude-code) | `https://api.quickapi.store` (**⚠️ NO `/v1`**) | `~/.claude/settings.json` |
| Flagship / Official | [Claude Desktop](#_2-claude-desktop) | `https://api.quickapi.store` (Dev Mode or CC-Switch) | Desktop 3P Profile |
| Flagship / Official | [Codex](#_3-codex) | `https://api.quickapi.store/v1` (**with `/v1`**) | `~/.codex/config.toml` |
| Flagship / Official | [Gemini CLI](#_4-gemini-cli) | `https://api.quickapi.store` (**⚠️ NO `/v1` or `/v1beta`**) | `~/.gemini/.env` |
| Flagship / Official | [Grok Build](#_5-grok-build) | `https://api.quickapi.store/v1` (**with `/v1`**) | `~/.grok/config.toml` |
| Flagship / Official | [Antigravity](#_6-antigravity) | `https://api.quickapi.store/v1` (**with `/v1`**) | `~/.gemini/config/config.json` |
| Open-Source / Agents | [OpenCode](#_7-opencode) | `https://api.quickapi.store/v1` (**with `/v1`**) | `~/.config/opencode/opencode.json` |
| Open-Source / Agents | [Hermes](#_8-hermes) | `https://api.quickapi.store/v1` (**with `/v1`**) | `~/.hermes/config.yaml` |
| Open-Source / Agents | [Pi](#_9-pi) | `https://api.quickapi.store/v1` (**with `/v1`**) | `~/.pi/agent/models.json` |
| Open-Source / Agents | [MiniMax Code](#_10-minimax-code) | `https://api.quickapi.store/v1` (**with `/v1`**) | `~/.minimax/config.yaml` |
| Open-Source / Agents | [Kimi Code](#_11-kimi-code) | `https://api.quickapi.store/v1` (**with `/v1`**) | `~/.kimi-code/config.toml` |
| Open-Source / Agents | [DeepSeek Harness](#_12-deepseek-harness) | `https://api.quickapi.store/v1` (**with `/v1`**) | `~/.dsh/profiles/web/cordis.patch.yml` |
| Open-Source / Agents | [Oh My Pi](#_13-oh-my-pi) | `https://api.quickapi.store/v1` (**with `/v1`**) | `~/.omp/agent/models.yml` |
| Open-Source / Agents | [GitHub Copilot CLI](#_14-github-copilot-cli) | `https://api.quickapi.store/v1` (**with `/v1`**) | `~/.copilot/providers.json` or env vars |
| Desktop / CLI (CN) | [WorkBuddy](#_15-workbuddy) | `https://api.quickapi.store/v1/chat/completions` (**⚠️ FULL URL**) | `~/.workbuddy/models.json` |
| Desktop / CLI (CN) | [CodeBuddy CLI](#_16-codebuddy-cli) | `https://api.quickapi.store/v1/chat/completions` (**⚠️ FULL URL**) | `~/.codebuddy/models.json` |
| Desktop / CLI (CN) | [ZCode](#_17-zcode) | `https://api.quickapi.store/v1` (**with `/v1`**) | `~/.zcode/v2/provider_config.json` |
| Desktop / CLI (CN) | [Qoder CLI](#_18-qoder-cli) | `https://api.quickapi.store/v1` (**with `/v1`**) | `~/.qoder/settings.json` (CN: `~/.qoder-cn/`) |
| Desktop / CLI (CN) | [Step Code](#_19-step-code) | `https://api.quickapi.store/v1` (**with `/v1`**) | `~/.stepcode/models.json` + `config.toml` |
| Desktop / CLI (CN) | [MIMODesktop](#_20-mimodesktop) | `https://api.quickapi.store/v1` (**with `/v1`**) | Desktop Settings UI |
| Desktop / CLI (CN) | [mimocode](#_21-mimocode) | `https://api.quickapi.store/v1` (**with `/v1`**) | Env vars / `config.json` |

---

## Prerequisites: 4 Things Beginners Should Know First

### 1. What is `~` and How Do I Create Hidden Config Files?

- **`~` means your Home Directory**:
  - **Windows**: `C:\Users\<YourUsername>\` (type `%USERPROFILE%` in File Explorer's address bar and press Enter).
  - **macOS**: `/Users/<YourUsername>/` (press `Cmd + Shift + .` in Finder to reveal hidden `.` folders).
  - **Linux**: `/home/<YourUsername>/` (`/root/` for root).
- **If the folder or file doesn't exist yet**, run one of these commands to create and open it:
  - **Windows PowerShell** (example for `~/.claude/settings.json`):
    ```powershell
    New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\.claude" | Out-Null
    notepad "$env:USERPROFILE\.claude\settings.json"
    ```
  - **macOS / Linux**:
    ```bash
    mkdir -p ~/.claude
    nano ~/.claude/settings.json
    ```
- **JSON Tips**: No trailing commas, no `//` comments, save as UTF-8 (in Windows Notepad, pick **All Files** so it doesn't accidentally save as `.json.txt`).

### 2. Get Your QuickAPI API Key

1. Open [https://api.quickapi.store](https://api.quickapi.store), log in, and top up if needed.
2. Go to **API Keys**, create a key, and copy it (`sk-...`).
3. Replace `YOUR_API_KEY` in all examples below with your `sk-...` key (no extra spaces; do **not** use the Access Token from Personal Security Settings).

### 3. Install Node.js (Required for CLI Tools; Desktop App Users Can Skip)

Most CLI tools require **Node.js v18+** (latest LTS recommended, e.g., Node 22+).

<TuiGuiTabs tuiLabel="macOS / Linux (nvm)" guiLabel="Windows (nvm / installer)">
<template #tui>

<MacosWindow title="Terminal — Install nvm & Node.js">

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
# Restart terminal, then install LTS:
nvm install --lts
node -v && npm -v
```

</MacosWindow>

</template>
<template #gui>

Press `Win + X` → **Terminal / PowerShell**:

<MacosWindow title="PowerShell — Install Node.js">

```powershell
# Option A: nvm-windows via winget
winget install CoreyButler.NVMforWindows
# Restart PowerShell, then:
nvm install lts
nvm use lts

# Option B: Download the LTS .msi installer from https://nodejs.org (easiest)

node -v; npm -v
```

</MacosWindow>

</template>
</TuiGuiTabs>

If you are in mainland China, speed up npm installs with the npmmirror registry:
```bash
npm config set registry https://registry.npmmirror.com
# Restore official registry anytime:
# npm config set registry https://registry.npmjs.org
```

<img src="../../public/images/manual-config/npm-install-success.png" alt="npm install success" style="border-radius:8px;border:1px solid var(--border-color);" />

### 4. TUI (CLI) vs. APP (Desktop)

| Type | Interface | Install Method | Best For |
|------|-----------|----------------|----------|
| **TUI / CLI** | Runs inside PowerShell / Terminal | `npm install -g` or install script | Developers, Linux, WSL, remote servers |
| **APP / Desktop** | Graphical window with Settings UI | Official `.exe` / `.dmg` installer | Beginners, everyday local desktop use |

---

## 1. Flagship / Official Tools (6)

### 1. Claude Code

> ⚠️ **Critical**: Do **NOT** add `/v1` to `ANTHROPIC_BASE_URL`! Use `https://api.quickapi.store` — Claude Code automatically appends `/v1/messages`.

**Step 1: Install**
```bash
# macOS / Linux (official script)
curl -fsSL https://claude.ai/install.sh | bash

# Or npm (all platforms, requires Node.js 22+)
npm install -g @anthropic-ai/claude-code
```

**Step 2: Configure (`~/.claude/settings.json` — recommended & persistent)**
```json
{
  "env": {
    "ANTHROPIC_BASE_URL": "https://api.quickapi.store",
    "ANTHROPIC_AUTH_TOKEN": "YOUR_API_KEY"
  }
}
```
*(Or set temporary environment variables: `export ANTHROPIC_BASE_URL="https://api.quickapi.store"` and `export ANTHROPIC_AUTH_TOKEN="YOUR_API_KEY"`.)*

**Step 3: Launch & Verify**
```bash
claude
```
<img src="../../public/images/manual-config/claude-tui-running.png" alt="Claude Code TUI" style="border-radius:8px;border:1px solid var(--border-color);" />

---

### 2. Claude Desktop

> ⚠️ **Note**: Claude Desktop ignores shell environment variables like `ANTHROPIC_BASE_URL`.

- **Option 1 (Recommended): Use CC-Switch** — Follow [CC-Switch → Claude Desktop Guide](./one-click-config.md#special-guide-using-quickapi-in-claude-desktop). Use **Direct mode** for native Claude role IDs, or **Model Mapping + Route mode** to run DeepSeek/Kimi/GPT models inside Claude Desktop. Always **fully quit and restart** Claude Desktop after switching.
- **Option 2 (Built-in Developer Mode)**:
  1. Open Claude Desktop → **Help** → **Troubleshooting** → **Enable Developer Mode**.
  2. Click **Developer** → **Configure Third-Party Inference**.
  3. Enter `https://api.quickapi.store` (no `/v1`) and `YOUR_API_KEY`, save, and fully restart Claude Desktop.

---

### 3. Codex

> ✅ Codex **requires `/v1`**: `https://api.quickapi.store/v1`.

<TuiGuiTabs tuiLabel="TUI CLI (Recommended)" guiLabel="Desktop App">
<template #tui>

**Step 1: Install**
```bash
npm install -g @openai/codex
# macOS alternative: brew install --cask codex
```

**Step 2: Edit `~/.codex/config.toml`** (Windows: `%USERPROFILE%\.codex\config.toml`)
```toml
model_provider = "quickapi"
model = "gpt-5.4"

[model_providers.quickapi]
name = "QuickAPI"
base_url = "https://api.quickapi.store/v1"
wire_api = "responses"
experimental_bearer_token = "YOUR_API_KEY"
```

**Step 3: Launch**
```bash
codex
```
<img src="../../public/images/manual-config/codex-tui-running.png" alt="Codex TUI" style="border-radius:8px;border:1px solid var(--border-color);" />

</template>
<template #gui>

1. Open Codex Desktop → **Settings** → **API Configuration / Custom Endpoint**.
2. Set Base URL to `https://api.quickapi.store/v1` and API Key to `YOUR_API_KEY`.
3. Save and fully restart.

</template>
</TuiGuiTabs>

---

### 4. Gemini CLI

> ⚠️ **Critical**: Do **NOT** add `/v1` or `/v1beta`! Gemini CLI appends its own path automatically. Use `https://api.quickapi.store`.

**Step 1: Install**
```bash
npm install -g @google/gemini-cli
```

**Step 2: Create `~/.gemini/.env`** (Windows: `%USERPROFILE%\.gemini\.env`)
```bash
GOOGLE_GEMINI_BASE_URL=https://api.quickapi.store
GEMINI_API_KEY=YOUR_API_KEY
GEMINI_MODEL=gemini-3.1-pro
```

**Step 3: Launch**
```bash
gemini
```
Choose **Use Gemini API Key** if prompted on first launch.

---

### 5. Grok Build

> ✅ Grok Build (Desktop = former Cursor) **requires `/v1`**, without `/chat/completions`.

<TuiGuiTabs tuiLabel="Grok Build CLI" guiLabel="Grok Build Desktop (Cursor)">
<template #tui>

**Step 1: Install**
```bash
curl -fsSL https://x.ai/cli/install.sh | bash
# or: npm install -g @xai-official/grok
```

**Step 2: Edit `~/.grok/config.toml`**
```toml
[models]
default = "quickapi-default"

[model.quickapi-default]
model = "gpt-5.4"
name = "QuickAPI"
base_url = "https://api.quickapi.store/v1"
env_key = "QUICKAPI_API_KEY"
```

**Step 3: Export Key & Launch**
```bash
export QUICKAPI_API_KEY="YOUR_API_KEY"
grok
```

</template>
<template #gui>

1. Open **Grok Build Desktop** → **Settings** → **Models** → **API Keys**.
2. Enable **Override OpenAI Base URL**.
3. Enter `https://api.quickapi.store/v1` (with `/v1`, no `/chat/completions`) and `YOUR_API_KEY`.
4. Add your desired Model IDs from Model Square and click **Verify**.

</template>
</TuiGuiTabs>

---

### 6. Antigravity

> 💡 Antigravity CLI and Desktop share `~/.gemini/config/config.json`.

1. **Install CLI** (macOS / Linux): `curl -fsSL https://antigravity.google/cli/install.sh | bash` (or download the desktop app).
2. **Recommended**: Configure QuickAPI via [CC-Switch](./one-click-config.md) → **Antigravity** (writes `gateway` and `models` cleanly without touching `plugins`).
3. **Manual / UI**: In Custom Provider / Enterprise Gateway settings, select **OpenAI Compatible**, set Base URL to `https://api.quickapi.store/v1`, paste `YOUR_API_KEY`, and add exact Model IDs. **Fully restart Antigravity Desktop** after changes.

---

## 2. Open-Source & Popular Agents / CLIs (8)

### 7. OpenCode

**Step 1: Install**
```bash
curl -fsSL https://opencode.ai/v2/install | bash
# or: npm install -g @opencode/cli
```

**Step 2: Edit `~/.config/opencode/opencode.json`**
```json
{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "quickapi": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "QuickAPI",
      "options": {
        "baseURL": "https://api.quickapi.store/v1",
        "apiKey": "YOUR_API_KEY"
      },
      "models": {
        "gpt-4o-mini": { "name": "GPT-4o Mini" }
      }
    }
  }
}
```
Run `opencode` to start.

<img src="../../public/images/manual-config/opencode-tui-running.png" alt="OpenCode TUI" style="border-radius:8px;border:1px solid var(--border-color);" />

---

### 8. Hermes

**Step 1: Install**
```bash
curl -fsSL https://raw.githubusercontent.com/NousResearch/hermes-agent/main/scripts/install.sh | bash
```

**Step 2: Configure `~/.hermes/.env` and `~/.hermes/config.yaml`** (Windows: `%LOCALAPPDATA%\hermes\`)
```bash
# ~/.hermes/.env
QUICKAPI_API_KEY=YOUR_API_KEY
```
```yaml
# ~/.hermes/config.yaml
model:
  provider: quickapi
  default: gpt-4o-mini

custom_providers:
  quickapi:
    name: "QuickAPI"
    base_url: "https://api.quickapi.store/v1"
    api_key_env: "QUICKAPI_API_KEY"
```
Run `hermes` to verify.

---

### 9. Pi

**Step 1: Install**
```bash
npm install -g @earendil-works/pi-coding-agent
```

**Step 2: Edit `~/.pi/agent/models.json`** (Windows: `%USERPROFILE%\.pi\agent\models.json`)
```json
{
  "providers": {
    "quickapi": {
      "baseUrl": "https://api.quickapi.store/v1",
      "api": "openai-completions",
      "apiKey": "YOUR_API_KEY",
      "models": [
        { "id": "gpt-4o-mini", "name": "GPT-4o Mini" }
      ]
    }
  }
}
```
Run `pi` and type `/model` to select `quickapi / gpt-4o-mini`.

---

### 10. MiniMax Code

**Step 1: Install**
```bash
curl -fsSL https://filecdn.minimax.chat/public/install.sh | bash
# or: npm install -g @minimax-ai/code
```

**Step 2: Add QuickAPI via CLI (Recommended)**
```bash
mcode provider add \
  --name "QuickAPI" \
  --base-url "https://api.quickapi.store/v1" \
  --api-format openai-completions \
  --model "gpt-4o-mini" \
  --use
```
Paste your `YOUR_API_KEY` when prompted (automatically writes `~/.minimax/config.yaml`). Desktop UI: **Settings → Usage & model → Custom model**.

---

### 11. Kimi Code

**Step 1: Install**
```bash
curl -fsSL https://code.kimi.com/kimi-code/install.sh | bash
# or: npm install -g @moonshot-ai/kimi-code
```

**Step 2: Edit `~/.kimi-code/config.toml`**
```toml
default_model = "quickapi-default"

[providers.quickapi]
type = "openai"
base_url = "https://api.quickapi.store/v1"
api_key = "YOUR_API_KEY"

[models.quickapi-default]
provider = "quickapi"
model = "gpt-4o-mini"
max_context_size = 131072
```
Run `kimi-code` to start.

---

### 12. DeepSeek Harness

**Step 1: Install**
```bash
npm install -g @deepseek-ai/dsh
```

**Step 2: Configure**
- **Web UI (Easiest)**: **Settings → Models → Add model provider → Custom Models API** → **OpenAI Chat**, Base URL `https://api.quickapi.store/v1`, paste `YOUR_API_KEY`.
- **Config File (`~/.dsh/profiles/web/cordis.patch.yml` & `desktop/cordis.patch.yml`)**:
```yaml
config:
  providers:
    quickapi:
      displayName: "QuickAPI"
      base_url: "https://api.quickapi.store/v1"
      apiProtocol: "openai-chat"
      apiKeyEnv: "QUICKAPI_API_KEY"
```
Export `QUICKAPI_API_KEY="YOUR_API_KEY"` in your shell.

---

### 13. Oh My Pi

**Step 1: Install**
```bash
curl -fsSL https://omp.sh/install | sh
```

**Step 2: Edit `~/.omp/agent/models.yml`**
```yaml
providers:
  quickapi:
    baseUrl: https://api.quickapi.store/v1
    api: openai-completions
    apiKey: YOUR_API_KEY
    models:
      - id: gpt-4o-mini
        contextWindow: 128000
      - id: deepseek-v4-pro
        contextWindow: 128000
```

**Step 3: Set default in `~/.omp/agent/config.yml`**
```yaml
modelRoles:
  default: quickapi/gpt-4o-mini
```
Run `omp` to start.

---

### 14. GitHub Copilot CLI

**Step 1: Install**
```bash
npm install -g @github/copilot
```

**Step 2: Configure BYOK / Offline Mode**
```bash
# macOS / Linux
export COPILOT_OFFLINE=true
export COPILOT_MODEL="gpt-4o-mini"
export COPILOT_PROVIDER_TYPE="openai"
export COPILOT_PROVIDER_BASE_URL="https://api.quickapi.store/v1"
export COPILOT_PROVIDER_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:COPILOT_OFFLINE="true"
$env:COPILOT_MODEL="gpt-4o-mini"
$env:COPILOT_PROVIDER_TYPE="openai"
$env:COPILOT_PROVIDER_BASE_URL="https://api.quickapi.store/v1"
$env:COPILOT_PROVIDER_API_KEY="YOUR_API_KEY"
```
*(For persistent multi-model config in `~/.copilot/providers.json`, use [CC-Switch](./one-click-config.md) since Copilot validates the schema strictly.)*

---

## 3. Desktop & CLI Tools (CN Ecosystem, 7)

### 15. WorkBuddy

::: danger ⚠️ Critical: Full Chat Completions URL Required!
Do **NOT** enter `https://api.quickapi.store` or `.../v1`!
You **must** enter the full protocol URL: **`https://api.quickapi.store/v1/chat/completions`**.
:::

- **Option 1 (Desktop UI — Recommended)**:
  1. Open WorkBuddy → bottom-left **Account icon** → **Settings → Model → Custom models** → **Add custom model**.
  2. Protocol: **OpenAI Chat Compatible**.
  3. URL: `https://api.quickapi.store/v1/chat/completions`
  4. API Key: `YOUR_API_KEY` (`sk-...`), Model ID: exact ID from Model Square.
  5. Save and select the model at the top of your chat window.
- **Option 2 (Config File `~/.workbuddy/models.json`, international: `~/.workbuddy-ai/models.json`)**:
```json
{
  "models": [
    {
      "id": "gpt-4o-mini",
      "name": "QuickAPI GPT-4o Mini",
      "vendor": "QuickAPI",
      "apiKey": "YOUR_API_KEY",
      "url": "https://api.quickapi.store/v1/chat/completions",
      "maxInputTokens": 128000,
      "maxOutputTokens": 8192,
      "supportsToolCall": true,
      "supportsImages": true
    }
  ],
  "availableModels": ["gpt-4o-mini"]
}
```

---

### 16. CodeBuddy CLI

::: danger ⚠️ Full URL & Strict JSON Required!
1. `url` must end with **`/v1/chat/completions`**.
2. `models.json` must be strict JSON with **no comments** and no trailing commas, or CodeBuddy ignores the entire file.
:::

**Step 1: Install**
```bash
npm install -g @tencent-ai/codebuddy-code
```

**Step 2: Edit `~/.codebuddy/models.json`** (Windows: `%USERPROFILE%\.codebuddy\models.json`)
```json
{
  "models": [
    {
      "id": "gpt-4o-mini",
      "name": "QuickAPI GPT-4o Mini",
      "vendor": "QuickAPI",
      "apiKey": "YOUR_API_KEY",
      "url": "https://api.quickapi.store/v1/chat/completions",
      "maxInputTokens": 128000,
      "maxOutputTokens": 8192,
      "supportsToolCall": true,
      "supportsImages": true
    }
  ],
  "availableModels": ["gpt-4o-mini"]
}
```
Run `codebuddy` and choose `QuickAPI GPT-4o Mini`.

---

### 17. ZCode

> ⚠️ ZCode strictly validates `~/.zcode/v2/provider_config.json` (any unknown key rejects the whole layer). Configure via UI or [CC-Switch](./one-click-config.md).

1. Open **ZCode** → **Model Settings / Manage models** → **Add Provider**.
2. Format: `openai-chat-completions`.
3. Base URL: `https://api.quickapi.store/v1` (**with `/v1`**).
4. Paste `YOUR_API_KEY` and add your exact Model ID, then save.

---

### 18. Qoder CLI

**Step 1: Install**
```bash
# International
curl -fsSL https://qoder.com/install | bash

# China Mainland
curl -fsSL https://static.qoder.com.cn/qoder-cli-cn/install.sh | bash
```

**Step 2: Interactive Wizard (Recommended)**
1. Run `qoder` in your terminal.
2. Type `/model` → switch to the **Custom** tab → **Add custom model**.
3. Choose **OpenAI-compatible**, Base URL `https://api.quickapi.store/v1`, paste `YOUR_API_KEY`, and enter your Model ID.

*(Config file location: `~/.qoder/settings.json` or CN `~/.qoder-cn/settings.json`.)*

---

### 19. Step Code

> ⚠️ `step` is a reserved built-in provider ID — name your custom provider `quickapi`.

**Step 1: Install**
```bash
curl -fsSL https://static-openapi.stepfun.com/stepcode/install.sh | bash
```

**Step 2: Edit `~/.stepcode/models.json`**
```json
{
  "providers": {
    "quickapi": {
      "baseUrl": "https://api.quickapi.store/v1",
      "api": "openai-completions",
      "apiKey": "YOUR_API_KEY",
      "models": [
        { "id": "gpt-4o-mini", "name": "GPT-4o Mini" }
      ]
    }
  }
}
```

**Step 3: Set default in `~/.stepcode/config.toml`**
```toml
defaultProvider = "quickapi"
defaultModel = "gpt-4o-mini"
```

---

### 20. MIMODesktop

1. Open **MIMODesktop** → **Settings → Model Provider / Custom Model**.
2. Select **OpenAI Compatible**.
3. Enter Base URL `https://api.quickapi.store/v1` (**with `/v1`**), paste `YOUR_API_KEY`, and add exact Model IDs from Model Square.
4. Save / Test connection and select the model in chat.

---

### 21. mimocode

::: warning ⚠️ Platform-Specific Install (Windows Users Must Include the Windows Package!)
| Platform | Install Command |
|----------|-----------------|
| **Windows** | `npm install -g @mimo-ai/cli @mimo-ai/mimocode-windows-x64` |
| **GNU/Linux** | `npm install -g @mimo-ai/cli` |
| **macOS** | `npm install -g @mimo-ai/cli` |
| **Unix** | Contact `quickapi@lz-0315.com` for support. |
:::

```bash
# macOS / Linux
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"
```

Or in `config.json`:
```json
{
  "api_base": "https://api.quickapi.store/v1",
  "api_key": "YOUR_API_KEY",
  "model": "gpt-4o-mini"
}
```

---

## 4. VSCode Extensions & OpenClaw

### VSCode Extensions

Press `Ctrl/Cmd + Shift + P` → `Preferences: Open User Settings (JSON)` and add your extension's block (all include `/v1`):

<CodeTabs :tabs="['Continue', 'Roocode', 'Codium', 'Copilot (OpenAI Compatible)']">
<template #tab-0>

```json
{
  "continue.openAiUrl": "https://api.quickapi.store/v1",
  "continue.apiKey": "YOUR_API_KEY",
  "continue.model": "gpt-4o-mini"
}
```

</template>
<template #tab-1>

```json
{
  "roocode.apiBaseUrl": "https://api.quickapi.store/v1",
  "roocode.apiKey": "YOUR_API_KEY",
  "roocode.model": "gpt-4o-mini"
}
```

</template>
<template #tab-2>

```json
{
  "codium.apiBaseUrl": "https://api.quickapi.store/v1",
  "codium.apiKey": "YOUR_API_KEY"
}
```

</template>
<template #tab-3>

```json
{
  "copilot.openai.apiBaseUrl": "https://api.quickapi.store/v1",
  "copilot.openai.apiKey": "YOUR_API_KEY",
  "copilot.openai.model": "gpt-4o-mini"
}
```

</template>
</CodeTabs>

### OpenClaw

1. Install: `npm install -g openclaw` (Node.js 24.16+ or 26.1+).
2. Edit `~/.openclaw/openclaw.json` (JSON5):
```json5
{
  models: {
    mode: "merge",
    providers: {
      "quickapi": {
        baseUrl: "https://api.quickapi.store/v1",
        apiKey: "YOUR_API_KEY",
        api: "openai-completions",
        models: [{ id: "gpt-4o-mini", name: "GPT-4o Mini" }]
      }
    }
  },
  agents: {
    defaults: { model: { primary: "quickapi/gpt-4o-mini" } }
  }
}
```

---

## 5. Access Token & Access Nodes

Balance queries require an **Access Token** from Console → **Personal Security Settings** (not your API Key):

<img src="../../public/images/quickstart/personal-profile-page.png" alt="Personal Profile" style="border-radius:8px;border:1px solid var(--border-color);" />

| Node | No `/v1` (Claude/Gemini) | With `/v1` (Most Tools) | Full Chat URL (WorkBuddy/CodeBuddy) | Best For |
|------|--------------------------|-------------------------|-------------------------------------|----------|
| Direct to ESA (**Default**) | `https://api.quickapi.store` | `https://api.quickapi.store/v1` | `https://api.quickapi.store/v1/chat/completions` | General |
| Beijing → ESA | `https://api-bj.quickapi.store` | `https://api-bj.quickapi.store/v1` | `https://api-bj.quickapi.store/v1/chat/completions` | North China |
| Hong Kong Tunnel | `https://quickapi.lz-0315.com` | `https://quickapi.lz-0315.com/v1` | `https://quickapi.lz-0315.com/v1/chat/completions` | Overseas |
| IX Direct Link | `https://api-bj.lz-0315.com` | `https://api-bj.lz-0315.com/v1` | `https://api-bj.lz-0315.com/v1/chat/completions` | IX direct to Beijing |

---

## 6. Verify Your Setup

```bash
curl https://api.quickapi.store/v1/models \
  -H "Authorization: Bearer YOUR_API_KEY"
```

<img src="../../public/images/manual-config/curl-test-output.png" alt="curl test output" style="border-radius:8px;border:1px solid var(--border-color);" />

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://api.quickapi.store/v1",
    api_key="YOUR_API_KEY"
)

response = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[{"role": "user", "content": "Hello"}]
)
print(response.choices[0].message.content)
```

---

## FAQ

- **`404` error?** Check the Quick Lookup table at the top: Claude Code & Gemini CLI must **omit `/v1`**; most other tools **require `/v1`**; WorkBuddy & CodeBuddy CLI **require `/v1/chat/completions`**.
- **`401` error?** Make sure you pasted an `sk-...` API Key from **API Keys** (not your Access Token) with no stray spaces.
- **Changes not applying?** Fully restart your tool and check for stale shell environment variables (`OPENAI_BASE_URL` / `ANTHROPIC_BASE_URL`).
