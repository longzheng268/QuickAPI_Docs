---
title: API Reference
icon: code
order: 0
---

# API Reference

QuickAPI provides multiple API interfaces, compatible with OpenAI, Anthropic, Gemini, and other mainstream formats.

## Endpoint List

### OpenAI Compatible

| Endpoint | Path | Description |
|----------|------|-------------|
| [Chat Completions](./chat.md) | `/v1/chat/completions` | OpenAI Chat Completions API |
| [Responses](./responses.md) | `/v1/responses` | OpenAI Responses API (next-gen) |
| [Response Compaction](./responses-compact.md) | `/v1/responses/compact` | Compress conversation history to reduce token usage |
| [Image Generation](./images.md) | `/v1/images/generations` | OpenAI DALL-E image generation |
| [Embeddings](./embeddings.md) | `/v1/embeddings` | OpenAI Embeddings text vectorization |

### Anthropic Compatible

| Endpoint | Path | Description |
|----------|------|-------------|
| [Anthropic Messages](./messages.md) | `/v1/messages` | Anthropic Claude Messages API |

### Google Gemini

| Endpoint | Path | Description |
|----------|------|-------------|
| [Gemini](./gemini.md) | `/v1beta/models/{model}:generateContent` | Google Gemini content generation |

### Other Endpoints

| Endpoint | Path | Description |
|----------|------|-------------|
| [Jina Rerank](./rerank.md) | `/v1/rerank` | Search result re-ranking |
| [Models](./models.md) | `/v1/models` | Get available model list |
| [User](./user.md) | `/v1/user` | Query user balance and usage |

## Common Notes

### Authentication

All API endpoints require authentication:

1. **Bearer Token** (recommended): `Authorization: Bearer YOUR_API_KEY`
2. **x-api-key** (recommended for Anthropic): `x-api-key: YOUR_API_KEY`

### Access Points

| Access Method | URL | Description |
|--------------|-----|-------------|
| Default (recommended) | `https://api.quickapi.store` | Direct to Alibaba Cloud ESA |
| Beijing Node | `https://api-bj.quickapi.store` | Beijing Tencent Cloud → Alibaba Cloud ESA |
| Hong Kong Node | `https://quickapi.lz-0315.com` | Hong Kong Cloudflare Tunnel |
| IX Direct Link | `api-bj.lz-0315.com` | IX direct to Beijing Tencent Cloud |

### Request Format

- **Content-Type**: `application/json`
- **Encoding**: UTF-8
- **Method**: POST (except Models which is GET)

::: warning ⚠️ Payment Reminder
Payment **must use** `https://api.quickapi.store`. Only this address has been verified with the payment gateway.
:::
