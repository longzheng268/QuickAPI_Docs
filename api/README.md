---
title: API 接口
icon: code
---

# API 接口

QuickAPI 提供与 OpenAI 兼容的 RESTful API 接口，支持聊天补全、模型列表等功能。

## 基础信息

- **Base URL**: `https://api.quickapi.store/v1`
- **协议**: HTTPS
- **数据格式**: JSON
- **字符编码**: UTF-8

## 接口列表

| 接口 | 方法 | 路径 | 说明 |
|------|------|------|------|
| 聊天补全 | POST | `/chat/completions` | 创建聊天补全 |
| 模型列表 | GET | `/models` | 获取可用模型列表 |
| 用户信息 | GET | `/user` | 获取用户信息（需认证） |

## 统一响应格式

所有接口返回统一的 JSON 格式：

```json
{
  "code": 0,
  "message": "success",
  "data": { ... }
}
```

## 接入地址总览

| 接入方式 | Base URL | 说明 |
|---------|----------|------|
| 北京腾讯云 → 阿里云 ESA | `https://api-bj.quickapi.store/v1` | 华北地区用户 |
| 直接到阿里云 ESA | `https://api.quickapi.store/v1` | **默认推荐** |
| 香港 Cloudflare Tunnel | `https://quickapi.lz-0315.com/v1` | 海外用户 |
| IX 直链腾讯云服务器 | `api-bj.lz-0315.com/v1` | IX 网络用户 |

::: warning ⚠️ 支付重要提醒
支付功能**必须使用** `https://api.quickapi.store`，只有该地址与支付网关做过校验。
如使用其他地址进行支付，需联系客服处理。
:::
