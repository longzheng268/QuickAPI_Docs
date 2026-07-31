---
title: 一键配置
icon: shuffle
order: 2
---

# CC-Switch 一键接入指南

> **傻瓜式操作** — 只需 3 步，即可在 Codex、Claude Code、VSCode 等所有 AI 编程工具中接入 QuickAPI。

## 第一步：安装 CC-Switch

从 [CC-Switch 官网](https://cc-switch.io) 下载并安装。

<img src="../../public/images/one-click-config/cc-switch-main.png" alt="CC-Switch 主界面" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 这是 CC-Switch 主界面。顶部工具栏提供配置、节点管理和用量查询等功能。

<MacosWindow title="⚠️ GNU/Linux 用户注意" variant="warning">

CC-Switch 主要支持 Windows 和 macOS。如果你是 Ubuntu/Debian 用户（尤其是 ROS 工程师），可能无法安装。请直接跳到 [手动配置教程](./manual-config.md)。

</MacosWindow>

## 第二步：添加 QuickAPI 配置

打开 CC-Switch，点击 **添加配置**，填入以下信息：

<img src="../../public/images/one-click-config/cc-switch-config-form.png" alt="CC-Switch 配置表单" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 在配置表单中填入 QuickAPI 信息（名称、Base URL、API Key）。

| 配置项 | 值 |
|--------|-----|
| 配置名称 | QuickAPI（或任意名称） |
| API Base URL | `https://api.quickapi.store/v1` |
| API Key | 你的 API Key |
| Provider | OpenAI |

## 第三步：选择你要使用的 AI 工具

在 CC-Switch 的工具列表中，点击你要使用的工具旁边的 **启用** 按钮即可。

<img src="../../public/images/manual-config/cc-switch-tool-list.png" alt="CC-Switch 工具列表" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 在工具列表中选择目标工具，然后点击 **启用**。这里会同时管理 TUI 工具和桌面 APP 工具。


| 工具 | 说明 | 版本 |
|------|------|------|
| **Codex** | OpenAI 官方 AI 编程助手 | TUI / APP |
| **Claude Code** | Anthropic 官方编程工具 | TUI / APP |
| **OpenCode** | 开源 AI 编程工具 | TUI / APP |
| **Roocode** | VSCode 插件 | 插件 |
| **Codex (VSCode)** | VSCode 版 Codex | 插件 |
| **Claude Code (VSCode)** | VSCode 版 Claude Code | 插件 |
| **Copilot** | VSCode Copilot（OpenAI 兼容模式） | 插件 |
| **Hermes** | 智能 AI 编程助手 | TUI |
| **OpenClaw** | 开源 AI 编程工具 | TUI |
| **MimoCode** | 轻量级 AI 编程助手 | TUI |

<MacosWindow title="💡 一键搞定" variant="tip">

启用后，CC-Switch 会自动为所选工具配置好 API 地址和 Key，无需再手动修改任何配置文件。

</MacosWindow>

---

## 🌐 选择接入节点（自动测速）

CC-Switch 支持**同时添加所有节点**，自动测速并选择最快的：

### 操作步骤

1. 在 CC-Switch 中进入 **节点管理**
2. 依次添加以下 4 个节点：

| 节点名称 | 地址 | 说明 |
|---------|------|------|
| 默认（推荐） | `https://api.quickapi.store/v1` | 全国通用 |
| 北京节点 | `https://api-bj.quickapi.store/v1` | 华北地区 |
| 香港节点 | `https://quickapi.lz-0315.com/v1` | 海外/港澳台 |
| IX 直链 | `https://api-bj.lz-0315.com/v1` | 相当于直连北京腾讯云 |

3. 点击 **🔄 自动测速** 按钮
4. CC-Switch 自动测试每个节点的延迟
5. 测速完成后，自动选择最快的节点

<img src="../../public/images/one-click-config/cc-switch-speed-test.png" alt="CC-Switch 自动测速" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 点击 **自动测速** 后，CC-Switch 会测试每个节点的延迟并自动选择最快的节点。

<MacosWindow title="💡 建议" variant="tip">

开启 **自动切换** 功能，当当前节点不可用时，CC-Switch 会自动切换到其他可用节点，保证不断线。

</MacosWindow>

---

## 📊 用量查询与余额显示

CC-Switch 可以实时显示你的账户余额和流量使用情况。

<MacosWindow title="⚠️ 重要：两种令牌完全不同！" variant="danger">

| 类型 | 用途 | 获取位置 |
|------|------|---------|
| **API Key** | 调用 AI 接口 | 控制台 → **API Keys** |
| **访问令牌** | 查询用量/余额 | 控制台 → **个人安全设置** |

两者**完全不同**，请勿混淆！

</MacosWindow>

<img src="../../public/images/one-click-config/cc-switch-usage-query.png" alt="CC-Switch 用量查询" style="border-radius:8px;border:1px solid var(--border-color);" />

### 配置步骤

1. 在 CC-Switch 中点击 **用量查询** → **启用**
2. **预设模板** 选择 **NEWAPI**

> 👆 启用用量查询并选择 **NEWAPI** 预设模板，用于查询 QuickAPI 余额。
3. **访问令牌**：从 [QuickAPI 控制台](https://api.quickapi.store) → **个人安全设置** 中复制
4. 粘贴到 CC-Switch 中，保存

---

## 🔧 各工具详细配置示例

> 以下提供每个工具的完整配置示例。使用 CC-Switch 可以自动完成这些配置，但了解底层配置有助于排查问题。

### npm / nvm 镜像配置（中国用户）

安装 TUI 版工具前，建议先配置国内镜像加速：

#### npm 镜像

<MacosWindow title="终端 — npm 镜像">

```bash
# 使用淘宝镜像
npm config set registry https://registry.npmmirror.com

# 验证
npm config get registry
```

</MacosWindow>

#### nvm 镜像

<MacosWindow title="终端 — nvm 镜像">

```bash
# 设置 nvm 镜像源
export NVM_NODEJS_ORG_MIRROR=https://npmmirror.com/mirrors/node

# Windows (PowerShell)
$env:NVM_NODEJS_ORG_MIRROR="https://npmmirror.com/mirrors/node"
```

</MacosWindow>

---

### Codex

<TuiGuiTabs>
<template #tui>

#### TUI 版

<MacosWindow title="终端 — 安装并配置 Codex TUI">

```bash
# 1. 安装（使用国内镜像）
npm config set registry https://registry.npmmirror.com
npm install -g @openai/codex

# 2. 配置环境变量
# Linux / macOS
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"

# 3. 启动
codex
```

</MacosWindow>

#### 配置文件方式

在 `~/.codex/config.toml` 中添加：

<MacosWindow title="终端 — 编辑 ~/.codex/config.toml">

```toml
[api]
base_url = "https://api.quickapi.store/v1"
key = "YOUR_API_KEY"
```

</MacosWindow>

</template>
<template #gui>

#### APP 版

<MacosWindow title="Codex APP — 设置">

从 OpenAI 官网下载桌面应用，然后在设置中配置：
- API Base URL: `https://api.quickapi.store/v1`
- API Key: `YOUR_API_KEY`

</MacosWindow>

</template>
</TuiGuiTabs>

---

### Claude Code

<TuiGuiTabs>
<template #tui>

#### TUI 版

<MacosWindow title="终端 — 安装并配置 Claude Code TUI">

```bash
# 1. 安装（使用国内镜像）
npm config set registry https://registry.npmmirror.com
npm install -g @anthropic-ai/claude-code

# 2. 配置环境变量
# Linux / macOS
export ANTHROPIC_BASE_URL="https://api.quickapi.store/v1"
export ANTHROPIC_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:ANTHROPIC_BASE_URL="https://api.quickapi.store/v1"
$env:ANTHROPIC_API_KEY="YOUR_API_KEY"

# 3. 启动
claude
```

</MacosWindow>

#### 配置文件方式

在 `~/.claude/config.json` 中添加：

<MacosWindow title="终端 — 编辑 ~/.claude/config.json">

```json
{
  "apiUrl": "https://api.quickapi.store/v1",
  "apiKey": "YOUR_API_KEY"
}
```

</MacosWindow>

</template>
<template #gui>

#### APP 版

<MacosWindow title="Claude Code APP — 设置">

从 Anthropic 官网下载桌面应用，然后在设置中配置：
- API Base URL: `https://api.quickapi.store/v1`
- API Key: `YOUR_API_KEY`

</MacosWindow>

</template>
</TuiGuiTabs>

---

### OpenCode

<TuiGuiTabs>
<template #tui>

#### TUI 版

<MacosWindow title="终端 — 安装并配置 OpenCode TUI">

```bash
# 1. 安装（使用国内镜像）
npm config set registry https://registry.npmmirror.com
npm install -g opencode

# 2. 配置环境变量
# Linux / macOS
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"

# 3. 启动
opencode
```

</MacosWindow>

#### 配置文件方式

在 OpenCode 配置文件中添加：

<MacosWindow title="终端 — config.json">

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

#### APP 版

<MacosWindow title="OpenCode APP — 设置">

从官网下载桌面应用，然后在设置中配置：
- API Base URL: `https://api.quickapi.store/v1`
- API Key: `YOUR_API_KEY`

</MacosWindow>

</template>
</TuiGuiTabs>

---

### VSCode 插件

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

#### VSCode Copilot（OpenAI 兼容插件）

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

#### 环境变量

<MacosWindow title="终端 — 环境变量">

```bash
# Linux / macOS
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"
```

</MacosWindow>

#### 配置文件

在 Hermes 配置目录中创建或编辑 `config.json`：

<MacosWindow title="终端 — config.json">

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

#### 环境变量

<MacosWindow title="终端 — 环境变量">

```bash
# Linux / macOS
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"
```

</MacosWindow>

#### 配置文件

在 OpenClaw 配置目录中编辑：

<MacosWindow title="终端 — config.json">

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

::: warning ⚠️ 平台专属安装
MimoCode 需要**安装平台专属包**。配置前请使用正确的命令安装：

| 平台 | 安装命令 |
|------|---------|
| **Windows** | `npm install -g @mimo-ai/cli @mimo-ai/mimocode-windows-x64` |
| **GNU/Linux** | `npm install -g @mimo-ai/cli` |
| **macOS** | `npm install -g @mimo-ai/cli` |
| **Unix** | 官方未明确标注 Unix 安装方式，建议联系 `quickapi@lz-0315.com` 获取支持。 |
:::

#### 环境变量

<MacosWindow title="终端 — 环境变量">

```bash
# Linux / macOS
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"
```

</MacosWindow>

#### 配置文件

在 MimoCode 配置文件中添加：

<MacosWindow title="终端 — config.json">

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

## 更多应用集成

除了上述 AI 编程工具外，QuickAPI 还支持以下应用和平台：

| 应用 | 类型 | 说明 |
|------|------|------|
| **AionUi** | 桌面办公 Agent | 免费开源的 Cowork，支持多模型、文件管理和实时预览 |
| **Cherry Studio** | 桌面 AI 客户端 | 功能强大的 AI 助手客户端，支持多模型对话 |
| **DeepChat** | AI Agent 客户端 | 开源全功能 AI Agent 客户端 |
| **Memoh** | AI 智能体平台 | 容器化 AI 智能体平台，每个机器人独立容器运行，支持长期记忆与多渠道接入 |
| **FluentRead (流畅阅读)** | 翻译插件 | AI 驱动的智能阅读和翻译助手 |
| **LangBot** | 聊天机器人框架 | 基于大语言模型的聊天机器人开发平台，支持即时通信 |
| **LunaTranslator** | 翻译工具 | 游戏和文档的实时翻译工具 |
| **AstrBot** | Agent 聊天机器人 | 开源的一站式 Agent 聊天机器人平台 |
| **Factory Droid CLI** | 自动化工作流 | 自动化工作流的 AI 代理工具 |

### 通用集成方式

大多数应用只需要配置以下信息即可连接 QuickAPI：

| 配置项 | 值 | 说明 |
|--------|-----|------|
| API Base URL | `https://api.quickapi.store/v1` | 默认接入地址 |
| API Key | 你的 API Key | 从控制台获取 |
| 模型名称 | 参考模型广场 | 实时模型列表 |

<MacosWindow title="💡 提示" variant="tip">

具体配置步骤请参考各应用的官方文档。如果应用支持 OpenAI 兼容模式，就可以直接接入 QuickAPI。

</MacosWindow>

## ❓ 常见问题

### Q: 需要为每个工具单独配置吗？

A: **不需要！** 使用 CC-Switch 可以一次配置，所有工具通用。

### Q: 支持哪些模型？

A: 支持所有 OpenAI 和 Anthropic 兼容的模型。请访问 [模型广场](https://api.quickapi.store) 查看实时列表。

### Q: 如何选择最优节点？

A: 在 CC-Switch 中添加所有 4 个节点，点击 **自动测速**，会自动选择最快的。

### Q: API Key 在哪里获取？

A: 登录 [QuickAPI 控制台](https://api.quickapi.store) → **API Keys** 页面。

### Q: 访问令牌在哪里获取？

A: 登录 [QuickAPI 控制台](https://api.quickapi.store) → **个人安全设置** 页面。注意：**访问令牌 ≠ API Key**！

### Q: 支付有什么注意事项？

A: 支付**必须使用** `https://api.quickapi.store`，只有该地址与支付网关做过校验。

### Q: 我的 Linux 电脑无法安装 CC-Switch 怎么办？

A: 请参考 [手动配置教程](./manual-config.md)，直接编辑配置文件即可。

### Q: npm 安装很慢怎么办？

A: 配置淘宝镜像：`npm config set registry https://registry.npmmirror.com`

### Q: nvm 下载 Node.js 很慢怎么办？

A: 设置镜像：`export NVM_NODEJS_ORG_MIRROR=https://npmmirror.com/mirrors/node`
