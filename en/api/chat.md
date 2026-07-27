---
title: Chat Completions
icon: comments
order: 1
---

# Chat Completions

Create chat completions, fully compatible with OpenAI's Chat Completions API.

## Endpoint

- **URL**: `/v1/chat/completions`
- **Method**: POST
- **Auth**: API Key required

## Request Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `model` | string | Yes | Model ID, e.g., `gpt-4o-mini` |
| `messages` | array | Yes | Message list |
| `temperature` | number | No | Temperature, 0-2, default 1 |
| `max_tokens` | integer | No | Max tokens to generate |
| `top_p` | number | No | Nucleus sampling, 0-1 |
| `stream` | boolean | No | Stream output, default false |

## Example

```bash
curl https://api.quickapi.store/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o-mini",
    "messages": [
      {"role": "user", "content": "Hello"}
    ]
  }'
```

## Python Example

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
