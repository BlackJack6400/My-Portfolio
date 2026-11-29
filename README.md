# Jack Galloway — UX Portfolio (SvelteKit)

Clean-slate, UX-focused portfolio built with **Svelte 5**, **SvelteKit**, **TypeScript**, and semantic CSS design tokens (Light & Dark mode, WCAG AA/AAA-conscious contrast, static prerendering).

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Updating Content & Visuals

- **Profile, Resume & About copy:** [`src/lib/data/profile.ts`](src/lib/data/profile.ts)
- **Case Studies (text, metrics, sections, artifacts):** [`src/lib/data/projects.ts`](src/lib/data/projects.ts)
- **Design System Tokens (Light & Dark themes):** [`src/app.css`](src/app.css)
- **Images & Photos:** Drop your headshot, hobby photos, and high-res case study exports into `static/images/` and reference them as `/images/<filename>`.

## Deploying to GitHub Pages

This project includes a ready-to-use GitHub Actions workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) that automatically builds and publishes the static site on every push to `main`.

1. Create a new repository on GitHub:
   - Name it `<your-username>.github.io` for a clean root URL (`https://<your-username>.github.io/`), **or**
   - Name it `portfolio` for `https://<your-username>.github.io/portfolio/` (the workflow sets `BASE_PATH` automatically).
2. Push this folder to `main`:
   ```bash
   git add .
   git commit -m "Initial SvelteKit UX portfolio"
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In your GitHub repo, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.

### Custom Domain (Optional)
Add a `static/CNAME` file containing your domain (e.g. `jackgalloway.com`) and point your DNS to GitHub Pages. The workflow automatically detects `static/CNAME` and builds at the root path (`/`).
