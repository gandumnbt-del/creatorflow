# Security and upload safety

- Never put Google OAuth refresh tokens, YouTube API credentials, AI provider keys, or n8n secrets in browser storage or frontend source.
- Store provider credentials in n8n Credentials or a server-side secret manager.
- The browser is not a trusted authority. A client-supplied `approved: true` flag is not proof of approval.
- Before enabling a YouTube upload node, persist approvals server-side (database), bind approval to the exact content/version and channel, enforce expiry, and validate a signed one-time token in the upload workflow.
- Keep the YouTube upload node physically downstream of that server-side approval check.
- Use HTTPS and restrict webhook access (authentication, rate limiting, and allowed origins where appropriate).
- The included n8n workflow is a starter scaffold. It does not perform real AI generation or YouTube uploads until configured and tested.
