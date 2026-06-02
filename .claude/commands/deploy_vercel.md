Deploy this project's frontend to Vercel and return the live URL.

## Steps

1. **Check for Vercel CLI** — run `vercel --version`. If missing, install it globally with `npm install -g vercel`.

2. **Ensure a `vercel.json` exists** at the project root with this content (create it if absent):
   ```json
   {
     "buildCommand": "npm run build",
     "outputDirectory": "build",
     "framework": "vite",
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```

3. **Deploy to production** — run `vercel --prod --yes` from the project root. If not logged in, run `vercel login` first and follow the prompts.

4. **Return the URL** — parse the output for the production URL (e.g. `https://<project>.vercel.app`) and display it to the user.

## Notes

- This app has an Express + SQLite backend (`server/`) that cannot run on Vercel's serverless platform. Only the React frontend is deployed; the guest game mode works fully. Auth and score saving require a separate persistent backend (e.g. Railway, Render, or Fly.io).
- The `vercel.json` rewrite rule ensures React Router / client-side navigation works correctly.
- If prompted for a project name or scope during first deploy, accept the defaults or provide a name.
