# autumnchiu.com

Hi, I'm Autumn. [This website](https://autumnchiu.com) is where I store detailed technical writeups of my programming projects. It's built with Astro and deployed with GitHub Pages. This README is a quickstart guide for navigating the codebase; for the detailed writeup, click [here](https://autumnchiu.com/projects/here).

## tech used

* **Astro** — Static site framework used to compile layouts, Markdown content collections, and syntax-highlighted code blocks into static HTML/CSS.
* **Markdown (`src/content/projects/*.md`)** — Holds self-contained project and architecture teardowns alongside frontmatter metadata validated via `src/content.config.ts`.
* **Layouts & CSS (`src/layouts/BaseLayout.astro`, `LandingLayout.astro`, `ProjectLayout.astro`)** — Consolidates global theme tokens, base resets, and Shiki code styles in `BaseLayout.astro`, with `LandingLayout.astro` for `/` and `ProjectLayout.astro` for `/projects/[id]/` pages.
* **GitHub Pages & GitHub Actions** — Builds the static site from `main` via `.github/workflows/deploy.yml` (`actions/upload-pages-artifact` + `actions/deploy-pages`) and serves it on `autumnchiu.com` (`public/CNAME` and Dynadot DNS).

## usage notes

After cloning, you can navigate the project as follows:

* **Install dependencies:**
  ```bash
  npm install
  ```
* **Run the local dev server:**
  ```bash
  npm run dev -- --host
  ```
* **Build the static output:**
  ```bash
  npm run build
  ```
* **Preview the production build locally:**
  ```bash
  npm run preview
  ```
* **Publish to live (`main` branch):** Pushing commits to `main` triggers the GitHub Actions workflow, which runs the Astro build and deploys the updated static files to GitHub Pages—updating `https://autumnchiu.com` automatically without a manual upload step. If layout or route changes ever hit a stale cache, clear `.astro` (`rm -rf .astro && npx astro sync`) before rebuilding.