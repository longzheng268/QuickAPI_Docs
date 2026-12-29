---
title: Guide
icon: lightbulb
---

# Guide — QuickAPI\_快快API Network Store

Welcome to QuickAPI! **Even if you have never configured an API before**, follow the order below and you will be up and running smoothly.

## Brand New? Read in This Order

1. [Quick Start (Beginner Must-Read)](./quickstart.md) — From first opening the website, recharging, and creating a Key, to pasting the right URL into your app
2. [One-Click Config (CC-Switch Guide)](./one-click-config.md) — Manage QuickAPI, **App Management, Usage Query, MCP, Skills, Prompts, and Session Manager**
3. [Manual Config (All 21 Tools)](./manual-config.md) — Covers Claude Code, Claude Desktop, Codex, Gemini CLI, Grok Build, Antigravity, OpenCode, Hermes, Pi, MiniMax Code, Kimi Code, DeepSeek Harness, Oh My Pi, GitHub Copilot CLI, WorkBuddy, CodeBuddy CLI, ZCode, Qoder CLI, Step Code, MIMODesktop, mimocode
4. [Authentication](./authentication.md) — Understand the difference between **API Key** and **Access Token**
5. [Error Handling & Troubleshooting](./errors.md) — Getting `404`, `401`, or timeouts? Look up fixes by symptom
6. [Skills Guide](./skills.md) — Using skill extensions in supported tools

## Most Important: Which API URL Should You Enter?

The #1 mistake beginners make is **forgetting `/v1`**, or entering only the domain in an app that needs the full endpoint URL. Know these 3 formats:

| Format | Default Example | When to Use |
|--------|-----------------|-------------|
| **With `/v1` (Most Common!)** | `https://api.quickapi.store/v1` | **Most apps**, OpenAI SDK, and many **Chinese AI desktop clients** (Cherry Studio, Chatbox, NextChat, etc.) |
| **Full Chat Completions URL** | `https://api.quickapi.store/v1/chat/completions` | **WorkBuddy** and similar apps asking for the full "Request URL / Chat Endpoint / Compatible Protocol URL" |
| **Root Domain (No `/v1`)** | `https://api.quickapi.store` | Web browser login/recharge, or apps that explicitly say they append `/v1` automatically |

### All Access Nodes (with `https://` and `/v1`)

| Access Node | Base URL (with `/v1`) | Full Chat URL | Best For |
|-------------|----------------------|---------------|----------|
| Direct to Alibaba Cloud ESA (**Default**) | `https://api.quickapi.store/v1` | `https://api.quickapi.store/v1/chat/completions` | General / Default |
| Beijing Tencent Cloud → Alibaba Cloud ESA | `https://api-bj.quickapi.store/v1` | `https://api-bj.quickapi.store/v1/chat/completions` | North China |
| Hong Kong Cloudflare Tunnel | `https://quickapi.lz-0315.com/v1` | `https://quickapi.lz-0315.com/v1/chat/completions` | Overseas / HK |
| IX Direct Link | `https://api-bj.lz-0315.com/v1` | `https://api-bj.lz-0315.com/v1/chat/completions` | IX backbone direct to Beijing |

::: tip 💡 Technical Note for Developers
QuickAPI follows the OpenAI API format (`POST`, `Content-Type: application/json`, `Authorization: Bearer YOUR_API_KEY`, UTF-8 JSON responses). When using the official OpenAI SDK, set `base_url` to `https://api.quickapi.store/v1`.
:::
