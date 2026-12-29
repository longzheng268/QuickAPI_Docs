---
title: 使用指南
icon: lightbulb
---

# 使用指南 — QuickAPI\_快快API网络商店

欢迎使用 QuickAPI！**即使你从来没有配置过 API**，跟着下面顺序看一遍，也可以顺利上手。

## 第一次打开？按这个顺序看

1. [快速开始（零基础必看）](./quickstart.md) — 从刚打开网页注册、充值、创建 Key，到教你怎么把地址填进软件
2. [一键配置（CC-Switch 完整指南）](./one-click-config.md) — 统一管理 QuickAPI、**应用管理、额度查询、MCP、Skills、Prompts、会话管理**
3. [手动配置（全 21 款热门工具）](./manual-config.md) — 覆盖 Claude Code、Claude Desktop、Codex、Gemini CLI、Grok Build、Antigravity、OpenCode、Hermes、Pi、MiniMax Code、Kimi Code、DeepSeek Harness、Oh My Pi、GitHub Copilot CLI、WorkBuddy、CodeBuddy CLI、ZCode、Qoder CLI、Step Code、MIMODesktop、mimocode
4. [认证方式](./authentication.md) — 分清 **API Key** 和 **访问令牌**，避免填错
5. [错误处理与新手排查](./errors.md) — 遇到 `404`、`401`、连不上？按现象直接查解决方案
6. [Skills 使用说明](./skills.md) — 在工具中启用扩展技能

## 最重要的事：填哪个 API 地址？

新手最常踩的坑就是**漏写 `/v1`**，或者在需要完整路径的软件里只填了域名。请先分清这 3 种格式：

| 格式 | 默认地址示例 | 什么时候用 |
|------|-------------|-----------|
| **带 `/v1`（最常用！）** | `https://api.quickapi.store/v1` | **绝大多数软件**、OpenAI SDK、以及大量**国产 AI 软件**（如 Cherry Studio、Chatbox、NextChat 等） |
| **完整 Chat 兼容协议地址** | `https://api.quickapi.store/v1/chat/completions` | **WorkBuddy** 等要求填写完整「请求地址 / 接口地址 / Chat Endpoint」的软件 |
| **根地址（不带 `/v1`）** | `https://api.quickapi.store` | 浏览器打开官网/充值登录，或明确说明“会自动补全 `/v1`”的软件 |

### 全部接入节点（均已补齐 `https://` 和 `/v1`）

| 接入节点 | 常用地址（带 `/v1`） | 完整 Chat 地址 | 适用场景 |
|---------|---------------------|---------------|---------|
| 直接到阿里云 ESA（**默认推荐**） | `https://api.quickapi.store/v1` | `https://api.quickapi.store/v1/chat/completions` | 全国通用 |
| 北京腾讯云 → 阿里云 ESA | `https://api-bj.quickapi.store/v1` | `https://api-bj.quickapi.store/v1/chat/completions` | 华北地区用户 |
| 香港 Cloudflare Tunnel | `https://quickapi.lz-0315.com/v1` | `https://quickapi.lz-0315.com/v1/chat/completions` | 海外/港澳台用户 |
| IX 直链腾讯云服务器 | `https://api-bj.lz-0315.com/v1` | `https://api-bj.lz-0315.com/v1/chat/completions` | IX 骨干网直连北京腾讯云 |

::: tip 💡 给开发者的技术说明
QuickAPI 兼容 OpenAI API 格式规范（`POST`、`Content-Type: application/json`、`Authorization: Bearer YOUR_API_KEY`、UTF-8 JSON 响应）。使用 OpenAI 官方 SDK 时，将 `base_url` 设为 `https://api.quickapi.store/v1` 即可。
:::
