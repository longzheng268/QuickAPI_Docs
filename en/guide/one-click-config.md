---
title: One-Click Configuration
icon: shuffle
order: 2
---

# CC-Switch One-Click Integration — QuickAPI\_快快API网络商店

> **Foolproof operation** — Just 3 steps to integrate QuickAPI with Codex, Claude Code, VSCode, and all your AI coding tools.

## Step 1: Install CC-Switch

Download and install from the [CC-Switch official website](https://cc-switch.io).

<img src="../../public/images/one-click-config/cc-switch-main.png" alt="CC-Switch Main Interface" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 This is the CC-Switch main interface. The toolbar at the top provides access to configuration, node management, and usage query features.

<MacosWindow title="⚠️ GNU/Linux Users" variant="warning">

CC-Switch primarily supports Windows and macOS. If you're on Ubuntu/Debian (especially ROS engineers), you may not be able to install it. Please jump to the [Manual Configuration Guide](./manual-config.md).

</MacosWindow>

## Step 2: Add QuickAPI Configuration

Open CC-Switch, click **Add Configuration**, and fill in:

<img src="../../public/images/one-click-config/cc-switch-config-form.png" alt="CC-Switch Configuration Form" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 Fill in the configuration form with your QuickAPI details (Name, Base URL, API Key).

| Field | Value |
|-------|-------|
| Config Name | QuickAPI (or any name) |
| API Base URL | `https://api.quickapi.store/v1` |
| API Key | Your API Key |
| Provider | OpenAI |

## Step 3: Select Your AI Tool

In CC-Switch's tool list, click the **Enable** button next to the tool you want to use.

<img src="../../public/images/manual-config/cc-switch-tool-list.png" alt="CC-Switch Tool List" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 Select your target tool in the list, then click **Enable**. This is where TUI tools and desktop APP tools are managed together.


| Tool | Description | Version |
|------|-------------|---------|
| **Codex** | OpenAI official AI coding assistant | TUI / APP |
| **Claude Code** | Anthropic official coding tool | TUI / APP |
| **OpenCode** | Open-source AI coding tool | TUI / APP |
| **Roocode** | VSCode extension | Extension |
| **Codex (VSCode)** | VSCode version of Codex | Extension |
| **Claude Code (VSCode)** | VSCode version of Claude Code | Extension |
| **Copilot** | VSCode Copilot (OpenAI compatible mode) | Extension |
| **Hermes** | Smart AI coding assistant | TUI |
| **OpenClaw** | Open-source AI coding tool | TUI |
| **MimoCode** | Lightweight AI coding assistant | TUI |

<MacosWindow title="💡 One-click done" variant="tip">

Once enabled, CC-Switch automatically configures the API address and Key for all selected tools. No manual config file editing needed.

</MacosWindow>

---

## 🌐 Select Access Node (Auto Speed Test)

CC-Switch supports **adding all nodes simultaneously** and automatically testing to find the fastest:

### Steps

1. Go to **Node Management** in CC-Switch
2. Add all 4 nodes:

| Node | URL | Description |
|------|-----|-------------|
| Default (recommended) | `https://api.quickapi.store/v1` | Nationwide |
| Beijing Node | `https://api-bj.quickapi.store/v1` | North China |
| Hong Kong Node | `https://quickapi.lz-0315.com/v1` | Overseas |
| IX Direct Link | `https://api-bj.lz-0315.com/v1` | Equivalent to direct connection to Beijing Tencent Cloud |

3. Click **🔄 Auto Speed Test**
4. CC-Switch tests latency for each node
5. Automatically selects the fastest node after testing

<img src="../../public/images/one-click-config/cc-switch-speed-test.png" alt="CC-Switch Speed Test" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 After clicking **Auto Speed Test**, CC-Switch tests each node's latency and automatically selects the fastest one.

<MacosWindow title="💡 Recommendation" variant="tip">

Enable **Auto Switch** feature. When the current node becomes unavailable, CC-Switch automatically switches to another available node.

</MacosWindow>

---

## 📊 Usage Query & Balance Display

CC-Switch can show your account balance and usage in real-time.

<MacosWindow title="⚠️ Important: Two Different Tokens!" variant="danger">

| Type | Purpose | Where to Get |
|------|---------|-------------|
| **API Key** | Call AI APIs | Console → **API Keys** |
| **Access Token** | Query usage/balance | Console → **Personal Security Settings** |

These are **completely different**! Do not confuse them.

</MacosWindow>

<img src="../../public/images/one-click-config/cc-switch-usage-query.png" alt="CC-Switch Usage Query" style="border-radius:8px;border:1px solid var(--border-color);" />

### Configuration Steps

1. In CC-Switch, click **Usage Query** → **Enable**
2. Select **NEWAPI** as preset template

> 👆 Enable usage query and select **NEWAPI** as the preset template for QuickAPI balance checking.
3. **Access Token**: Copy from [QuickAPI Console](https://api.quickapi.store) → **Personal Security Settings**
4. Paste into CC-Switch and save

---

## 🔧 Detailed Per-Tool Configuration Examples

> Below are complete configuration examples for each tool. CC-Switch can automate all of this, but understanding the underlying config helps with troubleshooting.

### npm / nvm Mirror Configuration (for China users)

Before installing TUI tools, configure domestic mirrors for faster downloads:

#### npm Mirror

<MacosWindow title="Terminal — npm Mirror">

```bash
# Use Taobao mirror
npm config set registry https://registry.npmmirror.com

# Verify
npm config get registry
```

</MacosWindow>

#### nvm Mirror

<MacosWindow title="Terminal — nvm Mirror">

```bash
# Set nvm mirror
export NVM_NODEJS_ORG_MIRROR=https://npmmirror.com/mirrors/node

# Windows (PowerShell)
$env:NVM_NODEJS_ORG_MIRROR="https://npmmirror.com/mirrors/node"
```

</MacosWindow>

---

### Codex

<TuiGuiTabs>
<template #tui>

#### TUI Version

<MacosWindow title="Terminal — Install & Configure Codex TUI">

```bash
# 1. Install (using domestic mirror)
npm config set registry https://registry.npmmirror.com
npm install -g @openai/codex

# 2. Configure environment variables
# Linux / macOS
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"

# 3. Launch
codex
```


</MacosWindow>

#### Config File

Add to `~/.codex/config.toml`:

<MacosWindow title="Terminal — Edit ~/.codex/config.toml">

```toml
[api]
base_url = "https://api.quickapi.store/v1"
key = "YOUR_API_KEY"
```

</MacosWindow>

</template>
<template #gui>

#### APP Version

<MacosWindow title="Codex APP — Settings">

Download from OpenAI official website, then configure in settings:
- API Base URL: `https://api.quickapi.store/v1`
- API Key: `YOUR_API_KEY`

</MacosWindow>

</template>
</TuiGuiTabs>

---

### Claude Code

<TuiGuiTabs>
<template #tui>

#### TUI Version

<MacosWindow title="Terminal — Install & Configure Claude Code TUI">

```bash
# 1. Install (using domestic mirror)
npm config set registry https://registry.npmmirror.com
npm install -g @anthropic-ai/claude-code

# 2. Configure environment variables
# Linux / macOS
export ANTHROPIC_BASE_URL="https://api.quickapi.store/v1"
export ANTHROPIC_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:ANTHROPIC_BASE_URL="https://api.quickapi.store/v1"
$env:ANTHROPIC_API_KEY="YOUR_API_KEY"

# 3. Launch
claude
```


</MacosWindow>

#### Config File

Add to `~/.claude/config.json`:

<MacosWindow title="Terminal — Edit ~/.claude/config.json">

```json
{
  "apiUrl": "https://api.quickapi.store/v1",
  "apiKey": "YOUR_API_KEY"
}
```

</MacosWindow>

</template>
<template #gui>

#### APP Version

<MacosWindow title="Claude Code APP — Settings">

Download from Anthropic official website, then configure in settings:
- API Base URL: `https://api.quickapi.store/v1`
- API Key: `YOUR_API_KEY`

</MacosWindow>

</template>
</TuiGuiTabs>

---

### OpenCode

<TuiGuiTabs>
<template #tui>

#### TUI Version

<MacosWindow title="Terminal — Install & Configure OpenCode TUI">

```bash
# 1. Install (using domestic mirror)
npm config set registry https://registry.npmmirror.com
npm install -g opencode

# 2. Configure environment variables
# Linux / macOS
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"

# 3. Launch
opencode
```


</MacosWindow>

#### Config File

Add to OpenCode config file:

<MacosWindow title="Terminal — config.json">

```json
{
  "api_base": "https://api.quickapi.store/v1",
  "api_key": "YOUR_API_KEY",
  "model": "gpt-4o-mini"
}
```

</MacosWindow>

</template>
<template #gui>

#### APP Version

<MacosWindow title="OpenCode APP — Settings">

Download from official website, then configure in settings:
- API Base URL: `https://api.quickapi.store/v1`
- API Key: `YOUR_API_KEY`

</MacosWindow>

</template>
</TuiGuiTabs>

---

### VSCode Extensions

#### Roocode

<MacosWindow title="VSCode — settings.json">

```json
{
  "roocode.apiBaseUrl": "https://api.quickapi.store/v1",
  "roocode.apiKey": "YOUR_API_KEY",
  "roocode.model": "gpt-4o-mini"
}
```

</MacosWindow>

#### Codex (VSCode)

<MacosWindow title="VSCode — settings.json">

```json
{
  "codex.apiBaseUrl": "https://api.quickapi.store/v1",
  "codex.apiKey": "YOUR_API_KEY"
}
```

</MacosWindow>

#### Claude Code (VSCode)

<MacosWindow title="VSCode — settings.json">

```json
{
  "claude.apiBaseUrl": "https://api.quickapi.store/v1",
  "claude.apiKey": "YOUR_API_KEY"
}
```

</MacosWindow>

#### VSCode Copilot (OpenAI Compatible Extension)

<MacosWindow title="VSCode — settings.json">

```json
{
  "copilot.openai.apiBaseUrl": "https://api.quickapi.store/v1",
  "copilot.openai.apiKey": "YOUR_API_KEY",
  "copilot.openai.model": "gpt-4o-mini"
}
```

</MacosWindow>

---

### Hermes

#### Environment Variables

<MacosWindow title="Terminal — Env Vars">

```bash
# Linux / macOS
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"
```

</MacosWindow>

#### Config File

Create or edit `config.json` in Hermes config directory:

<MacosWindow title="Terminal — config.json">

```json
{
  "api_base": "https://api.quickapi.store/v1",
  "api_key": "YOUR_API_KEY",
  "model": "gpt-4o-mini"
}
```

</MacosWindow>

---

### OpenClaw

#### Environment Variables

<MacosWindow title="Terminal — Env Vars">

```bash
# Linux / macOS
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"
```

</MacosWindow>

#### Config File

Edit in OpenClaw config directory:

<MacosWindow title="Terminal — config.json">

```json
{
  "api": {
    "base_url": "https://api.quickapi.store/v1",
    "api_key": "YOUR_API_KEY"
  }
}
```

</MacosWindow>

---

### MimoCode

::: warning ⚠️ Platform-Specific Installation
MimoCode requires **platform-specific packages**. Before configuring, install with the correct command for your OS:

| Platform | Install Command |
|----------|----------------|
| **Windows** | `npm install -g @mimo-ai/cli @mimo-ai/mimocode-windows-x64` |
| **GNU/Linux** | `npm install -g @mimo-ai/cli` |
| **macOS** | `npm install -g @mimo-ai/cli` |
| **Unix** | Official Unix installation method is not documented. Please contact `quickapi@lz-0315.com` for support. |
:::

#### Environment Variables

<MacosWindow title="Terminal — Env Vars">

```bash
# Linux / macOS
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"
```

</MacosWindow>

#### Config File

Add to MimoCode config file:

<MacosWindow title="Terminal — config.json">

```json
{
  "api_base": "https://api.quickapi.store/v1",
  "api_key": "YOUR_API_KEY",
  "model": "gpt-4o-mini"
}
```

</MacosWindow>

---

---

## More Application Integrations

In addition to the AI coding tools listed above, QuickAPI also supports the following applications and platforms:

| Application | Type | Description |
|-------------|------|-------------|
| **AionUi** | Desktop Office Agent | Free open-source Cowork with multi-model support, file management, and real-time preview |
| **Cherry Studio** | Desktop AI Client | Powerful AI assistant client with multi-model conversation support |
| **DeepChat** | AI Agent Client | Open-source full-featured AI Agent client |
| **Memoh** | AI Agent Platform | Containerized AI agent platform, each bot runs in an independent container with long-term memory and multi-channel access |
| **FluentRead** | Translation Plugin | AI-driven smart reading and translation assistant |
| **LangBot** | Chatbot Framework | LLM-based chatbot development platform with instant messaging support |
| **LunaTranslator** | Translation Tool | Real-time translation tool for games and documents |
| **AstrBot** | Agent Chatbot | Open-source all-in-one Agent chatbot platform |
| **Factory Droid CLI** | Automation Workflow | AI agent tool for automated workflows |

### General Integration Method

Most applications only need the following information to connect to QuickAPI:

| Config Item | Value | Description |
|-------------|-------|-------------|
| API Base URL | `https://api.quickapi.store/v1` | Default access address |
| API Key | Your API Key | Get from console |
| Model Name | Refer to Model Plaza | Real-time model list |

<MacosWindow title="💡 Tip" variant="tip">

Refer to each application's official documentation for specific configuration steps. If the application supports OpenAI compatible mode, it can directly connect to QuickAPI.

</MacosWindow>

## ❓ FAQ

### Q: Do I need to configure each tool separately?

A: **No!** CC-Switch configures all tools with one setup.

### Q: Which models are supported?

A: All OpenAI and Anthropic compatible models. Visit [Model Plaza](https://api.quickapi.store) for the real-time list.

### Q: How do I choose the best node?

A: Add all 4 nodes in CC-Switch, click **Auto Speed Test**, and it picks the fastest.

### Q: Where do I get my API Key?

A: Log in to [QuickAPI Console](https://api.quickapi.store) → **API Keys** page.

### Q: Where do I get my Access Token?

A: Log in to [QuickAPI Console](https://api.quickapi.store) → **Personal Security Settings**. Note: **Access Token ≠ API Key**!

### Q: Any payment notes?

A: Payment **must use** `https://api.quickapi.store`. Only this address is verified with the payment gateway.

### Q: My Linux machine can't install CC-Switch. What do I do?

A: Please refer to the [Manual Configuration Guide](./manual-config.md) and edit config files directly.

### Q: npm installation is slow?

A: Configure Taobao mirror: `npm config set registry https://registry.npmmirror.com`

### Q: nvm downloading Node.js is slow?

A: Set mirror: `export NVM_NODEJS_ORG_MIRROR=https://npmmirror.com/mirrors/node`
