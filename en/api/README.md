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

### Access Points (⚠️ Note `/v1` vs Full URL)

| Access Method | Root Domain | OpenAI-Compatible Base URL (**Most Apps, with `/v1`**) | Full Chat URL (**WorkBuddy**, etc.) |
|--------------|-------------|--------------------------------------------------------|-------------------------------------|
| Default (recommended) | `https://api.quickapi.store` | `https://api.quickapi.store/v1` | `https://api.quickapi.store/v1/chat/completions` |
| Beijing Node | `https://api-bj.quickapi.store` | `https://api-bj.quickapi.store/v1` | `https://api-bj.quickapi.store/v1/chat/completions` |
| Hong Kong Node | `https://quickapi.lz-0315.com` | `https://quickapi.lz-0315.com/v1` | `https://quickapi.lz-0315.com/v1/chat/completions` |
| IX Direct Link | `https://api-bj.lz-0315.com` | `https://api-bj.lz-0315.com/v1` | `https://api-bj.lz-0315.com/v1/chat/completions` |

::: tip 💡 Which URL should I use?
- **Most apps, Chinese AI clients, and the OpenAI SDK** require `/v1` — omitting it will cause errors.
- **WorkBuddy** and similar apps asking for the full endpoint require `/v1/chat/completions`.
- The endpoint paths listed in the tables above (e.g., `/v1/chat/completions`) are appended to the **Root Domain**.
:::

### Request Format

- **Content-Type**: `application/json`
- **Encoding**: UTF-8
- **Method**: POST (except Models which is GET)

::: warning ⚠️ Payment Reminder
Payment **must use** `https://api.quickapi.store`. Only this address has been verified with the payment gateway.
:::
