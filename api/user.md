---
title: 用户信息
icon: user
order: 3
---

# 用户信息 (User)

获取当前认证用户的信息，包括账户余额和流量使用情况。

::: danger ⚠️ 重要：API Key 与访问令牌的区别
| 类型 | 用途 | 获取位置 |
|------|------|---------|
| **API Key** | 调用 AI 接口（如 `/v1/chat/completions`） | 控制台 → **API Keys** |
| **访问令牌（Access Token）** | 查询用量/余额（如本接口） | 控制台 → **个人安全设置** |

两者**完全不同**，请勿混淆！查询用户信息需使用**访问令牌**。
:::

## 接口信息

- **URL**: `/v1/user`
- **方法**: GET
- **认证**: 需要访问令牌（Access Token）

## 请求示例

```bash
curl https://api.quickapi.store/v1/user \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## 响应示例

```json
{
  "id": 1,
  "username": "user@example.com",
  "quota": 100000,
  "used_quota": 5000,
  "remain_quota": 95000,
  "group": "default"
}
```

## 响应字段

| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | integer | 用户 ID |
| `username` | string | 用户名/邮箱 |
| `quota` | integer | 总配额 |
| `used_quota` | integer | 已使用配额 |
| `remain_quota` | integer | 剩余配额 |
| `group` | string | 用户分组 |
