---
title: AI Skills
icon: puzzle-piece
order: 4
---

# AI Skills (Skills Plugins)

> **Manage QuickAPI directly inside your AI coding tool** -- query models, check balance, and manage tokens without switching to a browser.

## What are Skills?

Skills is a lightweight extension protocol that allows AI editors (such as Claude Code, Codex, OpenClaw, etc.) to interact directly with QuickAPI within the coding environment. You can perform model queries, balance checks, and token management without leaving your terminal.

## Supported AI Editors

All Skills work with the following AI coding tools:

| AI Editor | Type | Description |
|-----------|------|-------------|
| **Claude Code** | Terminal AI Coding Assistant | Anthropic official CLI, supports TUI / APP versions |
| **OpenAI Codex** | Terminal AI Coding Assistant | OpenAI official CLI, supports TUI / APP versions |
| **OpenClaw** | Self-hosted AI Assistant Platform | Supports Skills, can invoke commands directly in conversation |
| **Cursor** | AI-native Code Editor | AI editor based on VS Code |
| **Windsurf** | AI Code Editor | By Codeium |
| **Cline** | VS Code AI Extension | Open source AI coding agent |
| **OpenCode** | Open Source AI Coding Tool | Supports TUI / APP versions |
| **MimoCode** | AI Coding Assistant | Lightweight AI coding tool |

<MacosWindow title="💡 Tip" variant="tip">

Any AI tool that supports the Skills protocol can work with QuickAPI. If your tool is not listed, refer to its documentation for custom Skills configuration.

</MacosWindow>

## Installation & Configuration

### Prerequisites

- One of the above AI editors installed
- QuickAPI account with API Key
- Node.js installed (v18+ recommended)

### Configuration Steps

#### 1. Get Your API Key

Create and copy your API Key from the **API Keys** page in the [QuickAPI Console](https://api.quickapi.store).

#### 2. Configure API Address

Choose the optimal node based on your network environment:

| Access Node | Address | Recommended For |
|-------------|---------|-----------------|
| Default (Alibaba Cloud ESA) | `https://api.quickapi.store/v1` | General use, recommended |
| Beijing Tencent Cloud -> Alibaba ESA | `https://api-bj.quickapi.store/v1` | Northern China users |
| Hong Kong Cloudflare Tunnel | `https://quickapi.lz-0315.com/v1` | Overseas users / international networks |
| IX Direct Link Beijing Tencent Cloud | `https://api-bj.lz-0315.com/v1` | IX network users, nationwide |

#### 3. Configure in Your Tool

:::: tabs
::: tab "Claude Code"

Claude Code supports configuration via environment variables or config file:

**Environment Variables:**

<MacosWindow title="Terminal — Claude Code Env Vars">

```bash
# Linux / macOS
export ANTHROPIC_BASE_URL="https://api.quickapi.store/v1"
export ANTHROPIC_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:ANTHROPIC_BASE_URL="https://api.quickapi.store/v1"
$env:ANTHROPIC_API_KEY="YOUR_API_KEY"
```

</MacosWindow>

**Config File:**

Add to `~/.claude/config.json`:

<MacosWindow title="Terminal — Edit ~/.claude/config.json">

```json
{
  "apiBaseUrl": "https://api.quickapi.store/v1",
  "apiKey": "YOUR_API_KEY"
}
```

</MacosWindow>

:::
::: tab "OpenAI Codex"

Codex supports configuration via environment variables or config file:

**Environment Variables:**

<MacosWindow title="Terminal — Codex Env Vars">

```bash
# Linux / macOS
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"
```

</MacosWindow>

**Config File:**

Add to `~/.codex/config.toml`:

<MacosWindow title="Terminal — Edit ~/.codex/config.toml">

```toml
[api]
base_url = "https://api.quickapi.store/v1"
key = "YOUR_API_KEY"
```

</MacosWindow>

:::
::: tab "OpenClaw"

OpenClaw is a self-hosted AI assistant platform configured via web interface:

<MacosWindow title="OpenClaw — Web UI Steps">

1. Log in to OpenClaw admin panel
2. Go to **Settings** -> **API Configuration**
3. Enter API Base URL and API Key
4. Select models to use
5. Save configuration

After configuration, you can use `/newapi` commands directly in conversation to manage QuickAPI resources.

</MacosWindow>

:::
::: tab "Cursor / Windsurf"

Both Cursor and Windsurf support custom API configuration:

<MacosWindow title="Cursor / Windsurf — Settings Steps">

1. Open editor settings (`Ctrl/Cmd + ,`)
2. Find **AI Settings** or **Model Settings**
3. Enable **Custom API**
4. Enter:
   - API Base URL: `https://api.quickapi.store/v1`
   - API Key: your API Key
   - Model name: refer to Model Plaza

</MacosWindow>

:::
::::

## Common Operations

### Query Model List

Ask directly in your AI editor:

<MacosWindow title="Example Prompt">

```
What models are available?
```

</MacosWindow>

### Check Account Balance

<MacosWindow title="Example Prompt">

```
What is my account balance?
```

</MacosWindow>

### Switch Current Model

<MacosWindow title="Example Prompt">

```
Switch to gpt-4o-mini model
```

</MacosWindow>

## FAQ

### Q: What is the difference between Skills and CC-Switch?

**Skills** are extensions that interact directly with QuickAPI inside your AI editor, ideal for users who primarily use a single editor.

**CC-Switch** is a unified management tool that can configure access for multiple AI tools simultaneously, ideal for users who switch between tools.

### Q: What if my editor is not in the supported list?

Most AI editors support custom API configuration. As long as your editor supports setting custom API Base URL and API Key, you can connect to QuickAPI.

### Q: Does using Skills incur additional fees?

No. Skills is just a bridge connecting you to QuickAPI. All AI call charges are calculated according to QuickAPI billing rules.
