---
title: Manual Configuration
icon: file-gear
order: 3
---

# Manual Configuration — QuickAPI\_快快API网络商店

> For environments where CC-Switch / Codex++ cannot be installed. Directly edit each tool's configuration file to integrate.

## Prerequisites: Environment Setup

Most AI coding tools (Codex, Claude Code, OpenCode, MimoCode, etc.) are built on Node.js. If you come from a GNU/Linux background in a non-frontend field, you may need to set up the Node.js runtime environment first before installing these tools.

### Step 1: Install Node.js

<TuiGuiTabs tuiLabel="macOS / Linux (nvm)" guiLabel="Windows (nvm-winget / fnm)">
<template #tui>

We recommend using **nvm** (Node Version Manager) to install Node.js on macOS and Linux. nvm allows you to easily switch between Node.js versions.

<MacosWindow title="Terminal — Install nvm & Node.js">

```bash
# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash

# Restart terminal, then install the latest LTS Node.js
nvm install --lts

# Verify installation
node -v
npm -v
```

</MacosWindow>

</template>
<template #gui>

On Windows, you can use **nvm-winget** (via winget) or **fnm** (Fast Node Manager).

<MacosWindow title="PowerShell — Install Node.js via winget">

```powershell
# Option A: Install nvm-windows via winget
winget install CoreyButler.NVMforWindows

# Restart PowerShell, then install latest LTS
nvm install lts
nvm use lts

# Option B: Use fnm (faster, cross-platform)
winget install Schniz.fnm

# Restart PowerShell, then install latest LTS
fnm install --lts
fnm use lts

# Verify installation
node -v
npm -v
```

</MacosWindow>

</template>
</TuiGuiTabs>

### Step 2: Configure npm Mirror (China Acceleration)

If you are in mainland China, the default npm registry may be slow or unstable. Switch to a domestic mirror for faster installs:

<MacosWindow title="Terminal — Configure npm Mirror">

```bash
# Set Taobao mirror (recommended for China users)
npm config set registry https://registry.npmmirror.com

# Verify configuration
npm config get registry
# Should output: https://registry.npmmirror.com/
```

</MacosWindow>

<MacosWindow title="Terminal — Restore Default Registry" variant="tip">

```bash
# If you need to restore the default registry later:
npm config set registry https://registry.npmjs.org
```

</MacosWindow>

### Step 3: Verify Environment

<MacosWindow title="Terminal — Verify Node.js Environment">

```bash
# Check Node.js version (should be v18+)
node -v

# Check npm version
npm -v

# Test npm connectivity
npm ping
```

</MacosWindow>

