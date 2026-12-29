---
title: 认证方式
icon: key
order: 2
---

# 认证方式

QuickAPI 使用 API Key 进行身份验证。在软件里直接把 Key 粘贴到 **API Key** 输入框即可；如果是自己写代码调用，则需要在 HTTP Header 中携带它。

::: danger ⚠️ 千万别搞混：API Key ≠ 访问令牌！
| 类型 | 长什么样 / 在哪获取 | 用来干什么 |
|------|--------------------|-----------|
| **API Key** | 控制台 → **API Keys**（以 `sk-` 开头） | **调用 AI 对话 / 写代码**（填进软件的 API Key 栏） |
| **访问令牌（Access Token）** | 控制台 → **个人安全设置** | 仅用于 CC-Switch 等工具**查询账户余额**，不能用来对话！ |
:::

## 获取 API Key

1. 登录 [QuickAPI 控制台](https://api.quickapi.store)
2. 进入 **API Keys** 页面
3. 点击 **创建新的 API Key**
4. 为您的 Key 命名（可选，用于区分不同用途）
5. 复制并安全保存您的 API Key

## 使用 API Key

在请求 Header 中使用 Bearer Token 方式携带 API Key：

```http
Authorization: Bearer YOUR_API_KEY
```

### 示例

```bash
curl https://api.quickapi.store/v1/chat/completions \
  -H "Authorization: Bearer sk-xxxxxxxxxxxxxxxx" \
  -H "Content-Type: application/json" \
  -d '{"model": "gpt-4o-mini", "messages": [{"role": "user", "content": "Hello"}]}'
```

## API Key 管理

### 创建多个 Key

您可以创建多个 API Key 用于不同场景：
- 开发环境使用不同的 Key
- 不同项目使用不同的 Key
- 设置不同的访问权限和配额限制

### Key 安全建议

::: warning ⚠️ 安全提示
- **永远不要**将 API Key 硬编码在客户端代码中
- **永远不要**将 API Key 提交到 Git 仓库
- 使用环境变量或配置文件管理 Key
- 定期轮换 API Key
- 发现泄露立即重新生成
:::

### Key 权限控制

您可以在控制台为每个 API Key 设置：
- **模型限制**: 限制 Key 只能访问特定模型
- **IP 白名单**: 限制只能从特定 IP 地址使用
- **配额限制**: 设置 Key 的最大使用配额
