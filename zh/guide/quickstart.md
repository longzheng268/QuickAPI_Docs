---
title: 快速开始
icon: rocket
order: 1
---

# 零基础快速开始（从刚打开网站开始）

完全没用过 API？没关系！看完这一页，你只需要 **5 分钟** 就能把 QuickAPI 接到自己的 AI 软件里开始聊天或写代码。

> **先记住一个核心概念**：在任何 AI 软件里接入 QuickAPI，通常只需要填 **3 样东西**：
> 1. **接口地址（Base URL / Endpoint）** — 告诉软件去哪儿找 AI（⚠️ **最容易填错，下面有详细对照！**）
> 2. **API Key（密钥）** — 你的「通行证」，以 `sk-` 开头
> 3. **模型名称（Model）** — 你想用的具体 AI 名字，比如 `gpt-4o-mini`

---

## 第 1 步：打开官网并注册账号

在浏览器打开 [https://api.quickapi.store](https://api.quickapi.store)（**注意：注册、登录、充值都请用这个地址**）。

<img src="../../public/images/quickstart/register-page.png" alt="注册页面" style="border-radius:8px;border:1px solid var(--border-color);" />

> 👆 填写邮箱和密码，点击 **注册** 按钮创建账号，然后登录控制台。

## 第 2 步：充值额度

QuickAPI 采用**按量计费**（用多少扣多少，没有月费门槛）。登录后在控制台进入 **充值** 页面，按需充值即可。

::: warning ⚠️ 充值重要提醒
支付功能**必须使用** `https://api.quickapi.store` 打开官网进行支付，只有该地址与支付网关做过校验。
:::

想了解计费方式？可以查看 [价格说明](../pricing/)。

## 第 3 步：创建并复制 API Key（密钥）

登录后，在控制台左侧菜单点击 **API Keys** 页面：

<img src="../../public/images/quickstart/api-keys-page.png" alt="API Keys 页面" style="border-radius:8px;border:1px solid var(--border-color);" />

1. 点击 **创建**（新建令牌）按钮
2. 名字随便填（比如「我的电脑」），其他保持默认，点击确定
3. 在列表里找到刚才创建的 Key，点击**复制**

复制出来的格式一般像这样：`sk-xxxxxxxxxxxxxxxxxxxxxxxx`

<MacosWindow title="⚠️ 新手最容易踩的 2 个坑" variant="warning">

1. **不要多复制空格**：粘贴进软件时，检查开头和结尾有没有多出空格或换行。
2. **分清「API Key」和「访问令牌」**：
   - **API Key**（在 `API Keys` 页面生成，以 `sk-` 开头）：用来在软件里**调用 AI 对话**。
   - **访问令牌**（在 `个人安全设置` 页面生成）：只用来在 CC-Switch 等工具里**查询账户余额**，不能用来对话！

</MacosWindow>

---

## 第 4 步：抄对你的接口地址（最关键！必看！）

**这是新手 90% 报错的原因！** 不同软件对「接口地址」的要求不一样：

- **很多国产 AI 软件**（以及大部分 OpenAI 兼容工具）**必须加 `/v1`**，不加会直接报错用不了。
- **WorkBuddy** 等少数软件要求把 **Chat 兼容协议地址写完整**（也就是 `/v1/chat/completions`），只填 `/v1` 也会报错。
- 只有极少数软件明确写了“会自动拼接 `/v1`”时，才不用加 `/v1`。

### 3 种地址格式对照表

| 地址格式 | 默认地址（直接复制） | 适用于哪些软件 |
|---------|--------------------|--------------|
| **① 带 `/v1`（最常用！）** | `https://api.quickapi.store/v1` | **绝大多数软件**、OpenAI SDK、CC-Switch、Cherry Studio、Chatbox、NextChat、LobeChat、翻译插件及大部分**国产 AI 客户端** |
| **② 完整 Chat 兼容协议地址** | `https://api.quickapi.store/v1/chat/completions` | **WorkBuddy** 等要求填写完整「请求地址 / 接口地址 / Chat Endpoint」的软件 |
| **③ 根地址（不带 `/v1`）** | `https://api.quickapi.store` | 浏览器访问官网/充值，或软件明确提示“会自动在末尾加 `/v1`”的客户端 |

::: tip 💡 填完还是报错 `404`？用 3 秒排查法：
1. 你填的是 `https://api.quickapi.store` → **补上 `/v1`**，改成 `https://api.quickapi.store/v1`
2. 你填的是 `https://api.quickapi.store/v1` 还是报错 → **写完整**，改成 `https://api.quickapi.store/v1/chat/completions`（例如 **WorkBuddy**）
3. 如果报错信息里出现了 `/v1/v1` → 说明软件自己加过一次 `/v1` 了，**去掉你多填的 `/v1`**
4. 检查地址**开头有 `https://`**，**末尾没有多余空格或斜杠 `/`**
:::

### 4 个接入节点（根据地区选）

一般直接用第一行默认地址就行；如果觉得慢或连不上，可以换成下面其他节点（把前缀换掉即可，**记得保留后面的 `/v1` 或 `/v1/chat/completions`**）：

| 接入方式 | 常用地址（带 `/v1`） | 完整 Chat 协议地址 | 推荐场景 |
|---------|---------------------|-------------------|---------|
| 直接到阿里云 ESA（**默认推荐**） | `https://api.quickapi.store/v1` | `https://api.quickapi.store/v1/chat/completions` | 全国通用 |
| 北京腾讯云 → 阿里云 ESA | `https://api-bj.quickapi.store/v1` | `https://api-bj.quickapi.store/v1/chat/completions` | 华北地区用户推荐 |
| 香港 Cloudflare Tunnel | `https://quickapi.lz-0315.com/v1` | `https://quickapi.lz-0315.com/v1/chat/completions` | 海外/港澳台用户推荐 |
| IX 直链腾讯云服务器 | `https://api-bj.lz-0315.com/v1` | `https://api-bj.lz-0315.com/v1/chat/completions` | IX 骨干网直连北京腾讯云 |

---

## 第 5 步：确认模型名称（Model）

在软件里选模型时，不能自己随便写「GPT4」或「DeepSeek」，必须填写平台支持的**准确模型 ID**（注意大小写和连字符，比如 `gpt-4o-mini`）。

- 打开控制台的 **模型广场** 或查看文档中的 [模型列表](../api/models.md)，直接复制模型 ID 即可。

---

## 第 6 步：填进你的软件，开始使用！

### 场景 A：桌面聊天 / 办公软件（纯小白推荐）

打开软件的 **设置 → 模型服务 / 自定义 API（选 OpenAI 兼容）**，把前面准备好的 3 样东西填进去：

- **Cherry Studio / Chatbox / NextChat / LobeChat 等**：
  - API 地址（Base URL）：`https://api.quickapi.store/v1`
  - API Key：你复制的 `sk-...`
  - 模型名称：如 `gpt-4o-mini`（或从模型列表复制）
- **WorkBuddy 等要求完整接口地址的软件**：
  - 协议类型：选择 **OpenAI Chat 兼容协议**
  - 接口地址（Endpoint）：`https://api.quickapi.store/v1/chat/completions`（**必须写完整！**）
  - API Key：你复制的 `sk-...`
  - 模型名称：从模型广场复制准确 ID

### 场景 B：AI 编程工具（Codex / Claude Code / OpenCode / VSCode 插件）

- **最省事的方法（推荐 Windows / macOS 用户）**：使用 [CC-Switch 一键配置](./one-click-config.md)，只需填一次，所有工具自动配好。
- **Linux 或喜欢自己改配置**：参考 [手动配置教程](./manual-config.md)。

### 场景 C：我是开发者，想用代码测试是否通了

<CodeTabs :tabs="['curl', 'Python', 'Node.js']">
<template #tab-0>

<MacosWindow title="终端 — curl 请求">

```bash
curl https://api.quickapi.store/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o-mini",
    "messages": [
      {"role": "user", "content": "你好，请介绍一下你自己"}
    ]
  }'
```

</MacosWindow>

</template>
<template #tab-1>

<MacosWindow title="终端 — Python (OpenAI SDK)">

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://api.quickapi.store/v1",
    api_key="YOUR_API_KEY"
)

response = client.chat.completions.create(
    model="gpt-4o-mini",
    messages=[
        {"role": "user", "content": "你好，请介绍一下你自己"}
    ]
)

print(response.choices[0].message.content)
```

</MacosWindow>

</template>
<template #tab-2>

<MacosWindow title="终端 — Node.js">

```javascript
import OpenAI from 'openai';

const client = new OpenAI({
    baseURL: 'https://api.quickapi.store/v1',
    apiKey: 'YOUR_API_KEY'
});

const response = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
        { role: 'user', content: '你好，请介绍一下你自己' }
    ]
});

console.log(response.choices[0].message.content);
```

</MacosWindow>

</template>
</CodeTabs>

---

## 遇到问题？ / 下一步

- 报错 `404` / `401` / 模型不存在 / 连不上？→ 查看 [常见报错与新手排查](./errors.md)
- 想用 CC-Switch 一键配置编程工具 → 查看 [一键配置](./one-click-config.md)
- 想分清 API Key 和访问令牌 → 查看 [认证方式](./authentication.md)
- 查看全部可用模型和接口 → [模型列表](../api/models.md) | [API 接口](../api/)
