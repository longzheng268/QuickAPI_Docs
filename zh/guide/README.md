---
title: 使用指南
icon: lightbulb
---

# 使用指南 — QuickAPI\_快快API网络商店

欢迎使用 QuickAPI！本指南将帮助您快速上手并充分利用我们的 AI 大模型 API 服务。

## 目录

- [快速开始](./quickstart.md) - 5 分钟内完成接入
- [CC-Switch 接入](./cc-switch.md) - 通过 CC-Switch 接入 Codex、Claude Code、VSCode 等工具
- [手动配置](./manual-config.md) - 特殊环境下直接编辑配置文件接入
- [认证方式](./authentication.md) - 了解 API Key 的使用
- [错误处理](./errors.md) - 常见错误码和解决方案

## 基本概念

### API 地址

QuickAPI 提供多个接入地址，您可以根据所在地区和需求选择：

| 接入方式 | 地址 | 适用场景 |
|---------|------|---------|
| 北京腾讯云 → 阿里云 ESA | `https://api-bj.quickapi.store` | 华北地区用户 |
| 直接到阿里云 ESA | `https://api.quickapi.store` | **默认推荐**，全国通用 |
| 香港 Cloudflare Tunnel | `https://quickapi.lz-0315.com` | 海外/港澳台用户 |
| IX 直链腾讯云服务器 | `api-bj.lz-0315.com` | 相当于直连北京腾讯云（通过 IX 骨干网） |

### 请求格式

所有 API 请求均遵循 OpenAI API 格式规范：

- **请求方法**: POST
- **Content-Type**: `application/json`
- **认证方式**: Bearer Token (API Key)
- **字符编码**: UTF-8

### 响应格式

API 返回标准的 JSON 格式数据，与 OpenAI API 响应格式完全一致。

::: tip 💡 提示
QuickAPI 完全兼容 OpenAI SDK，您可以直接使用 OpenAI 官方 SDK 进行接入，只需修改 `base_url` 即可。
:::
