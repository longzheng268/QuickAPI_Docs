---
title: Quick Start
icon: rocket
order: 1
---

# Quick Start — QuickAPI\_快快API网络商店

This guide will help you integrate QuickAPI in 5 minutes.

## 1. Register an Account

Visit [QuickAPI](https://api.quickapi.store) to register an account.

<img src="../../public/images/quickstart/register-page.png" alt="Registration Page" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 Fill in your email and password, then click **Register** to create an account.

## 2. Get API Key

After login, go to the **API Keys** page in the console to create your API Key.

<img src="../../public/images/quickstart/api-keys-page.png" alt="API Keys Page" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 Click the **Create** button to generate a new API Key. Copy and save it securely.

<MacosWindow title="⚠️ Security Tip" variant="warning">

Keep your API Key safe and never share it with others. If you suspect a leak, regenerate it immediately.

</MacosWindow>

## 3. Make Your First Request

<CodeTabs :tabs="['curl', 'Python', 'Node.js']">
<template #tab-0>

<MacosWindow title="Terminal — curl Request">

```bash
curl https://api.quickapi.store/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o-mini",
    "messages": [
      {"role": "user", "content": "Hello, introduce yourself"}
    ]
  }'
```

</MacosWindow>

</template>
<template #tab-1>

<MacosWindow title="Terminal — Python (OpenAI SDK)">

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://api.quickapi.store/v1",
    api_key="YOUR_API_KEY"
)

response = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[
        {"role": "user", "content": "Hello, introduce yourself"}
    ]
)

print(response.choices[0].message.content)
```

</MacosWindow>

</template>
<template #tab-2>

<MacosWindow title="Terminal — Node.js">

```javascript
import OpenAI from 'openai';

const client = new OpenAI({
    baseURL: 'https://api.quickapi.store/v1',
    apiKey: 'YOUR_API_KEY'
});

const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
        { role: 'user', content: 'Hello, introduce yourself' }
    ]
});

console.log(response.choices[0].message.content);
```

</MacosWindow>

</template>
</CodeTabs>

## 4. Choose Access Point

Select the optimal access point based on your network environment:

| Access Method | URL | Description |
|--------------|-----|-------------|
| Beijing Tencent Cloud → Alibaba Cloud ESA | `https://api-bj.quickapi.store` | Recommended for North China |
| Direct to Alibaba Cloud ESA | `https://api.quickapi.store` | **Default recommended** |
| Hong Kong Cloudflare Tunnel | `https://quickapi.lz-0315.com` | Recommended for overseas |
| IX Direct Link | `api-bj.lz-0315.com` | Recommended for Equivalent to direct connection to Beijing Tencent Cloud (via IX backbone) |

Just replace the `base_url` with the corresponding address.

## Next Steps

- Read [Authentication](./authentication.md) for more API Key usage
- Read [API Reference](../api/) for complete API documentation
- Read [Models](../models/) for available AI models
