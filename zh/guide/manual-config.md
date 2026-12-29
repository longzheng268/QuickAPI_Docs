---
title: 手动配置（全 21 款热门工具）
icon: file-gear
order: 3
---

# 全工具手动配置手册（21 款热门工具零基础保姆级教程）

> 适用于无桌面 Linux / 服务器环境、无法安装 CC-Switch，或想直接动手配置某一款 AI 工具的用户。**如果你用的是 Windows 或 macOS，强烈建议优先看 [CC-Switch 一键配置完整指南](./one-click-config.md)**，可以省去自己编辑配置文件的步骤。

---

## ⚡ 第一眼必看：21 款工具地址与配置文件总览表

新手 90% 的报错都是因为**地址漏了 `/v1`**、**多加了 `/v1`**，或者 **WorkBuddy / CodeBuddy 没写完整 `/v1/chat/completions`**。先在这张表找到你的工具，点名称直接跳转完整步骤：

| 分组 | 工具名称 | QuickAPI 地址该填什么？ | 核心配置文件路径 |
|------|---------|------------------------|----------------|
| 官方 / 旗舰 | [Claude Code](#_1-claude-code) | `https://api.quickapi.store`（**⚠️ 不加 `/v1`**） | `~/.claude/settings.json` |
| 官方 / 旗舰 | [Claude Desktop](#_2-claude-desktop) | `https://api.quickapi.store`（开发者模式或 CC-Switch） | 桌面端 3P Profile |
| 官方 / 旗舰 | [Codex](#_3-codex) | `https://api.quickapi.store/v1`（**带 `/v1`**） | `~/.codex/config.toml` |
| 官方 / 旗舰 | [Gemini CLI](#_4-gemini-cli) | `https://api.quickapi.store`（**⚠️ 不加 `/v1` 或 `/v1beta`**） | `~/.gemini/.env` |
| 官方 / 旗舰 | [Grok Build](#_5-grok-build) | `https://api.quickapi.store/v1`（**带 `/v1`**） | `~/.grok/config.toml` |
| 官方 / 旗舰 | [Antigravity](#_6-antigravity) | `https://api.quickapi.store/v1`（**带 `/v1`**） | `~/.gemini/config/config.json` |
| 开源 / 热门 Agent | [OpenCode](#_7-opencode) | `https://api.quickapi.store/v1`（**带 `/v1`**） | `~/.config/opencode/opencode.json` |
| 开源 / 热门 Agent | [Hermes](#_8-hermes) | `https://api.quickapi.store/v1`（**带 `/v1`**） | `~/.hermes/config.yaml` |
| 开源 / 热门 Agent | [Pi](#_9-pi) | `https://api.quickapi.store/v1`（**带 `/v1`**） | `~/.pi/agent/models.json` |
| 开源 / 热门 Agent | [MiniMax Code](#_10-minimax-code) | `https://api.quickapi.store/v1`（**带 `/v1`**） | `~/.minimax/config.yaml` |
| 开源 / 热门 Agent | [Kimi Code](#_11-kimi-code) | `https://api.quickapi.store/v1`（**带 `/v1`**） | `~/.kimi-code/config.toml` |
| 开源 / 热门 Agent | [DeepSeek Harness](#_12-deepseek-harness) | `https://api.quickapi.store/v1`（**带 `/v1`**） | `~/.dsh/profiles/web/cordis.patch.yml` |
| 开源 / 热门 Agent | [Oh My Pi](#_13-oh-my-pi) | `https://api.quickapi.store/v1`（**带 `/v1`**） | `~/.omp/agent/models.yml` |
| 开源 / 热门 Agent | [GitHub Copilot CLI](#_14-github-copilot-cli) | `https://api.quickapi.store/v1`（**带 `/v1`**） | `~/.copilot/providers.json` 或环境变量 |
| 国产桌面 / CLI | [WorkBuddy](#_15-workbuddy) | `https://api.quickapi.store/v1/chat/completions`（**⚠️ 必须写完整**） | `~/.workbuddy/models.json` |
| 国产桌面 / CLI | [CodeBuddy CLI](#_16-codebuddy-cli) | `https://api.quickapi.store/v1/chat/completions`（**⚠️ 必须写完整**） | `~/.codebuddy/models.json` |
| 国产桌面 / CLI | [ZCode](#_17-zcode) | `https://api.quickapi.store/v1`（**带 `/v1`**） | `~/.zcode/v2/provider_config.json` |
| 国产桌面 / CLI | [Qoder CLI](#_18-qoder-cli) | `https://api.quickapi.store/v1`（**带 `/v1`**） | `~/.qoder/settings.json`（国内版 `~/.qoder-cn/`） |
| 国产桌面 / CLI | [Step Code](#_19-step-code) | `https://api.quickapi.store/v1`（**带 `/v1`**） | `~/.stepcode/models.json` + `config.toml` |
| 国产桌面 / CLI | [MIMODesktop](#_20-mimodesktop) | `https://api.quickapi.store/v1`（**带 `/v1`**） | 桌面端设置界面 |
| 国产桌面 / CLI | [mimocode](#_21-mimocode) | `https://api.quickapi.store/v1`（**带 `/v1`**） | 环境变量 / `config.json` |

---

## 前置准备：零基础必看的 4 件事

### 1. 什么是 `~` 目录？怎么找到或新建配置文件？

教程里经常出现 `~/.claude/settings.json` 这样的路径，新手第一次见容易懵：
- **`~` 代表你的「用户主目录」**：
  - **Windows**：就是 `C:\Users\你的电脑用户名\`（在文件夹地址栏输入 `%USERPROFILE%` 回车就能直接打开！）。
  - **macOS**：就是 `/Users/你的用户名/`（在访达按 `Cmd + Shift + .` 可以显示 `.` 开头的隐藏文件夹）。
  - **Linux**：就是 `/home/你的用户名/`（root 用户是 `/root/`）。
- **如果文件夹或文件还不存在怎么办？** 直接在终端运行下面对应命令即可自动新建并用记事本/编辑器打开：
  - **Windows PowerShell**（例：打开 `~/.claude/settings.json`）：
    ```powershell
    New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\.claude" | Out-Null
    notepad "$env:USERPROFILE\.claude\settings.json"
    ```
  - **macOS / Linux 终端**：
    ```bash
    mkdir -p ~/.claude
    nano ~/.claude/settings.json   # 或用 code ~/.claude/settings.json
    ```
- **JSON 文件避坑**：保存 JSON 文件时，**不能多写或少写逗号**，**不要加 `//` 注释**，编码必须是 **UTF-8**（Windows 记事本保存时选「所有文件」并确认扩展名不是 `.json.txt`！）。

### 2. 准备好你的 QuickAPI API Key

1. 用浏览器打开 [https://api.quickapi.store](https://api.quickapi.store) 登录（如未充值请先充值）。
2. 进入左侧 **API Keys** 页面，创建并复制以 `sk-` 开头的密钥。
3. 下文所有代码中的 `YOUR_API_KEY` 都要替换成这串 `sk-...` 密钥（**不要多复制空格，不要填成「个人安全设置」里的访问令牌**）。

### 3. 安装 Node.js 环境（使用命令行 CLI 工具必看；纯桌面软件可跳过）

大多数 CLI 工具通过 `npm` 安装，需要 **Node.js v18+**（建议装最新 **LTS 长期支持版**，例如 Node 22+）。

<TuiGuiTabs tuiLabel="macOS / Linux (nvm)" guiLabel="Windows (nvm / fnm)">
<template #tui>

<MacosWindow title="终端 — 安装 nvm 和 Node.js">

```bash
# 1. 安装 nvm（Node 版本管理工具）
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash

# 2. 关闭并重新打开终端（或执行 source ~/.bashrc / source ~/.zshrc）
# 国内用户可先设置 nvm 镜像加速下载 Node.js：
export NVM_NODEJS_ORG_MIRROR=https://npmmirror.com/mirrors/node

# 3. 安装最新 LTS 版 Node.js
nvm install --lts

# 4. 验证安装（正常会打印版本号，如 v22.x.x）
node -v
npm -v
```

</MacosWindow>

</template>
<template #gui>

按下键盘 `Win + X` → 选择 **终端（Terminal）** 或 **Windows PowerShell**：

<MacosWindow title="PowerShell — 安装 Node.js">

```powershell
# 方案 A：通过 winget 安装 nvm-windows（推荐）
winget install CoreyButler.NVMforWindows

# 关闭并重新打开 PowerShell 后执行：
nvm install lts
nvm use lts

# 方案 B：直接去官网 https://nodejs.org 下载 LTS 版 .msi 一路下一步安装（最省事）

# 验证安装（正常会打印版本号）
node -v
npm -v
```

</MacosWindow>

</template>
</TuiGuiTabs>

**国内用户强烈建议配置 npm 淘宝镜像**（否则下载工具会非常慢或超时）：

```bash
# 切换国内淘宝镜像
npm config set registry https://registry.npmmirror.com

# 验证（应输出 https://registry.npmmirror.com/）
npm config get registry

# 如需恢复官方源：
# npm config set registry https://registry.npmjs.org
```

<img src="../../public/images/manual-config/npm-install-success.png" alt="npm install 成功输出" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 以后执行 `npm install -g ...` 时，看到类似 `added xxx packages` 且没有 `ERR!` 红色报错，就说明安装成功。

### 4. TUI 版（命令行）与 APP 版（桌面软件）的区别

| 形态 | 长什么样 | 安装方式 | 适合谁 |
|------|---------|---------|--------|
| **TUI / CLI 版** | 在黑框终端（PowerShell / Terminal）里运行 | `npm install -g` 或一键安装脚本 | 程序员、Linux、WSL、远程服务器 |
| **APP / 桌面版** | 带图形窗口的软件，用鼠标点设置 | 官网下载 `.exe` / `.dmg` 安装包 | 新手、日常本地电脑使用 |

---

## 一、官方 / 旗舰工具（6 款）

### 1. Claude Code

> ⚠️ **最关键提醒**：Claude Code 的 `ANTHROPIC_BASE_URL` **绝对不要加 `/v1`**！只填 `https://api.quickapi.store`，它会自动在后面拼接 `/v1/messages`。

#### 第一步：安装 Claude Code

```bash
# macOS / Linux（官方一键脚本，推荐）
curl -fsSL https://claude.ai/install.sh | bash

# 或使用 npm 全局安装（Windows / macOS / Linux 通用，需 Node.js 22+）
npm install -g @anthropic-ai/claude-code
```

#### 第二步：配置 QuickAPI（推荐用配置文件，重启电脑也永久生效）

**方式 A：编辑配置文件（推荐）**
打开或新建 `~/.claude/settings.json`（Windows 为 `%USERPROFILE%\.claude\settings.json`），写入：

<MacosWindow title="~/.claude/settings.json">

```json
{
  "env": {
    "ANTHROPIC_BASE_URL": "https://api.quickapi.store",
    "ANTHROPIC_AUTH_TOKEN": "YOUR_API_KEY"
  }
}
```

</MacosWindow>

> 💡 部分版本也支持把 `ANTHROPIC_AUTH_TOKEN` 写成 `ANTHROPIC_API_KEY`；如需指定默认模型，可在 `env` 中加 `"ANTHROPIC_MODEL": "claude-sonnet-4-6"`。

**方式 B：临时环境变量（仅当前终端窗口有效）**

```bash
# macOS / Linux
export ANTHROPIC_BASE_URL="https://api.quickapi.store"
export ANTHROPIC_AUTH_TOKEN="YOUR_API_KEY"

# Windows PowerShell
$env:ANTHROPIC_BASE_URL="https://api.quickapi.store"
$env:ANTHROPIC_AUTH_TOKEN="YOUR_API_KEY"
```

#### 第三步：启动并验证

在项目目录打开终端，输入：
```bash
claude
```
看到下图终端对话框且发一句「你好」能正常回复，就大功告成！

<img src="../../public/images/manual-config/claude-tui-running.png" alt="Claude Code TUI 终端运行界面" style="border-radius:8px;border:1px solid var(--border-color);" />

---

### 2. Claude Desktop

> ⚠️ **注意**：Claude Desktop 桌面软件**不会读取**终端里的 `ANTHROPIC_BASE_URL` 环境变量！

#### 方式一：通过 CC-Switch 配置（强烈推荐！）

Claude Desktop 桌面端直接改配置文件比较复杂，而且如果你想在 Claude Desktop 里用 QuickAPI 的 **DeepSeek / Kimi / GPT / 旧版 Claude** 模型，必须走模型映射。
请直接按 [CC-Switch 指南 → Claude Desktop 专属步骤](./one-click-config.md#特别说明-在-claude-desktop-中使用-quickapi) 操作：
1. 在 CC-Switch 左侧栏选 **Claude Desktop** → 添加 QuickAPI（或一键从 Claude Code 导入）。
2. 纯 Claude 四档角色模型选「直连」；想用其他模型选「模型映射」并点击顶部 **路由 → 开始路由**。
3. **完全退出并重新打开 Claude Desktop** 生效。

#### 方式二：在 Claude Desktop 界面内开启第三方推理

1. 从 Anthropic 官网下载安装并打开 **Claude Desktop**。
2. 点击顶部菜单 **Help** → **Troubleshooting** → **Enable Developer Mode**（开启开发者模式）。
3. 菜单栏出现 **Developer** 后，点击 **Developer** → **Configure Third-Party Inference**。
4. 在弹窗中填入：
   - Base URL：`https://api.quickapi.store`（不加 `/v1`）
   - API Key：`YOUR_API_KEY`（`sk-...`）
5. 保存后**完全退出并重启** Claude Desktop。

---

### 3. Codex

> ✅ Codex 的 `base_url` **必须带 `/v1`**：`https://api.quickapi.store/v1`。

<TuiGuiTabs tuiLabel="TUI 命令行版（推荐）" guiLabel="APP 桌面版">
<template #tui>

#### 第一步：安装 Codex

```bash
# 全平台（npm）
npm install -g @openai/codex

# macOS 也可以用 Homebrew
brew install --cask codex
```

#### 第二步：编辑配置文件 `~/.codex/config.toml`

新建或打开 `~/.codex/config.toml`（Windows 为 `%USERPROFILE%\.codex\config.toml`），粘贴以下内容（把 `YOUR_API_KEY` 换成你的 `sk-...`）：

<MacosWindow title="~/.codex/config.toml">

```toml
model_provider = "quickapi"
model = "gpt-5.4"

[model_providers.quickapi]
name = "QuickAPI"
base_url = "https://api.quickapi.store/v1"
wire_api = "responses"
experimental_bearer_token = "YOUR_API_KEY"
```

</MacosWindow>

> 💡 也可以不把 Key 写在文件里：把 `experimental_bearer_token` 换成 `env_key = "OPENAI_API_KEY"`，再在终端执行 `export OPENAI_API_KEY="YOUR_API_KEY"`（PowerShell：`$env:OPENAI_API_KEY="YOUR_API_KEY"`）。

#### 第三步：启动并验证

```bash
codex
```

<img src="../../public/images/manual-config/codex-tui-running.png" alt="Codex TUI 终端运行界面" style="border-radius:8px;border:1px solid var(--border-color);" />

</template>
<template #gui>

#### APP 桌面版配置步骤

1. 从 OpenAI 官网下载并安装 Codex 桌面应用。
2. 打开软件 → 进入 **Settings**（设置）→ **API Configuration / Custom Endpoint**。
3. 填入：
   - API Base URL：`https://api.quickapi.store/v1`（**带 `/v1`**）
   - API Key：`YOUR_API_KEY`（`sk-...`）
4. 保存并**完全重启**应用即可。

</template>
</TuiGuiTabs>

---

### 4. Gemini CLI

> ⚠️ **最关键提醒**：Gemini CLI 会自动在地址后面拼接 `/v1beta/...`，所以 `GOOGLE_GEMINI_BASE_URL` **绝对不要加 `/v1` 或 `/v1beta`**！只填 `https://api.quickapi.store`。

#### 第一步：安装 Gemini CLI

```bash
npm install -g @google/gemini-cli
```

#### 第二步：创建配置文件 `~/.gemini/.env`（推荐，永久生效）

新建或打开 `~/.gemini/.env`（Windows 为 `%USERPROFILE%\.gemini\.env`），写入：

<MacosWindow title="~/.gemini/.env">

```bash
GOOGLE_GEMINI_BASE_URL=https://api.quickapi.store
GEMINI_API_KEY=YOUR_API_KEY
GEMINI_MODEL=gemini-3.1-pro
```

</MacosWindow>

（也可在 `~/.gemini/settings.json` 中确认认证方式为 `"gemini-api-key"`，或首次启动时在终端菜单选择 **Use Gemini API Key**。）

#### 第三步：启动验证

```bash
gemini
```
发一句测试消息，收到回复即成功！

---

### 5. Grok Build

> ✅ Grok Build（桌面版即原 Cursor）的 Base URL **必须带 `/v1`**，但**不要加 `/chat/completions`**。

<TuiGuiTabs tuiLabel="Grok Build CLI" guiLabel="Grok Build Desktop（原 Cursor）">
<template #tui>

#### 第一步：安装 Grok Build CLI

```bash
# macOS / Linux
curl -fsSL https://x.ai/cli/install.sh | bash

# 或 npm 全平台
npm install -g @xai-official/grok
```

#### 第二步：编辑 `~/.grok/config.toml`

新建或打开 `~/.grok/config.toml`（Windows 为 `%USERPROFILE%\.grok\config.toml`）：

<MacosWindow title="~/.grok/config.toml">

```toml
[models]
default = "quickapi-default"

[model.quickapi-default]
model = "gpt-5.4"
name = "QuickAPI"
base_url = "https://api.quickapi.store/v1"
env_key = "QUICKAPI_API_KEY"
```

</MacosWindow>

#### 第三步：设置环境变量并启动

```bash
# macOS / Linux
export QUICKAPI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:QUICKAPI_API_KEY="YOUR_API_KEY"

grok
```

</template>
<template #gui>

#### Grok Build Desktop 设置步骤

1. 打开 **Grok Build Desktop** → **Settings**（macOS：`Preferences`）→ **Models** → **API Keys**。
2. 勾选打开 **Override OpenAI Base URL**（覆盖 OpenAI 地址）。
3. Base URL 填入：`https://api.quickapi.store/v1`（**带 `/v1`，不要加 `/chat/completions`**）。
4. API Key 填入你的 `YOUR_API_KEY`（`sk-...`）。
5. 点击 **Add model**，把你在 QuickAPI 模型广场想用的模型 ID 添加进去并勾选，点击 **Verify** 验证通过即可使用。

</template>
</TuiGuiTabs>

---

### 6. Antigravity

> 💡 Antigravity CLI 与桌面版共用配置目录 `~/.gemini/config/`（注意是在 `.gemini` 里面的 `config` 子目录）。

#### 第一步：安装 Antigravity

```bash
# Antigravity CLI（macOS / Linux）
curl -fsSL https://antigravity.google/cli/install.sh | bash
```
桌面版请从官方下载页安装。

#### 第二步：配置自定义网关

- **推荐方式**：在 [CC-Switch](./one-click-config.md) 左侧栏选择 **Antigravity**，添加 QuickAPI 卡片并点击切换（CC-Switch 会自动帮你写入 `~/.gemini/config/config.json` 中的 `gateway` 和 `models` 字段，不会破坏 `plugins` 等其他设置）。
- **界面 / 手动方式**：在支持 Enterprise Gateway / Custom Provider 的设置中填写：
  - 协议：**OpenAI Compatible**
  - Base URL：`https://api.quickapi.store/v1`（**带 `/v1`**）
  - API Key：`YOUR_API_KEY`（`sk-...`）
  - 模型名称：从 [模型列表](../api/models.md) 复制准确 ID
- **注意**：Antigravity 桌面版只在启动时读取模型列表，修改或切换后**必须完全重启桌面版**。

---

## 二、开源与热门 Agent / CLI（8 款）

### 7. OpenCode

> ✅ OpenCode（CLI 与桌面版共用配置）使用带 `/v1` 的地址：`https://api.quickapi.store/v1`。

#### 第一步：安装 OpenCode

```bash
# macOS / Linux 一键脚本
curl -fsSL https://opencode.ai/v2/install | bash

# 或 npm 全平台
npm install -g @opencode/cli
```

#### 第二步：配置 QuickAPI

**方式 A：编辑配置文件 `~/.config/opencode/opencode.json`（推荐）**

新建或打开 `~/.config/opencode/opencode.json`（Windows 为 `%USERPROFILE%\.config\opencode\opencode.json`）：

<MacosWindow title="~/.config/opencode/opencode.json">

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
        "gpt-4o-mini": {
          "name": "GPT-4o Mini"
        }
      }
    }
  }
}
```

</MacosWindow>

**方式 B：环境变量快速测试**

```bash
# macOS / Linux
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"

opencode
```

<img src="../../public/images/manual-config/opencode-tui-running.png" alt="OpenCode TUI 终端运行界面" style="border-radius:8px;border:1px solid var(--border-color);" />

---

### 8. Hermes

> ✅ Hermes 配置目录为 `~/.hermes/`（Windows 默认为 `%LOCALAPPDATA%\hermes\`），地址带 `/v1`。

#### 第一步：安装 Hermes Agent

```bash
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/NousResearch/hermes-agent/main/scripts/install.sh | bash
```

#### 第二步：编辑 `~/.hermes/config.yaml` 与 `.env`

1. 在 `~/.hermes/.env` 中写入密钥：
   ```bash
   QUICKAPI_API_KEY=YOUR_API_KEY
   ```
2. 在 `~/.hermes/config.yaml` 中添加 `custom_providers` 并设为默认模型：

<MacosWindow title="~/.hermes/config.yaml">

```yaml
model:
  provider: quickapi
  default: gpt-4o-mini

custom_providers:
  quickapi:
    name: "QuickAPI"
    base_url: "https://api.quickapi.store/v1"
    api_key_env: "QUICKAPI_API_KEY"
```

</MacosWindow>

3. 终端运行 `hermes` 启动验证。

---

### 9. Pi

> ✅ Pi 配置文件位于 `~/.pi/agent/models.json`，地址带 `/v1`。

#### 第一步：安装 Pi

```bash
npm install -g @earendil-works/pi-coding-agent
```

#### 第二步：编辑 `~/.pi/agent/models.json`

新建或打开 `~/.pi/agent/models.json`（Windows 为 `%USERPROFILE%\.pi\agent\models.json`）：

<MacosWindow title="~/.pi/agent/models.json">

```json
{
  "providers": {
    "quickapi": {
      "baseUrl": "https://api.quickapi.store/v1",
      "api": "openai-completions",
      "apiKey": "YOUR_API_KEY",
      "models": [
        {
          "id": "gpt-4o-mini",
          "name": "GPT-4o Mini"
        }
      ]
    }
  }
}
```

</MacosWindow>

#### 第三步：启动并切换模型

在终端运行 `pi`，输入 `/model` 选择 `quickapi / gpt-4o-mini` 即可开始对话。

---

### 10. MiniMax Code

> ✅ MiniMax Code（命令 `mcode`）配置文件位于 `~/.minimax/config.yaml`，地址带 `/v1`。

#### 第一步：安装 MiniMax Code

```bash
# macOS / Linux 一键脚本
curl -fsSL https://filecdn.minimax.chat/public/install.sh | bash

# 或 npm 全平台
npm install -g @minimax-ai/code
```

#### 第二步：通过命令行一键添加 QuickAPI（最推荐，不用手改 YAML！）

在终端执行：

```bash
mcode provider add \
  --name "QuickAPI" \
  --base-url "https://api.quickapi.store/v1" \
  --api-format openai-completions \
  --model "gpt-4o-mini" \
  --use
```

运行后按提示粘贴你的 `YOUR_API_KEY`（`sk-...`）回车即可自动写入 `~/.minimax/config.yaml` 并设为默认！

> 💡 如使用桌面端界面：进入 **Settings** → **Usage & model** → **Custom model** → **Add model**，填入 `https://api.quickapi.store/v1`、API Key 和模型 ID。

---

### 11. Kimi Code

> ✅ Kimi Code 配置文件位于 `~/.kimi-code/config.toml`，地址带 `/v1`。

#### 第一步：安装 Kimi Code

```bash
# macOS / Linux 一键脚本
curl -fsSL https://code.kimi.com/kimi-code/install.sh | bash

# 或 npm 全平台
npm install -g @moonshot-ai/kimi-code
```

#### 第二步：编辑 `~/.kimi-code/config.toml`

新建或打开 `~/.kimi-code/config.toml`（Windows 为 `%USERPROFILE%\.kimi-code\config.toml`）：

<MacosWindow title="~/.kimi-code/config.toml">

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

</MacosWindow>

> 💡 可以按同样格式多写几个 `[models.xxx]` 块（例如再加一个 `kimi-k3` 或 `deepseek-v4-pro`），保存后启动 `kimi-code` 即可随时切换。

---

### 12. DeepSeek Harness

> ✅ DeepSeek Harness（命令 `dsh`）配置补丁位于 `~/.dsh/profiles/web/cordis.patch.yml`（桌面版为 `desktop/cordis.patch.yml`），地址带 `/v1`。

#### 第一步：安装 DeepSeek Harness

```bash
npm install -g @deepseek-ai/dsh
```

#### 第二步：配置 QuickAPI（两种方式任选其一）

**方式 A：Web UI 图形界面（新手推荐）**
1. 启动 DeepSeek Harness 并打开界面。
2. 进入 **Settings** → **Models** → **Add model provider** → **Custom Models API**。
3. 协议选择 **OpenAI Chat**，Base URL 填 `https://api.quickapi.store/v1`，填入你的 `YOUR_API_KEY` 并添加模型 ID，保存即可。

**方式 B：手动编辑补丁文件**
新建或打开 `~/.dsh/profiles/web/cordis.patch.yml`（桌面版同时修改 `~/.dsh/profiles/desktop/cordis.patch.yml`）：

<MacosWindow title="~/.dsh/profiles/web/cordis.patch.yml">

```yaml
config:
  providers:
    quickapi:
      displayName: "QuickAPI"
      base_url: "https://api.quickapi.store/v1"
      apiProtocol: "openai-chat"
      apiKeyEnv: "QUICKAPI_API_KEY"
```

</MacosWindow>

并在终端设置密钥：
```bash
# macOS / Linux
export QUICKAPI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:QUICKAPI_API_KEY="YOUR_API_KEY"
```

---

### 13. Oh My Pi

> ✅ Oh My Pi（命令 `omp`）使用 `~/.omp/agent/models.yml` 和 `config.yml`，地址带 `/v1`。

#### 第一步：安装 Oh My Pi

```bash
curl -fsSL https://omp.sh/install | sh
```

#### 第二步：编辑 `~/.omp/agent/models.yml`

新建或打开 `~/.omp/agent/models.yml`（Windows 为 `%USERPROFILE%\.omp\agent\models.yml`）：

<MacosWindow title="~/.omp/agent/models.yml">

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

</MacosWindow>

#### 第三步：在 `~/.omp/agent/config.yml` 设置默认模型

```yaml
modelRoles:
  default: quickapi/gpt-4o-mini
```

保存后在终端输入 `omp` 启动即可使用。

---

### 14. GitHub Copilot CLI

> ✅ GitHub Copilot CLI 支持 **BYOK / 离线模式**（无需 GitHub Copilot 订阅即可直接用 QuickAPI），地址带 `/v1`。

#### 第一步：安装 GitHub Copilot CLI

```bash
npm install -g @github/copilot
```

#### 第二步：配置环境变量（最简单）

<MacosWindow title="终端 — Copilot CLI BYOK 环境变量">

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

</MacosWindow>

> 💡 如希望永久配置多套自定义模型，建议使用 [CC-Switch](./one-click-config.md) 管理 `~/.copilot/providers.json`（Copilot CLI 对该文件的 JSON 校验非常严格，用 CC-Switch 写入不会写坏格式）。

---

## 三、国产热门桌面与 CLI 工具（7 款）

### 15. WorkBuddy

::: danger ⚠️ 最最关键：WorkBuddy 必须填完整 Chat 兼容协议地址！
绝对不要只填 `https://api.quickapi.store` 或 `https://api.quickapi.store/v1`！
必须把完整协议路径写全：**`https://api.quickapi.store/v1/chat/completions`**！
:::

#### 方式一：桌面客户端图形界面配置（新手最推荐）

1. 下载安装并打开 **WorkBuddy** 桌面应用。
2. 点击左下角 **个人头像 / 账户图标** → **设置（Settings）** → **模型（Model）** → **自定义模型（Custom models）**。
3. 点击 **添加自定义模型**，按下面逐项填写：
   - **协议类型**：选择 **OpenAI Chat 兼容协议**
   - **接口地址（URL）**：`https://api.quickapi.store/v1/chat/completions`（**一字不差复制！**）
   - **API Key**：你的 `sk-...` 密钥（确认前后无空格）
   - **模型 ID**：从 QuickAPI 控制台「模型广场」复制准确名称（如 `gpt-4o-mini`、`deepseek-v4-pro`）
   - **显示名称**：随便填个好认的名字（如 `QuickAPI - DeepSeek`）
4. 点击 **保存**，回到聊天框顶部切换为你刚刚添加的模型即可对话。

#### 方式二：直接编辑配置文件 `~/.workbuddy/models.json`

WorkBuddy 会自动监听并热加载 `~/.workbuddy/models.json`（国际版为 `~/.workbuddy-ai/models.json`；Windows 为 `%USERPROFILE%\.workbuddy\models.json`）：

<MacosWindow title="~/.workbuddy/models.json">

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
  "availableModels": [
    "gpt-4o-mini"
  ]
}
```

</MacosWindow>

---

### 16. CodeBuddy CLI

::: danger ⚠️ 必须填完整地址且不能有注释！
1. `url` 必须写完整：**`https://api.quickapi.store/v1/chat/completions`**。
2. `models.json` 必须是**严格标准 JSON**（不能写 `//` 注释、最后一项不能多逗号），否则 CodeBuddy 会直接忽略整个文件！
:::

#### 第一步：安装 CodeBuddy CLI

```bash
npm install -g @tencent-ai/codebuddy-code
```

#### 第二步：编辑 `~/.codebuddy/models.json`

新建或打开 `~/.codebuddy/models.json`（Windows 为 `%USERPROFILE%\.codebuddy\models.json`；也可放在单个项目根目录 `.codebuddy/models.json`）：

<MacosWindow title="~/.codebuddy/models.json">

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
  "availableModels": [
    "gpt-4o-mini"
  ]
}
```

</MacosWindow>

#### 第三步：启动并选择模型

在终端运行 `codebuddy`，在模型列表里选择 `QuickAPI GPT-4o Mini` 即可使用。

---

### 17. ZCode

> ✅ ZCode 的 Base URL 需带 `/v1`：`https://api.quickapi.store/v1`。
> ⚠️ ZCode 对底层配置文件 `~/.zcode/v2/provider_config.json` 校验极其严格（多一个未知字段会整层拒绝加载），因此**强烈推荐通过 ZCode 界面或 CC-Switch 配置**！

#### 方式一：在 ZCode 界面添加（最稳妥）

1. 打开 **ZCode**，进入 **Model Settings / Manage models**（模型管理）。
2. 点击 **Add Provider**（添加自定义供应商）。
3. 依次填写：
   - **Format / 协议类型**：`openai-chat-completions`
   - **Base URL**：`https://api.quickapi.store/v1`（**带 `/v1`**）
   - **API Key**：你的 `sk-...` 密钥
   - **Model ID**：从 [模型列表](../api/models.md) 复制准确 ID
4. 保存并选中该模型即可使用。

#### 方式二：通过 CC-Switch 写入

在 [CC-Switch](./one-click-config.md) 左侧栏选 **ZCode** → 添加 QuickAPI → 点「添加」，CC-Switch 会自动加文件锁并按严格格式写入 `~/.zcode/v2/provider_config.json`。

---

### 18. Qoder CLI

> ✅ Qoder CLI 的 Base URL 需带 `/v1`：`https://api.quickapi.store/v1`。

#### 第一步：安装 Qoder CLI

```bash
# 国内版（推荐中国大陆用户）
curl -fsSL https://static.qoder.com.cn/qoder-cli-cn/install.sh | bash

# 国际版
curl -fsSL https://qoder.com/install | bash
```

#### 第二步：用内置交互向导添加 QuickAPI（官方推荐）

1. 在终端输入 `qoder` 启动。
2. 在对话框中输入 `/model` 回车，切到 **Custom** 标签页。
3. 选择 **Add custom model**，按屏幕提示依次输入：
   - **API 类型**：选择 **OpenAI-compatible**
   - **Base URL**：`https://api.quickapi.store/v1`（**带 `/v1`**）
   - **API Key**：你的 `sk-...` 密钥
   - **Model ID**：从 [模型列表](../api/models.md) 复制准确 ID（如 `gpt-4o-mini`）
4. 确认保存后直接选中该模型开始对话。

> 💡 如需查看配置文件位置：国际版在 `~/.qoder/settings.json`，国内版在 `~/.qoder-cn/settings.json`。

---

### 19. Step Code

> ✅ Step Code 使用 `~/.stepcode/models.json` 定义自定义供应商、`~/.stepcode/config.toml` 指定默认模型，地址带 `/v1`。（注意：`step` 是官方保留标识名，自定义名称请用 `quickapi`。）

#### 第一步：安装 Step Code

```bash
curl -fsSL https://static-openapi.stepfun.com/stepcode/install.sh | bash
```

#### 第二步：编辑 `~/.stepcode/models.json`

新建或打开 `~/.stepcode/models.json`（Windows 为 `%USERPROFILE%\.stepcode\models.json`）：

<MacosWindow title="~/.stepcode/models.json">

```json
{
  "providers": {
    "quickapi": {
      "baseUrl": "https://api.quickapi.store/v1",
      "api": "openai-completions",
      "apiKey": "YOUR_API_KEY",
      "models": [
        {
          "id": "gpt-4o-mini",
          "name": "GPT-4o Mini"
        }
      ]
    }
  }
}
```

</MacosWindow>

#### 第三步：在 `~/.stepcode/config.toml` 设为默认

```toml
defaultProvider = "quickapi"
defaultModel = "gpt-4o-mini"
```

保存后在终端启动 Step Code 即可使用。

---

### 20. MIMODesktop

> ✅ MIMODesktop 桌面客户端使用 OpenAI 兼容协议，地址**必须带 `/v1`**。

#### 配置步骤

1. 下载安装并打开 **MIMODesktop** 桌面客户端。
2. 点击左下角或右上角的 **设置（Settings）** → 进入 **模型服务 / 自定义供应商（Custom Model）**。
3. 点击 **新增自定义供应商 / 模型**，选择 **OpenAI 兼容（OpenAI Compatible）**：
   - **API 地址（Base URL）**：`https://api.quickapi.store/v1`（**必须带 `/v1`**）
   - **API Key**：粘贴你的 `sk-...` 密钥（确认无前后空格）
   - **模型 ID**：从 [模型列表](../api/models.md) 复制准确 ID（如 `gpt-4o-mini`、`deepseek-v4-pro`）
4. 点击 **保存 / 测试连接**，回到聊天界面选中该模型即可使用。

---

### 21. mimocode

::: warning ⚠️ 平台专属安装（Windows 用户必看！）
mimocode 在 Windows 上**必须额外安装平台专属包**，否则会启动失败！请按你的系统复制对应命令：

| 平台 | 安装命令 |
|------|---------|
| **Windows** | `npm install -g @mimo-ai/cli @mimo-ai/mimocode-windows-x64` |
| **GNU/Linux** | `npm install -g @mimo-ai/cli` |
| **macOS** | `npm install -g @mimo-ai/cli` |
| **Unix** | 官方未明确标注 Unix 安装方式，建议联系客服 `quickapi@lz-0315.com` 获取支持。 |
:::

#### 方式一：环境变量

```bash
# macOS / Linux
export OPENAI_BASE_URL="https://api.quickapi.store/v1"
export OPENAI_API_KEY="YOUR_API_KEY"

# Windows PowerShell
$env:OPENAI_BASE_URL="https://api.quickapi.store/v1"
$env:OPENAI_API_KEY="YOUR_API_KEY"
```

#### 方式二：配置文件 `config.json`

```json
{
  "api_base": "https://api.quickapi.store/v1",
  "api_key": "YOUR_API_KEY",
  "model": "gpt-4o-mini"
}
```

---

## 四、VSCode 插件与 OpenClaw 手动配置

### VSCode 插件（Continue / Roocode / Codium / Copilot）

在 VSCode 中按 `Ctrl + Shift + P`（macOS：`Cmd + Shift + P`）→ 输入 `Preferences: Open User Settings (JSON)` 回车，按你装的插件添加对应字段（**全部带 `/v1`**）：

<CodeTabs :tabs="['Continue', 'Roocode', 'Codium', 'Copilot (OpenAI 兼容)']">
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

1. 安装：`npm install -g openclaw`（要求 Node.js 24.16+ 或 26.1+）。
2. 编辑 `~/.openclaw/openclaw.json`（JSON5 格式）：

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
    defaults: {
      model: {
        primary: "quickapi/gpt-4o-mini"
      }
    }
  }
}
```

---

## 五、个人安全设置（访问令牌）与接入节点

### 访问令牌（仅用于查余额）

查询账户余额需要**访问令牌（Access Token）**，而非 API Key。在控制台 **个人安全设置** 获取：

<img src="../../public/images/quickstart/personal-profile-page.png" alt="个人资料页面" style="border-radius:8px;border:1px solid var(--border-color);" />

### 4 个接入节点（慢或连不上时切换）

| 接入方式 | 不带 `/v1`（Claude/Gemini） | 带 `/v1`（大多数工具） | 完整 Chat 地址（WorkBuddy/CodeBuddy） | 适用场景 |
|---------|---------------------------|----------------------|--------------------------------------|---------|
| 直接到阿里云 ESA（**默认**） | `https://api.quickapi.store` | `https://api.quickapi.store/v1` | `https://api.quickapi.store/v1/chat/completions` | 全国通用 |
| 北京腾讯云 → 阿里云 ESA | `https://api-bj.quickapi.store` | `https://api-bj.quickapi.store/v1` | `https://api-bj.quickapi.store/v1/chat/completions` | 华北地区 |
| 香港 Cloudflare Tunnel | `https://quickapi.lz-0315.com` | `https://quickapi.lz-0315.com/v1` | `https://quickapi.lz-0315.com/v1/chat/completions` | 海外/港澳台 |
| IX 直链腾讯云服务器 | `https://api-bj.lz-0315.com` | `https://api-bj.lz-0315.com/v1` | `https://api-bj.lz-0315.com/v1/chat/completions` | IX 直连北京 |

---

## 六、验证配置是否通了

在任意终端运行下面命令，测试你的网络和 API Key 是否完全正常：

### curl 测试

```bash
curl https://api.quickapi.store/v1/models \
  -H "Authorization: Bearer YOUR_API_KEY"
```

<img src="../../public/images/manual-config/curl-test-output.png" alt="curl 模型列表返回结果" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 能看到 JSON 格式的模型列表，就说明你的网络、地址和 Key 都没问题！

### Python 测试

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

## 常见问题

### Q: 配置后报 `404` 怎么办？
A: 回到本文最顶部的总览表核对：
- **Claude Code / Gemini CLI** → **不要**加 `/v1`（填 `https://api.quickapi.store`）
- **Codex / OpenCode / Kimi Code / ZCode / Qoder CLI / MIMODesktop 等** → **必须**加 `/v1`（填 `https://api.quickapi.store/v1`）
- **WorkBuddy / CodeBuddy CLI** → **必须**写完整（填 `https://api.quickapi.store/v1/chat/completions`）

### Q: 配置后报 `401` 怎么办？
A: 检查：① 复制的是 **API Keys** 页面的 `sk-...`（不是「个人安全设置」里的访问令牌）；② 前后没有多余空格或引号；③ JSON 配置文件没有语法错误。

### Q: 改完配置文件，为什么工具还是连的旧地址？
A: ① 桌面端工具和大部分 CLI 工具修改配置后需要**完全退出并重新打开**；② 检查系统环境变量里有没有残留旧的 `OPENAI_BASE_URL` 或 `ANTHROPIC_BASE_URL`（环境变量优先级通常高于配置文件）。

### Q: 多个工具可以共用一个 API Key 吗？
A: 可以，所有工具共享同一个 API Key 和账户余额。
