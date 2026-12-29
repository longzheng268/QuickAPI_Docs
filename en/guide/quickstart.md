---
title: Quick Start
icon: rocket
order: 1
---

# Beginner Quick Start (From Opening the Website)

Never used an API before? No problem! In about **5 minutes**, you will have QuickAPI working inside your favorite AI app or coding tool.

> **The only 3 things you ever need** to connect QuickAPI to any AI software:
> 1. **API URL (Base URL / Endpoint)** — tells the app where to send requests (⚠️ **#1 mistake! Read Step 4 carefully.**)
> 2. **API Key** — your personal secret key starting with `sk-`
> 3. **Model Name (Model ID)** — the exact AI model you want to use, e.g. `gpt-4o-mini`

---

## Step 1: Open the Website & Register

Open [https://api.quickapi.store](https://api.quickapi.store) in your browser (**always use this address to register, log in, and recharge**).

<img src="../../public/images/quickstart/register-page.png" alt="Registration Page" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 Enter your email and password, click **Register**, and log in to the console.

## Step 2: Top Up Your Balance

QuickAPI is **pay-as-you-go** (no monthly subscription required). After logging in, open the **Recharge** page in the console and add credit as needed.

::: warning ⚠️ Payment Reminder
Payment **must use** `https://api.quickapi.store`. Only this address has been verified with the payment gateway.
:::

See [Pricing](../pricing/) for billing details and multiplier explanation.

## Step 3: Create & Copy Your API Key

In the left menu of the console, go to **API Keys**:

<img src="../../public/images/quickstart/api-keys-page.png" alt="API Keys Page" style="border-radius:8px;border:1px solid var(--border-color);" />

1. Click **Create**
2. Give it any name (e.g., `my-laptop`) and confirm
3. Copy the generated key — it starts with `sk-` (for example: `sk-xxxxxxxxxxxxxxxx`)

<MacosWindow title="⚠️ 2 Common Beginner Mistakes" variant="warning">

1. **No extra spaces**: When pasting the key, make sure there are no leading or trailing spaces/newlines.
2. **Do not confuse API Key with Access Token**:
   - **API Key** (created on `API Keys`, starts with `sk-`): used to **chat / call AI models**.
   - **Access Token** (found in `Personal Security Settings`): only used to **check account balance** in tools like CC-Switch. It cannot be used for chat!

</MacosWindow>

---

## Step 4: Copy the Right API URL (Most Important!)

**90% of setup errors happen here.** Different apps expect different URL formats:

- **Most AI apps (especially many Chinese desktop clients)** require **`/v1`** at the end. Leaving it out causes errors!
- **WorkBuddy** and some similar tools require the **full Chat Completions protocol URL** (`/v1/chat/completions`). Just `/v1` is not enough for them!
- Only a few apps explicitly say they append `/v1` automatically.

### The 3 URL Formats at a Glance

| Format | Default URL (Copy Directly) | Which Apps Use It |
|--------|-----------------------------|-------------------|
| **① With `/v1` (Most Common!)** | `https://api.quickapi.store/v1` | **Most apps**, OpenAI SDK, CC-Switch, Cherry Studio, Chatbox, NextChat, LobeChat, translation plugins, and most **Chinese AI clients** |
| **② Full Chat Completions URL** | `https://api.quickapi.store/v1/chat/completions` | **WorkBuddy** and any app asking for the full "Request URL / Endpoint / Chat Compatible URL" |
| **③ Root Domain (No `/v1`)** | `https://api.quickapi.store` | Opening the website/recharge in a browser, or apps that explicitly state they auto-append `/v1` |

::: tip 💡 Still getting a `404` error? 3-Second Fix:
1. If you entered `https://api.quickapi.store` → **add `/v1`** → `https://api.quickapi.store/v1`
2. If you entered `https://api.quickapi.store/v1` and still get `404` → **use the full URL** → `https://api.quickapi.store/v1/chat/completions` (e.g., **WorkBuddy**)
3. If the error mentions `/v1/v1` → the app already appends `/v1`, so **remove your extra `/v1`**
4. Check that it starts with `https://` and has **no trailing space or extra slash**
:::

### All 4 Access Nodes (Choose by Region)

Most users can stick with the first (default) row. If it feels slow, swap the domain prefix with another node below (**keep `/v1` or `/v1/chat/completions` at the end**):

| Access Method | Base URL (with `/v1`) | Full Chat URL | Best For |
|--------------|----------------------|---------------|----------|
| Direct to Alibaba Cloud ESA (**Default**) | `https://api.quickapi.store/v1` | `https://api.quickapi.store/v1/chat/completions` | General / Default |
| Beijing Tencent Cloud → Alibaba Cloud ESA | `https://api-bj.quickapi.store/v1` | `https://api-bj.quickapi.store/v1/chat/completions` | North China |
| Hong Kong Cloudflare Tunnel | `https://quickapi.lz-0315.com/v1` | `https://quickapi.lz-0315.com/v1/chat/completions` | Overseas / HK |
| IX Direct Link to Tencent Cloud | `https://api-bj.lz-0315.com/v1` | `https://api-bj.lz-0315.com/v1/chat/completions` | IX backbone direct to Beijing |

---

## Step 5: Pick the Exact Model Name (Model ID)

Do not type informal names like "GPT4" or "DeepSeek". Copy the **exact model ID** supported by the platform (case-sensitive, e.g., `gpt-4o-mini`).

- Check the **Model Square** in the console or the [Models](../api/models.md) page and copy the exact ID.

---

## Step 6: Paste Into Your App & Start Using!

### Option A: Desktop Chat / Office Apps (Easiest for Beginners)

Open your app's **Settings → Model Provider / Custom API (select OpenAI-compatible)** and fill in the 3 fields:

- **Cherry Studio / Chatbox / NextChat / LobeChat, etc.**:
  - API Base URL: `https://api.quickapi.store/v1`
  - API Key: your `sk-...` key
  - Model Name: e.g. `gpt-4o-mini` (copy from Model Square)
- **WorkBuddy (or any app requiring the full endpoint URL)**:
  - Protocol: **OpenAI Chat Compatible**
  - Endpoint URL: `https://api.quickapi.store/v1/chat/completions` (**full URL required!**)
  - API Key: your `sk-...` key
  - Model Name: exact ID from Model Square

### Option B: AI Coding Tools (Codex / Claude Code / OpenCode / VSCode Plugins)

- **Easiest way (Windows / macOS)**: Use [CC-Switch One-Click Configuration](./one-click-config.md) — set it up once for all tools.
- **Linux or manual setup**: Follow the [Manual Configuration Guide](./manual-config.md).

### Option C: Developer Quick Test (Code)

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

---

## Need Help? / Next Steps

- Getting `404`, `401`, `model_not_found`, or connection errors? → See [Error Handling & Troubleshooting](./errors.md)
- One-click setup for coding tools → [One-Click Configuration](./one-click-config.md)
- Difference between API Key and Access Token → [Authentication](./authentication.md)
- Available models and full API docs → [Models](../api/models.md) | [API Reference](../api/)
