# KURD AI — Vercel deployment

## Included
- `index.html`: Sorani Kurdish RTL UI
- `api/chat.js`: Vercel serverless endpoint connecting to OpenAI (API key stays server-side)

## Deploy
1. Upload/import this project into Vercel as a new project (or replace the project's source files).
2. In Vercel Project Settings → Environment Variables, create:
   - Key: `OPENAI_API_KEY`
   - Value: your OpenAI API secret key (paste it privately in Vercel, never in the HTML or chat)
   - Environment: Production (and Preview if desired)
3. Redeploy the project.
4. Visit the deployed site and test chat.

This uses the OpenAI Chat Completions endpoint and `gpt-4o-mini`. OpenAI API usage may require billing/credits.
