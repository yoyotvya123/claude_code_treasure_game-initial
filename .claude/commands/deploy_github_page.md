Deploy this project's frontend to GitHub Pages and return the live URL.

## Steps

1. **Check prerequisites**
   - Run `git --version` to confirm Git is installed.
   - Run `gh --version` to confirm GitHub CLI is installed. If missing, tell the user to install it from https://cli.github.com/ and stop.
   - Run `gh auth status` to confirm the user is logged in. If not, run `gh auth login` and follow prompts.

2. **Initialize git repo (if needed)**
   - Check if `.git` exists in the project root. If not, run `git init`, then `git add .`, then `git commit -m "Initial commit"`.
   - If already a git repo, stage and commit any uncommitted changes: `git add .` and `git commit -m "Pre-deploy commit"`. Skip the commit if there is nothing to commit.

3. **Determine repo and username**
   - Get the GitHub username: `gh api user --jq '.login'`.
   - Use the current project folder name as the repo name (replace spaces/special chars with hyphens). Confirm with the user if the name looks odd.

4. **Configure Vite base for GitHub Pages**
   - GitHub Pages serves the project at `https://<username>.github.io/<repo-name>/`, so Vite needs `base: "/<repo-name>/"`.
   - Open `vite.config.ts`. If `base` is absent or set to `"/"`, add or update it to `"/<repo-name>/"`.
   - Remember to revert this if deploying elsewhere later.

5. **Build the project**
   - Run `npm run build` to produce the `build/` output directory. Fix any build errors before continuing.

6. **Create or connect the GitHub repository**
   - Check if a remote named `origin` exists: `git remote -v`.
   - If no remote, create the repo and set the remote: `gh repo create <repo-name> --public --source=. --remote=origin --push`.
   - If a remote already exists, just push: `git push -u origin main` (or `master` depending on branch name).

7. **Deploy to GitHub Pages**
   - Install `gh-pages` if not already a dev dependency: `npm install --save-dev gh-pages`.
   - Add a `"deploy"` script to `package.json` if absent: `"deploy": "gh-pages -d build"`.
   - Run `npm run deploy` to push the `build/` folder to the `gh-pages` branch.

8. **Enable GitHub Pages via the API**
   - Run: `gh api -X PUT "repos/<username>/<repo-name>/pages" -f "source[branch]=gh-pages" -f "source[path]=/"`.
   - If the API call fails because Pages is already enabled, that is fine — continue.

9. **Return the URL**
   - The live URL is `https://<username>.github.io/<repo-name>/`.
   - Display it clearly to the user.
   - Note: GitHub Pages may take 1–2 minutes to go live on the first deploy.

## Notes

- Only the React frontend is deployed. The Express + SQLite backend (`server/`) cannot run on GitHub Pages. Guest game mode works fully; auth and score saving require a separate always-on backend (e.g. Railway, Render, Fly.io).
- The `gh-pages` package pushes only the built `build/` folder — it does not expose your source code separately.
- If the repo already exists on GitHub, `gh repo create` will fail; in that case just add the remote manually and continue from step 7.