::: tip 💡 Node.js Version Requirement
Most AI coding tools require **Node.js v18 or higher**. If your version is below v18, please upgrade using nvm or download the latest LTS from [nodejs.org](https://nodejs.org).
:::

### Step 4: Install AI Coding Tools

Once Node.js is ready, install your desired AI coding tool globally:

<MacosWindow title="Terminal — Install AI Coding Tools">

```bash
# Codex (OpenAI)
npm install -g @openai/codex

# Claude Code (Anthropic)
npm install -g @anthropic-ai/claude-code

# OpenCode
npm install -g opencode-ai

# Hermes
npm install -g @hermes-ai/cli
```

</MacosWindow>


::: warning ⚠️ MimoCode Platform Differences
<img src="../../public/images/manual-config/npm-install-success.png" alt="npm install success output" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 When npm shows a package-added success message, the global CLI tool is installed and ready to launch from your terminal.

MimoCode requires **platform-specific packages**. Please use the correct command for your OS:

| Platform | Install Command |
|----------|----------------|
| **Windows** | `npm install -g @mimo-ai/cli @mimo-ai/mimocode-windows-x64` |
| **GNU/Linux** | `npm install -g @mimo-ai/cli` |
| **macOS** | `npm install -g @mimo-ai/cli` |
| **Unix** | Official Unix installation method is not documented. Please contact customer service at `quickapi@lz-0315.com` for support. |
:::

---

## CC-Switch Settings Reference

For reference, here is the CC-Switch configuration interface showing QuickAPI integration settings:

<img src="../../public/images/one-click-config/cc-switch-settings.png" alt="CC-Switch Settings" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 This shows the CC-Switch settings panel with QuickAPI configuration (base_url, api_key, model selection).

## Universal Configuration Parameters

These parameters are the same for all tools:

| Parameter | Value | Description |
|-----------|-------|-------------|
| API Base URL | `https://api.quickapi.store/v1` | Default access address |
| API Key | Your API Key | Get from console |
| Model Name | See Model Plaza | Real-time model list |

## TUI vs APP Version

Some AI coding tools offer two versions with slightly different configuration:

| Version | Description | Installation | Use Case |
|---------|-------------|-------------|----------|
| **TUI Version** | Terminal UI, runs in command line | Install via npm/pip or download binary | Servers, WSL, remote development |
| **APP Version** | Desktop application with GUI | Download installer from official website | Local desktop environment |

<MacosWindow title="💡 Recommendation" variant="tip">

If you're on a server or remote environment, use TUI version. For local desktop use, APP version offers better experience.

</MacosWindow>

## Codex Manual Configuration

<TuiGuiTabs>
<template #tui>

### TUI Version

#### Method 1: Environment Variables

<MacosWindow title="Terminal — Linux / macOS Env Vars">

```bash
# Linux / macOS
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"
```

</MacosWindow>

<img src="../../public/images/manual-config/codex-tui-running.png" alt="Codex TUI running in terminal" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 After configuration, run `codex` in your terminal. If the TUI opens normally, Codex is already connected to QuickAPI.

#### Method 2: Config File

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

### APP Version

Download from OpenAI official website, then configure in settings:

<MacosWindow title="Codex APP — Settings Steps">

1. Open Codex APP, go to **Settings**
2. Find **API Configuration** or **Custom Endpoint**
3. Enter:
   - API Base URL: `https://api.quickapi.store/v1`
   - API Key: `YOUR_API_KEY`
4. Save and restart

</MacosWindow>


</template>
</TuiGuiTabs>

## Claude Code Manual Configuration

<TuiGuiTabs>
<template #tui>

### TUI Version

#### Environment Variables

<MacosWindow title="Terminal — Linux / macOS Env Vars">

```bash
# Linux / macOS
export ANTHROPIC_BASE_URL="https://api.quickapi.store/v1"
export ANTHROPIC_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:ANTHROPIC_BASE_URL="https://api.quickapi.store/v1"
$env:ANTHROPIC_API_KEY="YOUR_API_KEY"
```

</MacosWindow>

<img src="../../public/images/manual-config/claude-tui-running.png" alt="Claude Code TUI running in terminal" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 Launch `claude` after setting the environment variables. The terminal interface confirms that Claude Code is ready to use QuickAPI.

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

### APP Version

Download from Anthropic official website, then configure in settings:

<MacosWindow title="Claude Code APP — Settings Steps">

1. Open Claude Code APP, go to **Settings**
2. Find **API Configuration** or **Custom Endpoint**
3. Enter:
   - API Base URL: `https://api.quickapi.store/v1`
   - API Key: `YOUR_API_KEY`
4. Save and restart

</MacosWindow>


</template>
</TuiGuiTabs>

## VSCode Extensions Manual Configuration

### Continue

Add to VSCode settings (`settings.json`):

<MacosWindow title="VSCode — settings.json">

```json
{
  "continue.openAiUrl": "https://api.quickapi.store/v1",
  "continue.apiKey": "YOUR_API_KEY",
  "continue.model": "gpt-4o-mini"
}
```

</MacosWindow>

### Codium

Add to VSCode settings:

<MacosWindow title="VSCode — settings.json">

```json
{
  "codium.apiBaseUrl": "https://api.quickapi.store/v1",
  "codium.apiKey": "YOUR_API_KEY"
}
```

</MacosWindow>

### Roocode

Add to VSCode settings:

<MacosWindow title="VSCode — settings.json">

```json
{
  "roocode.apiBaseUrl": "https://api.quickapi.store/v1",
  "roocode.apiKey": "YOUR_API_KEY",
  "roocode.model": "gpt-4o-mini"
}
```

</MacosWindow>

### VSCode Copilot (OpenAI Compatible Extension)

<MacosWindow title="VSCode — settings.json">

```json
{
  "copilot.openai.apiBaseUrl": "https://api.quickapi.store/v1",
  "copilot.openai.apiKey": "YOUR_API_KEY",
  "copilot.openai.model": "gpt-4o-mini"
}
```

</MacosWindow>

## Hermes Manual Configuration

### Environment Variables

<MacosWindow title="Terminal — Env Vars">

```bash
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"
```

</MacosWindow>

### Config File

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

## OpenClaw Manual Configuration

### Environment Variables

<MacosWindow title="Terminal — Env Vars">

```bash
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"
```

</MacosWindow>

### Config File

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

## OpenCode Manual Configuration

<TuiGuiTabs>
<template #tui>

### TUI Version

#### Environment Variables

<MacosWindow title="Terminal — Linux / macOS Env Vars">

```bash
# Linux / macOS
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"
```

</MacosWindow>

<img src="../../public/images/manual-config/opencode-tui-running.png" alt="OpenCode TUI running in terminal" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 Run `opencode` after configuration. The TUI screen means OpenCode has picked up your QuickAPI endpoint and key.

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

### APP Version

Download from official website, then configure in settings:

<MacosWindow title="OpenCode APP — Settings Steps">

1. Open OpenCode APP, go to **Settings**
2. Find **API Configuration** or **Custom Endpoint**
3. Enter:
   - API Base URL: `https://api.quickapi.store/v1`
   - API Key: `YOUR_API_KEY`
4. Save and restart

</MacosWindow>


</template>
</TuiGuiTabs>

## MimoCode Manual Configuration

::: warning ⚠️ Platform-Specific Installation Required
Before configuring, ensure MimoCode is installed with the correct platform package:

| Platform | Install Command |
|----------|----------------|
| **Windows** | `npm install -g @mimo-ai/cli @mimo-ai/mimocode-windows-x64` |
| **GNU/Linux** | `npm install -g @mimo-ai/cli` |
| **macOS** | `npm install -g @mimo-ai/cli` |
| **Unix** | Official Unix installation method is not documented. Please contact `quickapi@lz-0315.com` for support. |
:::

### Environment Variables

<MacosWindow title="Terminal — Linux / macOS Env Vars">

```bash
# Linux / macOS
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"
```

</MacosWindow>

### Config File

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

## Personal Security Settings (Access Token)

To query your account balance, you need an **Access Token** (not API Key). Find it in your Personal Security Settings:

<img src="../../public/images/quickstart/personal-profile-page.png" alt="Personal Profile" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 Go to **Personal Security Settings** in the QuickAPI console to find your Access Token.

## Access Node Selection

Choose the optimal node based on your network:

| Access Method | Base URL | Best For |
|--------------|----------|---------|
| Beijing Tencent Cloud → Alibaba Cloud ESA | `https://api-bj.quickapi.store/v1` | North China |
| Direct to Alibaba Cloud ESA | `https://api.quickapi.store/v1` | **Default**, nationwide |
| Hong Kong Cloudflare Tunnel | `https://quickapi.lz-0315.com/v1` | Overseas |
| IX Direct Link | `https://api-bj.lz-0315.com/v1` | Equivalent to direct connection to Beijing Tencent Cloud |

## Verify Configuration

After configuration, verify with:

### curl Test

<MacosWindow title="Terminal — curl Test">

```bash
curl https://api.quickapi.store/v1/models \
  -H "Authorization: Bearer YOUR_API_KEY"
```

If a model list is returned, configuration is successful.

</MacosWindow>


<img src="../../public/images/manual-config/curl-test-output.png" alt="curl model list response" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 A JSON model list response means the Base URL and API Key are both valid.

### Python Test

<MacosWindow title="Terminal — Python Test">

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

</MacosWindow>


## FAQ

### Q: What if I cannot connect after configuration?

A: Please check:
1. Is the API Key correct?
2. Is the Base URL complete (including `/v1`)?
3. Is the network working? Try switching access nodes.

### Q: How do I switch models?

A: Change the model name in the tool settings. Visit [Model Plaza](https://api.quickapi.store) for supported models.

### Q: Can multiple tools share one API Key?

A: Yes, all tools share the same API Key and quota.

### Q: Which has higher priority, environment variables or config files?

A: Typically environment variables have higher priority than config files, depending on the tool's implementation.

### Q: What's the difference between TUI and APP version configuration?

A: TUI version uses environment variables or config files. APP version uses the graphical settings page. The end result is the same.

### Q: I'm a GNU/Linux user and can't install CC-Switch. What do I do?

A: Please follow this manual configuration guide. TUI tools (like Codex TUI, Claude Code TUI) run well on GNU/Linux and can be configured via environment variables.

### Q: I'm not familiar with Node.js / npm. Do I need to learn them?

A: You only need basic commands. Follow the **Prerequisites: Environment Setup** section above — it walks you through installing Node.js, configuring the mirror, and installing tools with `npm install -g`. No deep Node.js knowledge is required.
