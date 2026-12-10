# autumnchiu.com

Hi, I'm Autumn. [This website](https://autumnchiu.com) is where I store detailed technical writeups of my programming projects. It's built with Astro and deployed with GitHub Pages. This README is a quickstart guide for navigating the codebase; for the detailed writeup, click [here](https://autumnchiu.com/projects/here).


## tech used

* **Node (v22)**: primary JavaScript driver.

* **Astro** — Static site framework used to compile layouts, Markdown content collections, and syntax-highlighted code blocks into static HTML/CSS.

* **Markdown**  (`src/content/projects/*.md`) — Holds self-contained project and architecture teardowns, alongside frontmatter metadata (thanks to Astro). 

* **Layouts & CSS (`src/layouts/*.astro`)** — Specifies styling in a cascading manner, with global style decisions separated from local page-level ones.

* **GitHub Pages & GitHub Actions** (`.github/workflows/deploy.yml`) — Painlessly deploys to https://autumnchiu.com on any push to main.


## repo structure

* `/`: `README.md`, `package.json`, `package-lock.json`, and `astro.config.mjs` are all what you'd expect them to be.

* `/src`: main code contents.
    * `content.config.ts`: small tool for gathering the list of `.md` files for use by Astro code.
    * `/src/content/projects/*.md`: contains the actual text of each technical writeup. Adding .md files here will generate new project pages. Be sure to specify `title`, `summary`, and `order` as Astro fields.
    * `/src/layouts/*.astro`: CSS controller files. `BaseLayout.astro` is the global file, `LandingLayout.astro` controls `/`, and `ProjectLayout.astro` controls the individual project pages.
    * `/src/pages/*`: controls the individual website endpoints, following the filesystem paths. `index.astro` controls `/`. `projects/[id].astro` indicates the use of a list of slugs generated dynamically (in content.config.ts).

* `/.github/workflows/deploy.yml`: deploys the website as described above.

* `/public/CNAME`: contains the website URL.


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
    * use --host if your dev server and web browser are on different machines in the same local network (for example, if you're using the [pocket programming](https://github.com/jjayeon/pocket-programming) setup).

* **Build the static output:**
  ```bash
  npm run build
  ```

* **Preview the production build locally:**
  ```bash
  npm run preview
  ```

* **Publish to live:** Pushing commits to `main` triggers a GitHub Actions workflow that runs the Astro build and deploys the updated static files to GitHub Pages. Put briefly, push to main = commit to live, so be careful when pushing and use branches for staging.

* If layout or route changes ever hit a stale cache, clear `.astro` (`rm -rf .astro && npx astro sync`) before rebuilding.