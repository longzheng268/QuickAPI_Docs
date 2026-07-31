---
home: true
title: QuickAPI 文档中心
heroText: QuickAPI
tagline: 快速、稳定、高效的 AI 大模型 API 服务平台
heroFullScreen: true
actions:
  - text: 快速开始 →
    link: /zh/guide/
    type: primary
  - text: API 接口
    link: /zh/api/
    type: default
features:
  - title: 多节点接入
    details: 北京腾讯云、阿里云 ESA、香港 Cloudflare Tunnel、IX 直链，多种接入方式满足不同地区需求
  - title: 统一 API 格式
    details: 兼容 OpenAI、Anthropic、Gemini 等主流 API 格式，无需修改代码即可快速接入
  - title: 丰富的模型
    details: 支持 DeepSeek-V4-Pro、Kimi-K3、GPT-5.4、Claude-4.6、Gemini-3.1-Pro、Qwen3.6、GLM-5.1 等最新主流大模型
  - title: 按量计费
    details: 灵活的计费方式，按 Token 用量付费，无最低消费限制
footer: MIT Licensed | Copyright © 2025-2026 QuickAPI
---

<AnimatedBackground />

## 🚀 快速接入

QuickAPI 提供与 OpenAI 兼容的 API 接口，您只需修改 `base_url` 和 `api_key` 即可开始使用。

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

## 🌐 接入地址

| 接入方式 | 地址 | 说明 |
|---------|------|------|
| 北京腾讯云 → 阿里云 ESA | `https://api-bj.quickapi.store` | 先到北京腾讯云再到阿里云 ESA |
| 直接到阿里云 ESA | `https://api.quickapi.store` | 默认推荐接入地址 |
| 香港 Cloudflare Tunnel | `https://quickapi.lz-0315.com` | 香港用户推荐 |
| IX 直链腾讯云服务器 | `api-bj.lz-0315.com` | 相当于直连北京腾讯云（通过 IX 骨干网） |

::: warning ⚠️ 支付重要提醒
支付功能**必须使用** `https://api.quickapi.store`，只有该地址与支付网关做过校验。
如使用其他地址进行支付，需联系客服处理。
:::

## 📖 文档导航

- [使用指南](/zh/guide/) - 快速了解如何使用 QuickAPI
- [API 接口](/zh/api/) - 详细的 API 接口文档
- [模型列表](/zh/api/models.html) - 获取当前可用的 AI 模型列表
- [价格说明](/zh/pricing/) - 计费方式和价格详情
