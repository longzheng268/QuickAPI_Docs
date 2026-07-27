---
title: One-Click Configuration
icon: shuffle
order: 2
---

# CC-Switch One-Click Integration — QuickAPI\_快快API网络商店

> **Foolproof operation** — Just 3 steps to integrate QuickAPI with Codex, Claude Code, VSCode, and all your AI coding tools.

## Step 1: Install CC-Switch

Download and install from the [CC-Switch official website](https://cc-switch.io).

::: warning ⚠️ GNU/Linux Users
CC-Switch primarily supports Windows and macOS. If you're on Ubuntu/Debian (especially ROS engineers), you may not be able to install it. Please jump to the [Manual Configuration Guide](./manual-config.md).
:::

## Step 2: Add QuickAPI Configuration

Open CC-Switch, click **Add Configuration**, and fill in:

| Field | Value |
|-------|-------|
| Config Name | QuickAPI (or any name) |
| API Base URL | `https://api.quickapi.store/v1` |
| API Key | Your API Key |
| Provider | OpenAI |

## Step 3: Select Your AI Tool

In CC-Switch's tool list, click the **Enable** button next to the tool you want to use.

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

::: tip 💡 One-click done
Once enabled, CC-Switch automatically configures the API address and Key for all selected tools. No manual config file editing needed.
:::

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

::: tip 💡 Recommendation
Enable **Auto Switch** feature. When the current node becomes unavailable, CC-Switch automatically switches to another available node.
:::

---

## 📊 Usage Query & Balance Display

CC-Switch can show your account balance and usage in real-time.

::: danger ⚠️ Important: Two Different Tokens!
| Type | Purpose | Where to Get |
|------|---------|-------------|
| **API Key** | Call AI APIs | Console → **API Keys** |
| **Access Token** | Query usage/balance | Console → **Personal Security Settings** |

These are **completely different**! Do not confuse them.
:::

### Configuration Steps

1. In CC-Switch, click **Usage Query** → **Enable**
2. Select **NEWAPI** as preset template
3. **Access Token**: Copy from [QuickAPI Console](https://api.quickapi.store) → **Personal Security Settings**
4. Paste into CC-Switch and save

---

## 🔧 Detailed Per-Tool Configuration Examples

> Below are complete configuration examples for each tool. CC-Switch can automate all of this, but understanding the underlying config helps with troubleshooting.

### npm / nvm Mirror Configuration (for China users)

Before installing TUI tools, configure domestic mirrors for faster downloads:

#### npm Mirror

```bash
# Use Taobao mirror
npm config set registry https://registry.npmmirror.com

# Verify
npm config get registry
```

#### nvm Mirror

```bash
# Set nvm mirror
export NVM_NODEJS_ORG_MIRROR=https://npmmirror.com/mirrors/node

# Windows (PowerShell)
$env:NVM_NODEJS_ORG_MIRROR="https://npmmirror.com/mirrors/node"
```

---

### Codex

#### TUI Version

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

#### Config File

Add to `~/.codex/config.toml`:

```toml
[api]
base_url = "https://api.quickapi.store/v1"
key = "YOUR_API_KEY"
```

#### APP Version

Download from OpenAI official website, then configure in settings:
- API Base URL: `https://api.quickapi.store/v1`
- API Key: `YOUR_API_KEY`

---

### Claude Code

#### TUI Version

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

#### Config File

Add to `~/.claude/config.json`:

```json
{
  "apiUrl": "https://api.quickapi.store/v1",
  "apiKey": "YOUR_API_KEY"
}
```

#### APP Version

Download from Anthropic official website, then configure in settings:
- API Base URL: `https://api.quickapi.store/v1`
- API Key: `YOUR_API_KEY`

---

### OpenCode

#### TUI Version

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

#### Config File

Add to OpenCode config file:

```json
{
  "api_base": "https://api.quickapi.store/v1",
  "api_key": "YOUR_API_KEY",
  "model": "gpt-4o-mini"
}
```

#### APP Version

Download from official website, then configure in settings:
- API Base URL: `https://api.quickapi.store/v1`
- API Key: `YOUR_API_KEY`

---

### VSCode Extensions

#### Roocode

Add to VSCode settings (`settings.json`):

```json
{
  "roocode.apiBaseUrl": "https://api.quickapi.store/v1",
  "roocode.apiKey": "YOUR_API_KEY",
  "roocode.model": "gpt-4o-mini"
}
```

#### Codex (VSCode)

```json
{
  "codex.apiBaseUrl": "https://api.quickapi.store/v1",
  "codex.apiKey": "YOUR_API_KEY"
}
```

#### Claude Code (VSCode)

```json
{
  "claude.apiBaseUrl": "https://api.quickapi.store/v1",
  "claude.apiKey": "YOUR_API_KEY"
}
```

#### VSCode Copilot (OpenAI Compatible Extension)

```json
{
  "copilot.openai.apiBaseUrl": "https://api.quickapi.store/v1",
  "copilot.openai.apiKey": "YOUR_API_KEY",
  "copilot.openai.model": "gpt-4o-mini"
}
```

---

### Hermes

#### Environment Variables

```bash
# Linux / macOS
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"
```

#### Config File

Create or edit `config.json` in Hermes config directory:

```json
{
  "api_base": "https://api.quickapi.store/v1",
  "api_key": "YOUR_API_KEY",
  "model": "gpt-4o-mini"
}
```

---

### OpenClaw

#### Environment Variables

```bash
# Linux / macOS
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"
```

#### Config File

Edit in OpenClaw config directory:

```json
{
  "api": {
    "base_url": "https://api.quickapi.store/v1",
    "api_key": "YOUR_API_KEY"
  }
}
```

---

### MimoCode

#### Environment Variables

```bash
# Linux / macOS
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"
```

#### Config File

Add to MimoCode config file:

```json
{
  "api_base": "https://api.quickapi.store/v1",
  "api_key": "YOUR_API_KEY",
  "model": "gpt-4o-mini"
}
```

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

::: tip Tip
Refer to each application's official documentation for specific configuration steps. If the application supports OpenAI compatible mode, it can directly connect to QuickAPI.
:::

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
