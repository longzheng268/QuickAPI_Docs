---
title: API 接口
icon: code
order: 0
---

# API 接口

QuickAPI 提供多种 API 接口，兼容 OpenAI、Anthropic、Gemini 等主流格式。

## 接口列表

### OpenAI 兼容接口

| 接口 | 路径 | 说明 |
|------|------|------|
| [聊天补全](./chat.md) | `/v1/chat/completions` | OpenAI Chat Completions API |
| [Responses](./responses.md) | `/v1/responses` | OpenAI Responses API（新一代） |
| [Response 压缩](./responses-compact.md) | `/v1/responses/compact` | 压缩对话历史，降低 token 消耗 |
| [图像生成](./images.md) | `/v1/images/generations` | OpenAI DALL-E 图像生成 |
| [向量化](./embeddings.md) | `/v1/embeddings` | OpenAI Embeddings 文本向量化 |

### Anthropic 兼容接口

| 接口 | 路径 | 说明 |
|------|------|------|
| [Anthropic Messages](./messages.md) | `/v1/messages` | Anthropic Claude Messages API |

### Google Gemini 接口

| 接口 | 路径 | 说明 |
|------|------|------|
| [Gemini](./gemini.md) | `/v1beta/models/{model}:generateContent` | Google Gemini 内容生成 |

### 其他接口

| 接口 | 路径 | 说明 |
|------|------|------|
| [Jina Rerank](./rerank.md) | `/v1/rerank` | 搜索结果重排序 |
| [模型列表](./models.md) | `/v1/models` | 获取可用模型列表 |
| [用户信息](./user.md) | `/v1/user` | 查询用户余额和用量 |

## 通用说明

### 认证方式

所有 API 接口均需要认证，支持以下方式：

1. **Bearer Token**（推荐）：`Authorization: Bearer YOUR_API_KEY`
2. **x-api-key**（Anthropic 接口推荐）：`x-api-key: YOUR_API_KEY`

### 接入地址（⚠️ 注意区分是否带 `/v1`）

| 接入方式 | 根域名（不带路径） | OpenAI 兼容 Base URL（**常用，带 `/v1`**） | 完整 Chat 协议地址（**WorkBuddy 等**） |
|---------|-------------------|-------------------------------------------|---------------------------------------|
| 默认（推荐） | `https://api.quickapi.store` | `https://api.quickapi.store/v1` | `https://api.quickapi.store/v1/chat/completions` |
| 北京节点 | `https://api-bj.quickapi.store` | `https://api-bj.quickapi.store/v1` | `https://api-bj.quickapi.store/v1/chat/completions` |
| 香港节点 | `https://quickapi.lz-0315.com` | `https://quickapi.lz-0315.com/v1` | `https://quickapi.lz-0315.com/v1/chat/completions` |
| IX 直链 | `https://api-bj.lz-0315.com` | `https://api-bj.lz-0315.com/v1` | `https://api-bj.lz-0315.com/v1/chat/completions` |

::: tip 💡 选哪个地址？
- **大多数客户端、国产 AI 软件、OpenAI SDK** 请使用带 `/v1` 的地址，不加 `/v1` 会报错。
- **WorkBuddy** 等要求完整接口地址的软件，请使用完整路径 `/v1/chat/completions`。
- 本文档下方接口路径（如 `/v1/chat/completions`）均是拼接在**根域名**后面的完整路径。
:::

### 请求格式

- **Content-Type**: `application/json`
- **字符编码**: UTF-8
- **请求方法**: POST（除模型列表为 GET）

::: warning ⚠️ 支付重要提醒
支付功能**必须使用** `https://api.quickapi.store`，只有该地址与支付网关做过校验。
:::
