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

## 👋 第一次来？3 步直接上手

不用懂代码也能用！把 QuickAPI 理解成一个「AI 总开关」：注册一个账号、拿一串密钥（API Key），就能在各类 AI 软件里使用 GPT、Claude、Gemini、DeepSeek、Kimi、Qwen 等模型。

1. **打开官网注册并充值**：访问 [https://api.quickapi.store](https://api.quickapi.store) 注册账号，按需充值（支持按量计费）。
2. **创建 API Key**：登录后进入 **API Keys** 页面，点击创建，复制那串以 `sk-` 开头的密钥（别带空格）。
3. **抄对地址填进软件**：在你的 AI 软件里填入下面对应的**接口地址** + **API Key** + **模型名称**，即可开始对话。

👉 **完全没用过？** 请直接看 [零基础新手入门教程 →](/zh/guide/quickstart.html)

## 🌐 接入地址（⚠️ 注意 `/v1`！）

不同软件要求的地址格式不一样，**很多国产 AI 软件不加 `/v1` 会直接报错用不了**，而 **WorkBuddy** 等少数软件需要填**完整 Chat 兼容协议地址**。请对照填写：

| 接入节点 | 常用地址（带 `/v1`，绝大多数软件填这个） | 完整 Chat 协议地址（WorkBuddy 等填这个） | 适用地区 |
|---------|------------------------------------------|----------------------------------------|---------|
| 直接到阿里云 ESA（**默认推荐**） | `https://api.quickapi.store/v1` | `https://api.quickapi.store/v1/chat/completions` | 全国通用 |
| 北京腾讯云 → 阿里云 ESA | `https://api-bj.quickapi.store/v1` | `https://api-bj.quickapi.store/v1/chat/completions` | 华北地区推荐 |
| 香港 Cloudflare Tunnel | `https://quickapi.lz-0315.com/v1` | `https://quickapi.lz-0315.com/v1/chat/completions` | 海外/港澳台推荐 |
| IX 直链腾讯云服务器 | `https://api-bj.lz-0315.com/v1` | `https://api-bj.lz-0315.com/v1/chat/completions` | IX 骨干网直连北京腾讯云 |

::: tip 💡 不确定该填哪个？记住 3 秒判断法
- **默认先填带 `/v1` 的地址**：`https://api.quickapi.store/v1`（大多数客户端、国产软件、OpenAI 兼容插件都是这个）
- **报错 `404` 或提示接口不对**：换成完整地址 `https://api.quickapi.store/v1/chat/completions`（如 **WorkBuddy**）
- **软件明确写了“会自动拼接 `/v1`”或出现 `/v1/v1`**：才去掉 `/v1`，只填 `https://api.quickapi.store`
:::

::: warning ⚠️ 支付重要提醒
注册登录、充值支付**必须使用** `https://api.quickapi.store`，只有该地址与支付网关做过校验。
如使用其他地址进行支付，需联系客服处理。
:::

## 🚀 开发者代码示例

如果你是开发者，QuickAPI 兼容 OpenAI SDK，只需修改 `base_url`（带 `/v1`）和 `api_key` 即可开始使用：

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

## 📖 文档导航

- [零基础快速开始](/zh/guide/quickstart.html) - 从刚打开网页开始，一步步教你配置
- [使用指南](/zh/guide/) - 一键配置（CC-Switch）、手动配置与常见排查
- [API 接口](/zh/api/) - 详细的 API 接口文档
- [模型列表](/zh/api/models.html) - 获取当前可用的 AI 模型列表
- [价格说明](/zh/pricing/) - 计费方式和价格详情
