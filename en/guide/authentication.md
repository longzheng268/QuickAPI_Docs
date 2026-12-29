---
title: Authentication
icon: key
order: 2
---

# Authentication — QuickAPI\_快快API网络商店

QuickAPI uses API Keys for authentication. In desktop apps, simply paste your Key into the **API Key** field. If you are calling the API from code, include it in the HTTP Header.

::: danger ⚠️ Do Not Confuse: API Key ≠ Access Token!
| Type | Where to Get | Purpose |
|------|--------------|---------|
| **API Key** | Console → **API Keys** (starts with `sk-`) | **Call AI models / chat** (paste into your app's API Key field) |
| **Access Token** | Console → **Personal Security Settings** | Only for **querying balance** in tools like CC-Switch — cannot be used for chat! |
:::

## Getting an API Key

1. Log in to [QuickAPI Console](https://api.quickapi.store)
2. Go to the **API Keys** page
3. Click **Create New API Key**
4. Name your key (optional, for identification)
5. Copy and securely store your API Key

## Using the API Key

Include your API Key in the request header using Bearer Token:

```http
Authorization: Bearer YOUR_API_KEY
```

### Example

```bash
curl https://api.quickapi.store/v1/chat/completions \
  -H "Authorization: Bearer sk-xxxxxxxxxxxxxxxx" \
  -H "Content-Type: application/json" \
  -d '{"model": "gpt-4o-mini", "messages": [{"role": "user", "content": "Hello"}]}'
```

## API Key Management

### Creating Multiple Keys

You can create multiple API Keys for different scenarios:
- Different keys for development environments
- Different keys for different projects
- Set different access permissions and quotas

### Key Security

::: warning ⚠️ Security Tips
- **Never** hardcode API Keys in client-side code
- **Never** commit API Keys to Git repositories
- Use environment variables or config files
- Rotate API Keys regularly
- Regenerate immediately if compromised
:::

### Key Permissions

You can configure for each API Key in the console:
- **Model Restriction**: Limit the key to access only specific models
- **IP Whitelist**: Restrict usage to specific IP addresses
- **Quota Limit**: Set maximum usage quota for the key
