# Deployment (GitHub Pages, free)

The site is a static CRA build published to the `gh-pages` branch by `.github/workflows/deploy.yml` on every push to `main`.

1. Deploy the API first (see the backend repo's `DEPLOYMENT.md`) and note its URL, e.g. `https://apple-store-api.vercel.app`.
2. **Settings → Secrets and variables → Actions → Variables** → add `REACT_APP_API_URL` = that URL (no trailing slash).
3. **Actions → Deploy to GitHub Pages → Run workflow** (first run creates the `gh-pages` branch).
4. **Settings → Pages** → Source: *Deploy from a branch*, branch `gh-pages`, `/ (root)`.
5. The site is then at `https://<your-user>.github.io/<repo-name>/`.

Local: `REACT_APP_API_URL=http://localhost:3000 npm start`.
