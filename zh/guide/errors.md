---
title: 错误处理
icon: triangle-exclamation
order: 3
---

# 错误处理与新手排查

## 🆘 新手报错速查（按现象找答案）

遇到报错不用慌，**绝大多数问题都是下面这 5 种之一**：

| 你看到的报错 / 现象 | 最常见原因 | 怎么立刻解决 |
|--------------------|-----------|-------------|
| **`404 Not Found`** / 提示“接口不存在”或“请求地址错误” | **地址漏了 `/v1`**，或者软件要求写完整路径 | 1. 先试试把地址改成 `https://api.quickapi.store/v1`（大多数国产软件必须加 `/v1`）<br>2. 还是 404 → 换成完整 Chat 协议地址 `https://api.quickapi.store/v1/chat/completions`（如 **WorkBuddy**）<br>3. 如果报错里出现 `/v1/v1` → 去掉你多填的 `/v1` |
| **`401 Unauthorized`** / `Invalid API Key` | Key 填错、多了空格，或填成了**访问令牌** | 1. 确认复制的是 **API Keys** 页面以 `sk-` 开头的密钥（不是「个人安全设置」里的访问令牌）<br>2. 删除粘贴时可能多出来的空格或换行 |
| **`model_not_found`** / 提示“模型不存在” | 模型名字拼错、大小写不对，或该 Key 没权限 | 去控制台 **模型广场** 或 [模型列表](../api/models.md) 直接复制准确的模型 ID |
| **`402` / `insufficient_quota`** / 提示“余额不足” | 账户余额不够或该 Key 设了配额上限 | 使用 `https://api.quickapi.store` 登录充值，或检查 Key 的配额限制 |
| **超时 / 连接失败 / 一直转圈** | 当前节点在你所在网络下较慢或不通 | 切换其他接入节点：`api-bj.quickapi.store/v1` 或 `quickapi.lz-0315.com/v1`（如为 WorkBuddy 等需保留 `/chat/completions`） |

---

## 错误响应格式

```json
{
  "error": {
    "message": "错误描述信息",
    "type": "错误类型",
    "param": null,
    "code": "错误代码"
  }
}
```

## HTTP 状态码

| 状态码 | 含义 | 说明 |
|-------|------|------|
| 200 | 成功 | 请求成功 |
| 400 | 请求错误 | 请求参数有误 |
| 401 | 未授权 | API Key 无效或缺失 |
| 403 | 禁止访问 | 没有权限访问该资源 |
| 404 | 未找到 | 请求的资源不存在 |
| 429 | 请求过多 | 超出速率限制 |
| 500 | 服务器错误 | 服务器内部错误 |
| 502 | 网关错误 | 上游服务不可用 |
| 503 | 服务不可用 | 服务暂时不可用 |

## 常见错误码

| 错误码 | 类型 | 说明 | 解决方案 |
|-------|------|------|---------|
| `invalid_request_error` | 400 | 请求参数无效 | 检查请求参数格式 |
| `authentication_error` | 401 | 认证失败 | 检查 API Key 是否正确 |
| `insufficient_quota` | 402 | 配额不足 | 充值或升级套餐 |
| `model_not_found` | 404 | 模型不存在 | 检查模型名称是否正确 |
| `rate_limit_error` | 429 | 速率限制 | 降低请求频率 |
| `server_error` | 500 | 服务器错误 | 稍后重试或联系客服 |

## 错误处理建议

### 重试策略

对于临时性错误（429、500、502、503），建议实现指数退避重试：

```python
import time
import openai

def call_with_retry(client, max_retries=3):
    for i in range(max_retries):
        try:
            return client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": "Hello"}]
            )
        except openai.RateLimitError:
            time.sleep(2 ** i)  # 指数退避
        except openai.APIError as e:
            if e.code >= 500 and i < max_retries - 1:
                time.sleep(2 ** i)
            else:
                raise
    raise Exception("Max retries exceeded")
```

### 错误日志

建议记录所有错误响应，以便排查问题：

```python
import logging

try:
    response = client.chat.completions.create(...)
except Exception as e:
    logging.error(f"API Error: {e}")
    # 处理错误
```
