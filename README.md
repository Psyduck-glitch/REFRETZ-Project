# KrishiCycle with Claude AI

`index.html` is the app. `api/ai.js` is the only place that talks to Claude, so your API key is never in the page.

## Run it locally

1. Get an API key from https://console.anthropic.com
2. In this folder (Node 20 or newer, nothing to install):

   ```
   ANTHROPIC_API_KEY=sk-ant-your-key node server.js
   ```
   On Windows PowerShell: `$env:ANTHROPIC_API_KEY="sk-ant-your-key"; node server.js`
3. Open http://localhost:3000

## Deploy it (Vercel)

1. Push this folder to GitHub, import it in Vercel.
2. Add the environment variable `ANTHROPIC_API_KEY`.
3. Deploy. `index.html` and `/api/ai` work with no further setup.

If you host `index.html` somewhere else, add this before the main script and point it at your deployed function:
`<script>window.KC_AI_URL="https://your-app.vercel.app/api/ai"</script>`

## Optional settings (environment variables)

| Variable | Default | Purpose |
|---|---|---|
| `AI_VISION_MODEL` | `claude-sonnet-5-5` | model that reads photos |
| `AI_TEXT_MODEL` | `claude-haiku-5-5` | model for chat, price tips, ESG text |
| `ALLOW_ORIGIN` | `*` | restrict which site may call the function |

## What uses AI

- **Snap-to-List**: photo -> crop, dryness grade, weight estimate
- **Quick Chat**: English / Nepali / Romanized Nepali message -> listing
- **AI price tip** (Farmer form): fair Rs/kg using the open listings
- **ESG summary** on certificates: narrative written from your computed numbers

Every feature falls back to the old local logic if the AI call fails, so the demo never breaks on stage. The three sample photo buttons are drawings, so they keep fixed demo values.
