# ANS-GLOR VENTURES website

Static company website for ANS-GLOR VENTURES, a registered Ghanaian business operating in Accra, Hohoe, and nationwide. The site covers sourcing and supply, original Ghanaian honey, hair products and hair-do, road and building construction, Microsoft Office support, and Excel templates. Quote requests are prepared in the browser and sent on WhatsApp (`+233 24 790 4237`) or by email (`mailto:kuebutornyewisdom@gmail.com`). There is no server.

## Run locally

```bash
npm install
npm run dev
```

The dev server listens on `http://127.0.0.1:4173`.

## Build

```bash
npm run build
npm run preview
```

`npm run build` writes the production site to `dist/`. Asset paths are relative, so the same build works at a domain root or under a GitHub Pages project path such as `https://brella63.github.io/<repo-name>/`.

## Deploy on GitHub Pages

On every push to `main`, `.github/workflows/pages.yml` builds the site and deploys `dist/` with GitHub Pages.

GitHub Pages on a free plan needs a public repository. After the repository is public:

1. Open **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. If the first workflow run failed, open **Actions → Deploy to GitHub Pages** and re-run it.

The project site URL is `https://brella63.github.io/<repo-name>/`. For this repository that is `https://brella63.github.io/-ans-glor-ventures-website/`.
