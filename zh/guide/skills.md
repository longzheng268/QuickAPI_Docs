---
title: AI 技能插件
icon: puzzle-piece
order: 4
---

# AI 技能插件 (Skills)

> **在 AI 编码工具内直接管理 QuickAPI** -- 无需切换到浏览器,即可查询模型、查看余额、管理令牌。

## 什么是 Skills?

Skills 是一种轻量级扩展协议,让 AI 编辑器(如 Claude Code、Codex、OpenClaw 等)能够在编码环境内直接与 QuickAPI 交互。你可以在不离开终端的情况下完成模型查询、余额查看、令牌管理等操作。

## 支持的 AI 编辑器

所有 Skills 均可在以下 AI 编码工具中使用:

| AI 编辑器 | 类型 | 说明 |
|-----------|------|------|
| **Claude Code** | 终端 AI 编程助手 | Anthropic 官方 CLI,支持 TUI / APP 双版本 |
| **OpenAI Codex** | 终端 AI 编程助手 | OpenAI 官方 CLI,支持 TUI / APP 双版本 |
| **OpenClaw (龙虾)** | 自托管 AI 助手平台 | 支持 Skills,可在对话中直接调用指令 |
| **Cursor** | AI 原生代码编辑器 | 基于 VS Code 的 AI 编辑器 |
| **Windsurf** | AI 代码编辑器 | Codeium 出品 |
| **Cline** | VS Code AI 扩展 | 开源 AI 编码代理 |
| **OpenCode** | 开源 AI 编程工具 | 支持 TUI / APP 双版本 |
| **MimoCode** | AI 编程助手 | 轻量级 AI 编码工具 |

<MacosWindow title="💡 提示" variant="tip">

任何支持 Skills 协议的 AI 工具都可以与 QuickAPI 配合使用。如果你的工具不在列表中,请参考其文档了解如何配置自定义 Skills。

</MacosWindow>

## 安装与配置

### 前置条件

- 已安装上述任一 AI 编辑器
- 拥有 QuickAPI 账号和 API Key
- 已安装 Node.js (推荐 v18+)

### 配置步骤

#### 1. 获取 API Key

在 [QuickAPI 控制台](https://api.quickapi.store) 的 **API Keys** 页面创建并复制你的 API Key。

#### 2. 配置 API 地址

根据你的网络环境选择最优节点:

| 接入节点 | 地址 | 推荐场景 |
|----------|------|----------|
| 默认 (阿里云 ESA) | `https://api.quickapi.store/v1` | 全国通用,推荐首选 |
| 北京腾讯云 -> 阿里 ESA | `https://api-bj.quickapi.store/v1` | 北方用户优化 |
| 香港 Cloudflare 隧道 | `https://quickapi.lz-0315.com/v1` | 海外用户 / 国际网络 |
| IX 直链北京腾讯云 | `https://api-bj.lz-0315.com/v1` | IX 网络用户,全国通用 |

#### 3. 在各工具中配置

:::: tabs
::: tab "Claude Code"

Claude Code 支持通过环境变量或配置文件进行设置:

**环境变量方式:**

<MacosWindow title="终端 — Claude Code 环境变量">

```bash
# Linux / macOS
export ANTHROPIC_BASE_URL="https://api.quickapi.store/v1"
export ANTHROPIC_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:ANTHROPIC_BASE_URL="https://api.quickapi.store/v1"
$env:ANTHROPIC_API_KEY="YOUR_API_KEY"
```

</MacosWindow>

**配置文件方式:**

在 `~/.claude/config.json` 中添加:

<MacosWindow title="终端 — 编辑 ~/.claude/config.json">

```json
{
  "apiBaseUrl": "https://api.quickapi.store/v1",
  "apiKey": "YOUR_API_KEY"
}
```

</MacosWindow>

:::
::: tab "OpenAI Codex"

Codex 支持通过环境变量或配置文件进行设置:

**环境变量方式:**

<MacosWindow title="终端 — Codex 环境变量">

```bash
# Linux / macOS
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"
```

</MacosWindow>

**配置文件方式:**

在 `~/.codex/config.toml` 中添加:

<MacosWindow title="终端 — 编辑 ~/.codex/config.toml">

```toml
[api]
base_url = "https://api.quickapi.store/v1"
key = "YOUR_API_KEY"
```

</MacosWindow>

:::
::: tab "OpenClaw"

OpenClaw 是一个自托管 AI 助手平台,支持通过 Web 界面配置:

<MacosWindow title="OpenClaw — Web UI 配置步骤">

1. 登录 OpenClaw 管理面板
2. 进入 **设置** -> **API 配置**
3. 填入 API Base URL 和 API Key
4. 选择要使用的模型
5. 保存配置

配置完成后,你可以在对话中直接调用 `/newapi` 指令来管理 QuickAPI 资源。

</MacosWindow>

:::
::: tab "Cursor / Windsurf"

Cursor 和 Windsurf 都支持自定义 API 配置:

<MacosWindow title="Cursor / Windsurf — 设置步骤">

1. 打开编辑器设置 (`Ctrl/Cmd + ,`)
2. 找到 **AI 设置** 或 **模型设置**
3. 启用 **自定义 API**
4. 填入:
   - API Base URL: `https://api.quickapi.store/v1`
   - API Key: 你的 API Key
   - 模型名称: 参考模型广场

</MacosWindow>

:::
::::

## 常用操作

### 查询模型列表

在 AI 编辑器中直接询问:

<MacosWindow title="示例提示">

```
有哪些可用的模型?
```

</MacosWindow>

### 查看账户余额

<MacosWindow title="示例提示">

```
我的账户余额是多少?
```

</MacosWindow>

### 切换当前模型

<MacosWindow title="示例提示">

```
切换到 gpt-4o-mini 模型
```

</MacosWindow>

## 常见问题

### Q: Skills 和 CC-Switch 有什么区别?

**Skills** 是在 AI 编辑器内部直接与 QuickAPI 交互的扩展,适合重度使用单一编辑器的用户。

**CC-Switch** 是一个统一管理工具,可以同时为多个 AI 工具配置接入,适合需要在多个工具间切换的用户。

### Q: 我的编辑器不在支持列表中怎么办?

大多数 AI 编辑器都支持自定义 API 配置。只要你的编辑器支持设置自定义 API Base URL 和 API Key,就可以接入 QuickAPI。

### Q: 使用 Skills 会产生额外费用吗?

不会。Skills 只是连接你和 QuickAPI 的桥梁,所有 AI 调用费用按 QuickAPI 的计费规则计算。
