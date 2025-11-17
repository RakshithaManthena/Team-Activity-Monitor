# Team Activity Monitor — Complete Project (Merged UI + Backend)

This repository is a full, ready-to-run prototype that integrates JIRA + GitHub and uses OpenAI to polish answers.
It includes a clean UI and secure frontend-server API key protection.

## What is included
- Express backend with JIRA & GitHub clients
- OpenAI polishing step (optional)
- Improved name parsing (members.json whitelist + regex fallback)
- Secure frontend API key (x-api-key header), stored in browser session only
- Responsive Bootstrap UI (chat-like interface)
- Example `.env.example`

## Quick start (copy-paste)

1. Install dependencies
```bash
npm install
```

2. Copy `.env.example` to `.env` and fill values
```bash
cp .env.example .env
# edit .env with your tokens
```

3. Start server
```bash
npm start
```

4. Open http://localhost:5000
- Click **Set Frontend API Key** and paste the `FRONTEND_API_KEY` value from your `.env`.
- Ask: `What is John working on these days?`

## Notes
- Keep API keys secure. Never commit `.env` to source control.
- If you don't have real JIRA/GitHub keys, the app will still run but those sections will show as empty.
- For production, replace simple x-api-key protection with OAuth/SSO and HTTPS.

## Files of interest
- `src/jira-client.js` — JIRA integration
- `src/github-client.js` — GitHub integration
- `src/response-polisher.js` — OpenAI polishing (optional)
- `public/index.html` and `public/script.js` — UI and client logic

## Next steps I can help with
- Deploy to Render / Heroku (include Procfile and env setup)
- Add database logging (MongoDB) and analytics view
- Add proper authentication (login + sessions)
- Replace the OpenAI call with streaming responses

-- Generated for you on request.
