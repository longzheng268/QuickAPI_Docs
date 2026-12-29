---
title: 一键配置（CC-Switch 完整指南）
icon: shuffle
order: 2
---

# CC-Switch 一键接入与全功能教程

> **零基础一站式管理** — 只需在 CC-Switch 中配置一次 **QuickAPI**，即可统一管理 **Claude Code、Claude Desktop、Codex、Gemini CLI、Grok Build、Antigravity、OpenCode、OpenClaw、Hermes、Pi、MiniMax Code、Kimi Code、DeepSeek Harness、Oh My Pi、GitHub Copilot CLI、WorkBuddy、CodeBuddy CLI、ZCode、Qoder CLI、Step Code** 等 20+ 款 AI 工具的接口切换、一键安装升级、节点测速、额度查询、用量统计、MCP 服务器、Skills 技能、Prompts 提示词与会话历史。

<MacosWindow title="💡 关于本教程" variant="tip">

本教程根据 [CC-Switch 官方中文用户手册（v4.0）](https://github.com/farion1231/cc-switch/blob/main/docs/user-manual/zh/README.md) 整理编写。由于 QuickAPI 已聚合主流大模型，本教程在供应商部分**只介绍如何接入 QuickAPI**（不再展开其他第三方供应商），并把 **安装、界面操作、应用管理、额度查询、用量统计、MCP、Skills、Prompts、会话管理、本地路由与故障排查** 全部按步骤写全，照着点就能完成。

</MacosWindow>

---

## 第一步：下载并安装 CC-Switch（全平台）

请**只**从官方渠道下载 CC-Switch：
- 官网下载页：[https://ccswitch.io/download](https://ccswitch.io/download)
- GitHub Releases：[https://github.com/farion1231/cc-switch/releases](https://github.com/farion1231/cc-switch/releases)

| 系统 | 最低要求 | 支持架构 |
|------|---------|---------|
| **Windows** | Windows 10 及以上 | x64 / ARM64 |
| **macOS** | macOS 12 (Monterey) 及以上 | Apple Silicon (arm64) / Intel (x64) |
| **Linux** | glibc 2.35+ 且带 WebKitGTK 4.1（如 Ubuntu 22.04+、Debian 12+、较新 Fedora） | x64 / ARM64 |

> 💡 CC Switch 本身**不需要**先装 Node.js，直接安装打开即可。

### Windows 安装步骤

**方式一：安装包（推荐）**
1. 下载 `CC-Switch-v{版本号}-Windows.msi`（ARM 笔记本下载 `Windows-arm64.msi`）。
2. 双击 `.msi` 文件，按提示一路「下一步」完成安装。
3. 如果需要自定义安装路径，点击 **Change...** 选择文件夹（安装程序会自动在末尾补上 `CC Switch` 子目录）。

::: warning ⚠️ Windows 新手避坑：双击安装包没反应怎么办？
Windows 会拦截从网上下载的 `.msi` 文件。如果双击后毫无反应：
1. 在 `.msi` 文件上点击**鼠标右键** → **属性**。
2. 切到 **常规** 标签页，最下面找到「安全」→ 勾选 **解除锁定** → 点击确定。
3. 再次双击即可正常安装！
:::

**方式二：绿色免安装版**
1. 下载 `CC-Switch-v{版本号}-Windows-Portable.zip`。
2. 右键解压到任意不包含中文或空格的文件夹。
3. 双击里面的 `CC-Switch.exe` 即可运行。

### macOS 安装步骤

**方式一：Homebrew（推荐）**
打开「终端（Terminal）」，输入以下命令回车：
```bash
# 安装
brew install --cask cc-switch

# 日后升级
brew upgrade --cask cc-switch
```

**方式二：手动下载**
1. 下载 `CC-Switch-v{版本号}-macOS.dmg`（Universal 通用包，M 系列芯片与 Intel Mac 通用）。
2. 双击打开 DMG，将 `CC Switch.app` 拖入「应用程序（Applications）」文件夹。
3. 软件已通过 Apple 官方公证，直接双击打开即可。

### Linux 安装步骤

- **Debian / Ubuntu**：下载 `.deb` 包后在终端执行：
  ```bash
  sudo dpkg -i CC-Switch-v*-Linux-*.deb
  # 如提示缺少依赖，补跑下面这句：
  sudo apt-get install -f
  ```
- **Fedora / RPM 发行版**：
  ```bash
  sudo dnf install ./CC-Switch-v*-Linux-*.rpm
  ```
- **ArchLinux (AUR)**：
  ```bash
  paru -S cc-switch-bin
  # 或 yay -S cc-switch-bin
  ```
- **AppImage（通用）**：
  ```bash
  chmod +x CC-Switch-v*-Linux-*.AppImage
  ./CC-Switch-v*-Linux-*.AppImage
  ```

> 💡 如果你的 Linux 是无图形界面的纯命令行服务器，或系统版本低于 Ubuntu 22.04，请直接跳到 [全工具手动配置手册](./manual-config.md)。

### 验证安装成功

启动 CC-Switch 后确认以下 3 点：
1. 主窗口正常弹出。
2. 系统托盘（Windows 右下角 / macOS 顶部菜单栏）出现 CC-Switch 图标。
3. 左侧栏能看到应用列表和「应用」「设置」入口。

<img src="../../public/images/one-click-config/cc-switch-main.png" alt="CC-Switch 主界面" style="border-radius:8px;border:1px solid var(--border-color);" />

---

## 第二步：认识界面与基本操作

CC-Switch 主窗口分为**左侧栏**和**右侧内容区**：

| 左侧栏区域 | 里面有什么 |
|-----------|-----------|
| **应用列表** | 你已启用的 AI 工具（如 Claude Code、Codex、Gemini CLI 等）。点击任意工具，右侧即显示它的供应商配置页。 |
| **全局页** | **MCP**、**Skills**、**插件**、**提示词**、**会话**、**授权中心**、**用量统计**。这些页面全局通用，不分应用。 |
| **底部入口** | **应用**（一键安装/升级各 CLI 工具、控制侧栏显示哪些工具）和 **设置**（快捷键 `Ctrl + ,` / `Cmd + ,`）。 |

**常用快捷键**：
- `Ctrl + ,`（macOS：`Cmd + ,`）：随时打开设置
- `Ctrl + F`（macOS：`Cmd + F`）：在供应商页按名称/网址搜索
- `Ctrl + =` / `-` / `0`：放大 / 缩小 / 恢复 100% 缩放
- `Esc`：关闭搜索或从设置页返回

---

## 第三步：应用管理（一键安装 CLI 工具与启用应用）

如果你还没安装 Claude Code、Codex、Gemini CLI、OpenCode 等命令行工具，**不用自己到处找安装命令**，直接在 CC-Switch 里就能装！

<img src="../../public/images/manual-config/cc-switch-tool-list.png" alt="CC-Switch 应用列表" style="border-radius:8px;border:1px solid var(--border-color);" />

### 1. 一键安装 / 升级 CLI 工具

1. 点击左侧栏最底部的 **应用**，进入「应用管理页」。
2. 列表会显示每款工具的**当前已安装版本**和**官方最新版本**。
3. 找到还没安装的工具，点击它旁边的 **安装** 按钮：
   - 会自动列出适用于你电脑系统的官方安装方式（`curl`、`Homebrew`、`npm`、`pnpm` 等）。
   - 可以直接点按钮安装，也可以点复制命令到终端执行。
   - **桌面应用**（Claude Desktop、WorkBuddy、ZCode、Antigravity 桌面版、OpenCode 桌面版）会提供官方下载入口或系统安装命令。
4. 已安装的工具如果出现新版本圆点提示，点旁边的 **升级** 即可。
5. 如果同一款工具在电脑上装了多份，点该行右侧 **⋯ → 管理**，可以查看所有安装路径并指定 CC-Switch 使用哪一份，也可以单独卸载。

::: tip 💡 国内用户安装 npm 工具太慢？先换淘宝镜像！
用 `npm` 安装前，打开终端执行以下两条命令（执行一次永久生效）：
```bash
# 设置 npm 国内淘宝镜像
npm config set registry https://registry.npmmirror.com

# 如用 nvm 下载 Node.js 很慢，同时设置 nvm 镜像：
# macOS / Linux
export NVM_NODEJS_ORG_MIRROR=https://npmmirror.com/mirrors/node
# Windows PowerShell
$env:NVM_NODEJS_ORG_MIRROR="https://npmmirror.com/mirrors/node"
```
（如果某天发现淘宝镜像同步延迟导致版本旧，运行 `npm config set registry https://registry.npmjs.org` 即可切回官方源。）
:::

### 2. 启用 / 停用 / 隐藏用不到的应用

- **停用开关**：在「应用」页关闭某款工具的「启用」开关后，它不再出现在侧栏、托盘、MCP/Skills 列表里，CC-Switch 也不会再读写它的配置文件（原有数据会保留，随时可重新开启）。
- **仅在侧栏隐藏**：点某应用页右上角 **⋯ → 在侧栏隐藏**，只是让界面更清爽，配置仍然照常同步。
- **未检测到已装工具？**：在「应用」页点该行旁边的 **重试**，或完全退出 CC-Switch 后重新打开。

---

## 第四步：接入 QuickAPI（唯一推荐供应商）

在左侧栏点击你想使用的工具（例如 **Claude Code**、**Codex**、**Gemini CLI**、**WorkBuddy** 等），点击右上角的 **添加供应商**，填入你的 QuickAPI 信息：

<img src="../../public/images/one-click-config/cc-switch-config-form.png" alt="CC-Switch 添加配置表单" style="border-radius:8px;border:1px solid var(--border-color);" />

| 配置项 | 填写内容 | 新手注意 |
|--------|---------|---------|
| **供应商名称** | `QuickAPI`（可自定义） | 方便自己识别即可 |
| **API Key** | 你的 `sk-...` 密钥 | 从 [QuickAPI 控制台](https://api.quickapi.store) → **API Keys** 复制，**不要多带空格** |
| **请求地址（Base URL）** | 按下方工具类型填写 | **⚠️ 不同工具带不带 `/v1` 不同，见下表！** |
| **模型名称** | 如 `gpt-4o-mini`、`claude-sonnet-4-6` 等 | 从控制台 **模型广场** 复制准确模型 ID |

### ⚠️ 填哪个请求地址？（按工具对号入座）

| 工具类型 | QuickAPI 请求地址填写值 | 包含的工具 |
|---------|------------------------|-----------|
| **原生不带 `/v1` 类** | `https://api.quickapi.store` | **Claude Code**、**Claude Desktop（直连）**、**Gemini CLI** |
| **OpenAI 兼容带 `/v1` 类（最常见）** | `https://api.quickapi.store/v1` | **Codex**、**Grok Build**、**Antigravity**、**OpenCode**、**Hermes**、**Pi**、**MiniMax Code**、**Kimi Code**、**DeepSeek Harness**、**Oh My Pi**、**Copilot CLI**、**ZCode**、**Qoder CLI**、**Step Code**、**MIMODesktop**、**mimocode** |
| **完整 Chat 协议地址类** | `https://api.quickapi.store/v1/chat/completions` | **WorkBuddy**、**CodeBuddy CLI** |

### 保存后如何生效？（两类应用的区别）

CC-Switch 里的应用分为两种管理方式，点按钮时注意区分：

1. **切换式应用**（Claude Code、Claude Desktop、Codex、Gemini CLI、Grok Build、Antigravity）：
   - 添加好 QuickAPI 卡片后，点击卡片上的 **切换（▶ 播放按钮）**，卡片变成 **使用中** 即生效。
   - **Claude Code** 立即生效；**Codex、Gemini CLI、Grok Build、Claude Desktop、Antigravity 桌面版** 切换后需要**完全退出并重启**对应工具。
2. **共存（累加）式应用**（OpenCode、OpenClaw、Hermes、Pi、MiniMax Code、Kimi Code、DeepSeek Harness、Oh My Pi、WorkBuddy、CodeBuddy CLI、ZCode、Qoder CLI、Step Code）：
   - 可以同时启用多家配置，点击 QuickAPI 卡片上的 **添加 / 启用** 按钮，CC-Switch 会把 QuickAPI 写入该工具的配置文件中，然后去工具里选择对应模型即可。

### 特别说明：在 Claude Desktop 中使用 QuickAPI

Claude Desktop 与 Claude Code 是**两个独立入口**（侧栏图标右下角带小标记的是 Claude Desktop）：

1. **快捷导入**：如果你已经在 Claude Code 页配好了 QuickAPI，第一次进入 Claude Desktop 页时，直接点 **将 Claude Code 中已有的供应商导入**，一键迁移！
2. **两种接入方式**：
   - **直连模式**：如果你只用 QuickAPI 里的原生 Claude 四档角色模型（`claude-sonnet-*` / `claude-opus-*` / `claude-haiku-*` / `claude-fable-*`），保持「直连」即可，地址填 `https://api.quickapi.store`。
   - **模型映射模式（想在 Claude Desktop 里用 DeepSeek / Kimi / GPT 等模型）**：编辑 QuickAPI 卡片 → 将「接入方式」改为 **模型映射** → 把 `Sonnet / Opus / Haiku` 映射到 QuickAPI 的真实模型 ID（例如 Sonnet 映射到 `deepseek-v4-pro` 或 `kimi-k3`）→ 切到顶部 **路由** 标签点 **开始路由** → **完全退出并重启 Claude Desktop**！
   > ⚠️ 路由模式下使用 Claude Desktop 时，**必须保持 CC-Switch 在后台运行**。

---

## 第五步：接入节点管理与自动测速

QuickAPI 提供 4 条接入线路。你可以在 CC-Switch 中把 4 个节点全部加上，一键测速选最快的：

1. 在 CC-Switch 中进入 **节点管理**（或供应商卡片的端点列表）。
2. 依次添加以下 4 个节点（**全部以 `https://` 开头**）：

| 节点名称 | 带 `/v1` 地址（大多数工具） | 不带 `/v1` 根地址（Claude/Gemini） | 适用地区 |
|---------|---------------------------|----------------------------------|---------|
| **默认（推荐）** | `https://api.quickapi.store/v1` | `https://api.quickapi.store` | 直接到阿里云 ESA，全国通用 |
| **北京节点** | `https://api-bj.quickapi.store/v1` | `https://api-bj.quickapi.store` | 北京腾讯云 → 阿里云 ESA，华北推荐 |
| **香港节点** | `https://quickapi.lz-0315.com/v1` | `https://quickapi.lz-0315.com` | 香港 Cloudflare Tunnel，海外/港澳台 |
| **IX 直链** | `https://api-bj.lz-0315.com/v1` | `https://api-bj.lz-0315.com` | IX 骨干网直连北京腾讯云 |

3. 点击 **🔄 自动测速**，CC-Switch 会测试每个节点的延迟并自动选中最快的线路。
4. 建议顺手打开 **自动切换 / 故障转移**，当前节点波动时自动切到备用节点。

<img src="../../public/images/one-click-config/cc-switch-speed-test.png" alt="CC-Switch 自动测速" style="border-radius:8px;border:1px solid var(--border-color);" />

---

## 第六步：额度查询与用量统计

CC-Switch 提供两套非常实用的监控功能：**卡片上的账户余额查询** 和 **左侧栏全局「用量统计」页**。

### 1. 在供应商卡片上显示 QuickAPI 账户余额（额度查询）

<MacosWindow title="⚠️ 千万别填错：API Key ≠ 访问令牌！" variant="danger">

| 类型 | 长什么样 / 在哪获取 | 用来干什么 |
|------|--------------------|-----------|
| **API Key** | 控制台 → **API Keys**（以 `sk-` 开头） | **调用 AI 接口 / 对话写代码** |
| **访问令牌（Access Token）** | 控制台 → **个人安全设置** | **在 CC-Switch 查询账户余额 / 额度** |

两者**完全不同**！查余额必须填 **访问令牌**，不能填 `sk-` 开头的 API Key！

</MacosWindow>

<img src="../../public/images/one-click-config/cc-switch-usage-query.png" alt="CC-Switch 用量查询" style="border-radius:8px;border:1px solid var(--border-color);" />

**详细配置步骤（一步都别漏）：**
1. 鼠标悬停在 QuickAPI 供应商卡片上，点击右侧的 **更多（⋯）** 按钮 → 选择 **配置用量查询**。
2. 在面板顶部打开 **启用用量查询** 开关（首次会弹出说明提示，点「我已了解，继续配置」）。
3. **预设模板** 选择 **NewAPI**。
4. 依次填入以下 **3 个参数**：
   - **Base URL**：`https://api.quickapi.store`（不要加 `/v1`）
   - **Access Token（访问令牌）**：登录 [QuickAPI 控制台](https://api.quickapi.store) → **个人安全设置** 中生成并复制
   - **User ID（用户 ID）**：在控制台个人页面查看你的数字用户 ID 并填入
5. **自动查询间隔**：建议保持默认 **5 分钟**（设为 `0` 则禁用自动刷新，只能手动点卡片上的余额文字刷新）。
6. 点击 **测试脚本** 按钮，确认能正确返回你的剩余美元额度（USD）。
7. 点击 **保存**！之后 QuickAPI 卡片底部就会实时显示你的剩余余额（点击余额文字可随时手动刷新）。

### 2. 全局「用量统计」页（无需开路由也能统计！）

点击左侧栏的 **用量统计**，可以查看所有工具的花费、Token 消耗与缓存命中率：
- **双数据源**：
  - **CLI 会话日志（默认自动开启，无需开路由）**：CC-Switch 会自动定期扫描 Claude Code、Codex、Gemini CLI、Grok Build、Antigravity、OpenCode、Pi、Oh My Pi、MiniMax Code、Kimi Code、DeepSeek Harness、Copilot CLI、WorkBuddy、CodeBuddy、ZCode、Qoder CLI、Step Code 共 17 款工具的本地会话记录。
  - **本地路由请求日志**：开启本地路由后，还会逐条记录耗时、首字延迟（TTFT）、输出速度（tok/s）与状态码。
- **筛选与可视化**：支持按当天 / 24 小时 / 7 天 / 30 天 / 全部 / 自定义日历筛选，查看 **53 周用量热力图**、**柱状/面积趋势图**，并可按「请求日志 / 供应商 / 模型」三个标签深入分析。
- **导出对账**：点右上角齿轮（**用量设置**）→ **导出…**，支持一键导出 **Excel (`.xlsx`)** 或 **CSV (`.csv`)**（导出过程纯本地完成，自动脱敏，不包含你的 API Key 和对话正文）。
- **自定义定价**：在 **用量设置 → 定价 → 管理定价…** 中可查看或修改各模型的每百万 Token 价格，支持从 `models.dev` 或 `modelinfo.dev` 自动同步公开定价。

---

## 第七步：MCP 服务器管理（一次配置，18 款应用共享）

**MCP（Model Context Protocol）** 可以给 AI 装上「外挂工具」，让它能联网抓网页、查最新文档、读写数据库、操作浏览器等。用 CC-Switch 管理 MCP，只需配置一次，打勾即可同步到全部支持的工具！

### 1. 打开 MCP 面板

点击左侧栏的 **MCP**。页面是一张矩阵表：**每一行是一个 MCP 服务器，每一列是一个应用**，格子里的小开关决定「这个 MCP 在这个应用里开不开」。

### 2. 添加 MCP 服务器的 3 种方式

点击右上角 **添加 MCP**，右侧会滑出配置抽屉：

- **方式 A：直接选内置常用模板（最推荐新手）**
  在「从模板开始」里一键选用官方常用 MCP：
  | 模板名称 | 底层包名 | 作用说明 |
  |---------|---------|---------|
  | `fetch` | `mcp-server-fetch` | 让 AI 获取指定网页内容 |
  | `time` | `mcp-server-time`（需 `uvx`） | 获取当前准确时间与时区换算 |
  | `memory` | `@modelcontextprotocol/server-memory` | 让 AI 跨对话记住持久信息 |
  | `sequential-thinking` | `@modelcontextprotocol/server-sequential-thinking` | 增强复杂问题的分步推理能力 |
  | `context7` | `@upstash/context7-mcp` | 查询最新框架与开源库的官方文档 |

- **方式 B：直接粘贴 JSON / TOML 配置**
  在网上看到别人分享的 MCP 配置代码，直接点抽屉里的 **粘贴配置** 粘贴进去，CC-Switch 会自动识别 `mcpServers`、Codex 的 `[mcp_servers.名称]` 和 OpenCode 写法并自动填表！

- **方式 C：手动自定义填写**
  - **名称**：英文字母/数字/下划线/短横线，**不能有空格**（保存后不可改名）。
  - **连接方式**：
    - `stdio`（本地命令，最常用）：命令填 `npx` 或 `uvx`，参数一行填一项（例如 `-y`、`@upstash/context7-mcp`）。
    - `HTTP`：填以 `http://` 或 `https://` 开头的远程地址及可选请求头。
    - `SSE`：远程事件流地址（⚠️ 注意：Pi、Antigravity、DeepSeek Harness 不支持 SSE；Codex 会按 HTTP 连接）。

### 3. 导入本机已有 MCP

如果你以前已经在 Claude Code、VSCode 或其他工具里手动配过 MCP：
1. 点击 MCP 页面顶部的 **从应用导入**。
2. CC-Switch 会自动扫描各应用用户级配置并列出尚未纳管的 MCP，勾选确认即可一键导入统一管理。

### 4. 在多应用中启用与排查

- 在矩阵里点对应应用列的开关即实时写入配置文件；点列头还可以对该应用执行「全部启用 / 全部关闭」。
- 点击页头 **检查连通性** 可测试已启用的 MCP 是否能正常连上。
- **修改完后记得重启对应 CLI 工具**使新 MCP 生效。
- 如果 `stdio` MCP 启动失败：检查电脑是否已安装 `node`/`npx` 或 Python `uv`/`uvx`，并在终端能直接运行。

> 💡 MCP 同步支持 **Claude Code、Codex、Gemini CLI、Grok Build（含桌面版）、OpenCode、Hermes、Pi（v1.0+）、MiniMax Code、Kimi Code、DeepSeek Harness、Antigravity、Oh My Pi、Copilot CLI、WorkBuddy、CodeBuddy CLI、ZCode、Qoder CLI、Step Code** 共 18 个应用（Claude Desktop 与 OpenClaw 暂不支持）。

---

## 第八步：Skills 技能管理（能力扩展一键分发）

**Skills（技能包，含 `SKILL.md`）** 是可复用的专业工作流与提示词模板集合。CC-Switch 支持统一发现、安装、更新、备份和跨 18 款应用同步。

### 1. 打开 Skills 页面

点击左侧栏 **Skills**，顶部有 3 个标签：
- **已安装**：矩阵表，每行一个技能，每列一个应用，点开关决定在哪些工具启用。
- **仓库**：浏览 CC-Switch 预置的精选 GitHub 技能仓库（如 Anthropic 官方 `anthropics/skills`、`ComposioHQ/awesome-claude-skills`）。
- **skills.sh**：在公共注册表 [skills.sh](https://skills.sh) 中搜索海量社区技能（至少输入 2 个字回车搜索）。

### 2. 安装技能（3 种来源）

1. **从仓库 / skills.sh 在线安装（最简单）**：
   - 切到 **仓库** 或 **skills.sh** 标签，搜索你需要的技能。
   - 在右上角 **安装到** 下拉框里勾选要启用的应用（会自动记住上次选择）。
   - 点击该技能右侧的 **安装** 即可完成下载并自动启用。
2. **从 ZIP 压缩包安装**：点击页头 **添加 Skill → 从 ZIP 安装**，选择包含 `SKILL.md` 的 ZIP 文件。
3. **导入本机已有技能**：如果页面提示「本机有 N 个 Skill 不在 CC Switch 管理中」，点 **查看并导入**，把已有技能收归统一管理。

### 3. 管理自定义仓库、更新与恢复备份

- **添加自定义仓库**：点页头 **⋯ → 仓库管理**，输入 GitHub `owner/repo` 或 GitLab / Gitea 完整 `https://` 地址和分支名即可（私有仓库可在面板内配置只读访问令牌）。
- **一键检查更新**：在「已安装」页点 **检查更新**，CC-Switch 会按 SHA-256 哈希比对远端变化，有更新时可点 **全部更新**，无需卸载重装。
- **安全卸载与恢复**：卸载技能前会自动备份到 `~/.cc-switch/skill-backups/`；误删后点页头 **⋯ → 从备份恢复** 即可还原。
- **同步方式设置**：在 **⋯ → 存储与同步** 中可选择同步方式（默认「自动」优先软链接，Windows 未开开发者模式自动用目录联接，失败时自动复制；Antigravity 默认采用复制方式以确保兼容性）。

---

## 第九步：Prompts 提示词管理（统一 AI 行为规范）

想让不同 AI 工具都默认「用中文回答」「先给方案再改代码」「严格遵循团队代码规范」？用 **Prompts** 模块集中管理即可。

### 操作步骤

1. 点击左侧栏 **提示词**。
2. 在页头左上角下拉框中**选择目标应用**（支持除 Claude Desktop 和 OpenClaw 外的 17 款应用；页面上方会显示写入的目标文件路径）。
3. 点击 **添加提示词**，填写名称、说明，用 Markdown 编写正文后保存。
   - 如果本地文件里已经有你以前写好的提示词，先点页头 **⋯ → 导入当前的 xxx** 存成一条预设，防止被覆盖。
4. 点击该预设右侧的 **启用** 按钮（同一应用同时只能启用一条，启用新的一条会自动停用旧的），内容会立即写入该工具的系统提示词文件：

| 常用工具 | 写入的系统提示词文件 |
|---------|---------------------|
| Claude Code | `~/.claude/CLAUDE.md` |
| Codex / Grok Build / ZCode / Qoder CLI / OpenCode / Pi / MiniMax Code / Kimi Code / DeepSeek Harness / Oh My Pi / Step Code | 各自配置目录下的 `AGENTS.md` |
| Gemini CLI | `~/.gemini/GEMINI.md` |
| Antigravity | `~/.gemini/config/AGENTS.md` |
| Copilot CLI | `~/.copilot/copilot-instructions.md` |
| CodeBuddy CLI | `~/.codebuddy/CODEBUDDY.md` |
| WorkBuddy | 当前账号目录下的 `MEMORY.md` |
| Hermes | `~/.hermes/SOUL.md`（人设文件） |

5. **跨应用复用**：想把同一套提示词用到其他工具？点该行右侧 **⋯ → 复制到其他应用**，勾选目标应用即可一键复制。

---

## 第十步：会话管理器（查找与恢复历史对话）

写到一半关掉了终端，忘了当时在哪个项目目录、用的哪个工具？在左侧栏点击 **会话**，一处搞定：

1. **按应用与分组筛选**：左上角可按全部应用或单独 19 款应用筛选，右侧支持「按时间（今天/昨天/本周）」或「按项目」分组。
2. **搜索会话与正文**：
   - 顶部搜索框默认即时搜索会话标题、摘要和项目目录。
   - 点右上角 **⋯ → 搜索消息正文** 开启后，还能全文检索你和 AI 聊过的具体内容（中英文、代码变量名都能搜）。
3. **一键恢复继续聊**：
   - 点会话行上的 **恢复**（macOS 会自动用首选终端在原项目目录打开并继续对话；Windows/Linux 会自动把恢复命令复制到剪贴板，打开终端粘贴回车即可）。
4. **导出为 Markdown**：点进任意会话详情，可切换「全部 / 对话 / 改动」视图，并一键复制或导出整段对话为 `.md` 文件。

---

## 第十一步：本地路由与高可用（进阶功能）

大多数情况下，使用 QuickAPI 直接走**直连模式**就够了。当你有以下需求时，可以开启 CC-Switch 的**本地路由（Proxy）**（支持 Claude Code、Claude Desktop、Codex、Gemini CLI、Grok Build、Antigravity）：

- **接口格式自动转换**：例如让 Claude Code 调用 OpenAI 格式模型，或让 Codex 调用 Anthropic / Gemini 格式模型。
- **Claude Desktop 模型映射**：在 Claude Desktop 里使用 QuickAPI 的 DeepSeek、Kimi、GPT 等非 Claude 模型。
- **热切换与故障转移**：切换节点/配置无需重启 CLI，或设置多节点故障转移队列（连续失败自动熔断切换）。

### 开启与关闭步骤

1. 进入目标应用页，点击顶部的 **路由** 标签（点标签只是预览，不会改配置）。
2. 点击 **开始路由** 按钮，选择路由到 **QuickAPI** 并确认，本地路由服务（默认监听 `127.0.0.1:15721`）会自动启动。
3. 想切回直连时，点击 **回到直连**（或在「设置 → 本地路由」点 **全部回到直连**），CC-Switch 会自动把客户端配置恢复为直连状态。

> 💡 **WSL2 用户提示**：如果客户端跑在 WSL2 里、CC-Switch 跑在 Windows 上，在「设置 → 本地路由」将监听地址改为 `0.0.0.0`、「连接地址」填 Windows 的 WSL 网卡 IP，并在 Windows 防火墙放行 `15721` 端口即可。

---

## 第十二步：备份与常见避坑

- **首次修改自动备份**：CC-Switch 第一次改写任何工具的配置文件前，会自动把你的原文件备份到 `~/.cc-switch/backups/live-first-write/`，不怕改坏。
- **换电脑迁移配置**：进入「设置 → 数据 → 数据管理」点击 **导出 SQL 备份**，在新电脑导入即可恢复全部供应商、MCP、Skills、Prompts 和定价设置。
- **环境变量冲突**：如果你之前在系统环境变量（`~/.zshrc` / `~/.bashrc` / Windows 系统环境变量）里手动写死过 `OPENAI_BASE_URL` 或 `ANTHROPIC_BASE_URL`，可能会覆盖 CC-Switch 写入的配置文件！如果发现切换不生效，请检查并删掉旧的环境变量，重启终端再试。

---

## ❓ 常见问题 FAQ

### Q: 为什么用量查询一直报错或显示失败？
A: 按顺序检查 4 项：① 预设模板是否选了 **NewAPI**；② 填的是 **个人安全设置** 里的 **访问令牌**（不是 `sk-` 开头的 API Key）；③ **User ID** 是否填对；④ **Base URL** 填的是 `https://api.quickapi.store`（不要加 `/v1`）。

### Q: 切换供应商后，工具里怎么没变化？
A: Claude Code 支持热读取；**Codex、Gemini CLI、Grok Build、Claude Desktop、Antigravity 桌面版** 切换后必须**完全退出并重新打开**才会生效。另外检查是否被系统环境变量覆盖。

### Q: 支付充值有什么注意事项？
A: 支付充值**必须使用** `https://api.quickapi.store` 打开官网操作，只有该地址与支付网关做过校验。

### Q: 不想用 CC-Switch，或者我是无桌面 Linux 服务器怎么办？
A: 请直接查看 [全 21 款热门工具手动配置手册](./manual-config.md)，每一款工具都写明了完整安装命令、配置文件路径和可直接复制的配置模板。
