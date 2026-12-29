---
home: true
title: QuickAPI Documentation
heroText: QuickAPI
tagline: Fast, Stable, and Efficient AI LLM API Service Platform
heroFullScreen: true
actions:
  - text: Quick Start →
    link: /en/guide/
    type: primary
  - text: API Reference
    link: /en/api/
    type: default
features:
  - title: Multi-Node Access
    details: Beijing Tencent Cloud, Alibaba Cloud ESA, Hong Kong Cloudflare Tunnel, IX Direct Link - multiple access methods for different regions
  - title: Unified API Format
    details: Compatible with OpenAI, Anthropic, Gemini and other mainstream API formats, quick integration without code changes
  - title: Rich Model Selection
    details: Support for mainstream LLMs including DeepSeek-V4-Pro, Kimi-K3, GPT-5.4, Claude-4.6, Gemini-3.1-Pro, Qwen3.6, GLM-5.1 and more
  - title: Pay-as-you-go
    details: Flexible billing based on token usage, no minimum consumption limit
footer: MIT Licensed | Copyright © 2025-2026 QuickAPI
---

<AnimatedBackground />

## 👋 New Here? Get Started in 3 Steps

No coding required! Think of QuickAPI as a "universal AI switch": register one account, grab one API Key, and use GPT, Claude, Gemini, DeepSeek, Kimi, Qwen, and more inside almost any AI app.

1. **Register & Recharge**: Open [https://api.quickapi.store](https://api.quickapi.store), create an account, and top up as needed (pay-as-you-go).
2. **Create an API Key**: Log in, go to **API Keys**, click Create, and copy the key starting with `sk-` (no extra spaces).
3. **Paste the Right URL into Your App**: Enter the matching **API URL** + **API Key** + **Model Name** in your AI software and start chatting.

👉 **Brand new to APIs?** Follow the [Beginner Step-by-Step Guide →](/en/guide/quickstart.html)

## 🌐 Access Points (⚠️ Pay Attention to `/v1`!)

Different apps expect different URL formats. **Many AI clients (especially Chinese desktop apps) fail if you omit `/v1`**, while some tools like **WorkBuddy** require the **full Chat Completions URL**. Use the table below:

| Access Node | Base URL (with `/v1`, **most apps use this**) | Full Chat URL (for **WorkBuddy**, etc.) | Best For |
|-------------|----------------------------------------------|----------------------------------------|----------|
| Direct to Alibaba Cloud ESA (**Default**) | `https://api.quickapi.store/v1` | `https://api.quickapi.store/v1/chat/completions` | General / Default |
| Beijing Tencent Cloud → Alibaba Cloud ESA | `https://api-bj.quickapi.store/v1` | `https://api-bj.quickapi.store/v1/chat/completions` | North China |
| Hong Kong Cloudflare Tunnel | `https://quickapi.lz-0315.com/v1` | `https://quickapi.lz-0315.com/v1/chat/completions` | Hong Kong / Overseas |
| IX Direct Link to Tencent Cloud | `https://api-bj.lz-0315.com/v1` | `https://api-bj.lz-0315.com/v1/chat/completions` | IX backbone direct to Beijing |

::: tip 💡 Not Sure Which URL to Enter? 3-Second Rule
- **Start with `/v1`**: `https://api.quickapi.store/v1` (most apps, OpenAI-compatible plugins, and Chinese clients expect this)
- **Getting a `404` or endpoint error?**: Switch to the full URL `https://api.quickapi.store/v1/chat/completions` (e.g., **WorkBuddy**)
- **Only omit `/v1`** (`https://api.quickapi.store`) if the app says it appends `/v1` automatically or you see `/v1/v1` in an error
:::

::: warning ⚠️ Payment Reminder
Login and payment **must use** `https://api.quickapi.store`. Only this address has been verified with the payment gateway.
If you use other addresses for payment, please contact customer service.
:::

## 🚀 Quick Code Example (Developers)

QuickAPI provides OpenAI-compatible API interfaces. Just modify `base_url` (with `/v1`) and `api_key` to get started:

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://api.quickapi.store/v1",
    api_key="your-api-key"
)

response = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[{"role": "user", "content": "Hello!"}]
)
print(response.choices[0].message.content)
```

## 📖 Documentation

- [Beginner Quick Start](/en/guide/quickstart.html) - Step-by-step from first opening the site
- [Guide](/en/guide/) - One-click setup (CC-Switch), manual config, and troubleshooting
- [API Reference](/en/api/) - Detailed API documentation
- [Models](/en/api/models.html) - Get available AI models (OpenAI / Anthropic compatible)
- [Pricing](/en/pricing/) - Billing and exchange rate explanation
