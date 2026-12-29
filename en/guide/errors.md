---
title: Error Handling
icon: triangle-exclamation
order: 3
---

# Error Handling & Beginner Troubleshooting

## 🆘 Quick Troubleshooting (Find by Symptom)

Most beginner errors fall into one of these **5 cases**:

| Error / Symptom | Most Likely Cause | Quick Fix |
|-----------------|-------------------|-----------|
| **`404 Not Found`** / "endpoint not found" | **Missing `/v1`**, or app needs the full Chat URL | 1. Change URL to `https://api.quickapi.store/v1` (required by most apps / Chinese clients)<br>2. Still 404? Use the full URL `https://api.quickapi.store/v1/chat/completions` (e.g., **WorkBuddy**)<br>3. If the error shows `/v1/v1`, remove the extra `/v1` |
| **`401 Unauthorized`** / `Invalid API Key` | Wrong key, extra spaces, or pasted **Access Token** | 1. Make sure you copied an `sk-...` key from **API Keys** (not the Access Token from Personal Security Settings)<br>2. Trim any extra spaces or newlines |
| **`model_not_found`** | Wrong model spelling/case or restricted key | Copy the exact Model ID from **Model Square** or [Models](../api/models.md) |
| **`402` / `insufficient_quota`** | Out of credit or key quota reached | Recharge at `https://api.quickapi.store` or check the key's quota limit |
| **Timeout / Connection Failed** | Node is slow or blocked on your network | Try another node: `api-bj.quickapi.store/v1` or `quickapi.lz-0315.com/v1` (keep `/chat/completions` for WorkBuddy, etc.) |

---

## Error Response Format

```json
{
  "error": {
    "message": "Error description",
    "type": "Error type",
    "param": null,
    "code": "Error code"
  }
}
```

## HTTP Status Codes

| Status | Meaning | Description |
|--------|---------|-------------|
| 200 | Success | Request successful |
| 400 | Bad Request | Invalid request parameters |
| 401 | Unauthorized | Invalid or missing API Key |
| 403 | Forbidden | No permission to access resource |
| 404 | Not Found | Requested resource not found |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Server Error | Internal server error |
| 502 | Bad Gateway | Upstream service unavailable |
| 503 | Service Unavailable | Service temporarily unavailable |

## Common Error Codes

| Code | Type | Description | Solution |
|------|------|-------------|----------|
| `invalid_request_error` | 400 | Invalid request parameters | Check request parameter format |
| `authentication_error` | 401 | Authentication failed | Check if API Key is correct |
| `insufficient_quota` | 402 | Insufficient quota | Recharge or upgrade plan |
| `model_not_found` | 404 | Model not found | Check model name |
| `rate_limit_error` | 429 | Rate limit exceeded | Reduce request frequency |
| `server_error` | 500 | Server error | Retry later or contact support |
