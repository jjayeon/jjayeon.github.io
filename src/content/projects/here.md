---
title: "How Does This Website Work?"
summary: "A brief writeup on the technology backing this website, why this setup was chosen ahead of others, and the specific advantages, tradeoffs, and idiosyncracies of its architecture."
order: 1
---

Imagine you're a busy former dev dipping her toes back into the programming world. You badly need to redo your personal website, which hasn't been updated since 2022, to showcase your shiny new projects and writing. You have limited time to hack through the create-react-app jungle that backed your former site, since you're busy doing actual work elsewhere. So, on a quiet afternoon in the office, you ask Gemini about the latest in low-friction web development, and to your surprise, quite a lot has changed since you've been away.

Aside from the ubiquity of AI-assisted programming, create-react-app was deprecated in 2025, static sites are back in fashion with Astro, and GitHub Pages no longer has to hack your branch system to generate build files (and it handles HTTPS for you, too!). It seems like the industry trend is a return to simplicity and lean, lightweight tooling, which you vastly prefer over the monstrous scope of industrial frameworks like React. You decide you want to try all these new tools for yourself, so you quietly commit your legacy code to an archival branch, wish it a solemn `git rm -rf *`, and in its place, you build... this!


## Part 1: Fancy New Tech (And Why We Use It)

As described in the [README](https://github.com/jjayeon/jjayeon.github.io), this site uses Astro as its primary driver, a Node-based static site generator that renders an entire website once at build-time, plugging directly into your VCS/CI/CD system of choice (in this case, GitHub Actions and Pages).

Rather than React, which downloads an entire application into the user's browser, or traditional server-side rendering, which rebuilds a site on every request (with caching, of course), Astro takes advantage of modern CI/CD tech to give both developers and users what they want: a light, clean HTML/CSS website in front, and a powerful, flexible, modern, Node-integrated development environment in the back. You probably won't build the next Facebook in Astro, but for informational sites with little interactivity and infrequent, deploy-bound changes, it's the perfect tool for the job.

### Why Astro?

Discovering Astro was a blessing for me in particular. I previously used React to develop my personal site, since it was the hot tech at the time, but after gaining more experience and wisdom, I realized it's mismatched to what I wanted to accomplish. Most of React's strengths come from tight state control and data management across a labyrinthine frontend, which is great if you're building a complicated social media app, but overkill for rendering simple text pages and articles. Astro reduces my actual workload to writing individual Markdown files, with no (or few) worries about hooks, states, or props.

You could credibly ask why I didn't go fully old-school and write the entire website in classic HTML/CSS. That was an option, too! But I went with Astro because it supports a bunch of extras out of the box that I'd otherwise have to build or integrate myself. For example, converting Markdown into HTML is nontrivial (usually handled with something like `marked` or `markdown-it`), and if you want syntax highlighting (`shiki`), in-file frontmatter (like the title and summary at the top of this article), or reusable `<head>` and `<style>` components (which would require manual file-hacking), you'll quickly find that you're rebuilding Astro's functionality from scratch. Put briefly: Astro hits the exact sweet spot between over-engineered frameworks like React and finicky low-level HTML, abstracting away annoying glue code without introducing bloated machinery that goes 90% unused.

### A brief thank-you to GitHub

Lastly, I can't emphasize enough that Astro integrates beautifully with GitHub's built-in CI/CD tooling. In fact, GitHub itself has upgraded the GitHub Pages system quite a bit. Once upon a time, GitHub would make an entire, separate branch called `gh-pages` (or sometimes `docs`), and build and deploy your whole site from it. It also didn't handle SSL certificates for you--if you wanted HTTPS, you had to obtain and renew credentials from Let's Encrypt yourself (or write a cron job to do it for you). Nowadays, a single GitHub Action can take care of everything: cloning your repo, building your site (with Astro!), uploading the artifacts to its own hosting system, and deploying its contents to your URL of choice, while also setting up HTTPS in the background. Between Astro's straightforward build process and GitHub's fancy new support for it, publishing your site is as easy as pushing to `main`.

Next, let's dig into the structure of this website and repository, as well as the underlying reasoning.


## Repo Structure

This repo has the usual top-level files you'd expect:

- `package.json` and `package-lock.json` to handle npm packages.
- `astro.config.mjs` for Astro-specific settings
- `public/CNAME` containing the website URL (autumnchiu.com).
- A well-written `README` for an introductory quickstart.

The bulk of the interesting source code, of course, lives in `src/`, which itself contains three directories roughly mirroring the Model-View-Controller paradigm:

- `src/content/` contains the **Model**: Markdown files dictating the actual text of the website.
- `src/layouts/` contains the **View**: CSS-heavy Astro files that control the look and feel of the site.
- `src/pages/` contains the **Controller**: files and filepaths that map to the website's URL structure.

There's also a top-level `src/content.config.ts` file that passes Markdown contents to the other files.

Let's look at each directory more closely!


### `src/content`

My main goal in using Astro was controlling my entire website with a handful of `.md` files. That's exactly what `src/content/` lets me do: `index.md` contains the title and summary text of the homepage, and the files in `src/content/projects/*.md` each turn into a single project page.

As mentioned above, `content.config.ts` reads the Markdown contents with some Astro-specific tooling and exports it for other files to see:

```typescript
// content.config.ts:

import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const landing = defineCollection({
  loader: glob({ pattern: 'index.md', base: './src/content' }),
  schema: z.object({
    title: z.string(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().default(99),
  }),
});

export const collections = { landing, projects };
```

If you look closely, you'll notice that `content.config.ts` imposes a *schema* on the files it imports. That schema validates some special metadata at the top of each `.md` file:

```markdown
// here.md:
---
title: "How Does This Website Work?"
summary: "A brief writeup on the technology backing this website, why this setup was chosen ahead of others, and the specific advantages, tradeoffs, and idiosyncracies of its architecture."
order: 1
---

Imagine you're a busy former dev...
```

Those `---` lines above and below `title` aren't standard Markdown--they signal to Astro that the file contains *YAML frontmatter* to pass along as data to other files:

```html
// [id].astro:

// project.data.title and project.data.summary came from YAML!
<ProjectLayout title={project.data.title} description={project.data.summary}>
  <Content />
</ProjectLayout>
```

And as you can see, the YAML properties in `here.md` are accessible in `[id].astro`. Neat!

Put briefly: website contents are written in `.md` files, which can include both normal Markdown content and YAML frontmatter. Those files are imported into and exported from `content.config.ts`, and their contents can be loaded in other files.

(Side note for nerds: as you can see, `content.config.ts` exports content as variables, but loading them in `[id].astro` involves invoking `getEntry` and `getCollection` on *strings*, meaning that somewhere in the backend, Astro is doing a string-to-symbol transformation--a nontrivial piece of programming language "magic" that shouldn't go unappreciated!)

Next let's talk about how we control CSS and formatting!


### `src/layouts`

If I'm being honest, I'm not much of a frontend designer, as you can tell by my website's white-text-on-black-background design. Luckily, in the age of AI, you can vibe-code the syntax for things like smooth scrolling, color and font selection, and nicely-styled buttons, and as long as you get the composition right, everything works out pretty well.

In my case, I set up my composition simply:

- `BaseLayout.astro` controls the general look and feel of the website.
- `LandingLayout.astro` and `ProjectLayout.astro` inherit from it while adding bells and whistles for the index/landing page and project pages.

#### Why have separate layout files?

You could credibly ask why the layout files have to be separate from the page files; since they're tightly coupled, why not make single files control both layout and routing?

It's not a bad idea, and I considered that approach briefly, but I decided to separate out the concerns in case I wanted to add more pages, templates, etc. For example, the "Home" button in the bottom right of your screen might be useful on a different page type one day, so I want to treat it as a "component" I can factor out later.

In a system as flexible as Astro, the lines between core text, formatting/layout, and routing/logic can get blurry, so the MVC architecture is a rough outline to absorb future scaling if needed. But while this site is just a handful of pages, I'm okay with the boundaries being a little porous.


### `src/pages`

Astro does something very clever with routing: it uses filepaths in `src/pages/` to determine website endpoints. For example, `src/pages/index.astro` controls `autumnchiu.com/` (the landing page), and `src/pages/projects/[id].astro` controls `autumnchiu.com/projects/*`.

In a way, this hearkens back to the ancient days when URLs were literal filepaths on a remote machine. But because Astro is an SSG, it's able to do some fancy routing magic normally only possible with web servers. For instance, the filename `src/pages/projects/[id].astro` isn't me being quirky: the `[bracket]` syntax tells Astro to treat this file as a "wildcard" catching all requests to `projects/*`. You can even use `[...id]` to catch subendpoint calls! Here, as elsewhere, Astro captures the best of both worlds: the clean simplicity of classic Web architecture combined with modern technology and prop-passing.

Pay particular attention to `getStaticPaths()` in the contents of `[id].astro`:

```javascript
// [id].astro:

import { getCollection, render } from 'astro:content';
import ProjectLayout from '../../layouts/ProjectLayout.astro';

// "id" appears here!
export async function getStaticPaths() {
  const projects = await getCollection('projects');
  return projects.map((project) => ({
    params: { id: project.id },
    props: { project },
  }));
}

const { project } = Astro.props;
const { Content } = await render(project);
```

Put very simply, at build time, this bit of code loops through the `projects` object (exported by `content.config.ts`, remember!) and tells Astro to generate a separate page and route for each one. That's the "magic" I mentioned before: the live website just sees simple, static HTML files, and the developer just sees a wildcard path handling all of her webpages for her. Another point for Astro!

That covers all the core tech and filesystem supporting my website. To wrap up, I want to talk about a couple more interesting decisions I've made.

## Decision-Making Errata

### URL structure

One question you might have: why do projects live on a separate `projects` endpoint? Why not have projects on the top level, like `autumnchiu.com/here`?

Simple answer: I'm more than just a programmer, and I may need future endpoints for non-programming stuff. For example, I've done tutoring work on and off in various subjects, and if I pick it up again, I can put an intake page on `autumnchiu.com/tutoring`. Keeping `/projects` separate gives me flexibility in using this website for multiple purposes.

### Lack of a navbar/topbar/sidebar

Most informational websites, including this one's former iteration, use a topbar, a sidebar, or a hamburger popup menu to display the full website contents. I omitted all of these on purpose.

Why? Because they're all annoying to use on mobile. I've never had a good experience using my big, clunky thumbs to tap through nested menu layers to try to find important information. I like big buttons that each do one thing.

<todo: insert a picture containing various UI elements>

There's one place where you can see all my projects in a compact list. If one sounds interesting, tap to scroll down to its description. Tap another button to read the full article. Once you're done, tap Home to see the full list again. If you want to browse, just scroll; if you get lost, just tap `Back to top`.

I know I said I'm not a frontend dev, but I do feel strongly about streamlined UX and usability. Honestly, I think developers are so used to jumping through hoops that they barely register the friction; a power user will happily dig through GitHub tags and releases to find a "Download" button, but for average folks, every extra second spent hunting and pecking is another second eroding patience and trust. When it comes to UI, simple is better!

## Get in Touch!

Incidentally, if you're thinking about hiring me for devrel/documentation/other work, I hope this article has given you more reasons to--as you can see, I put a lot of thought into architectural decisions, how I communicate them, and what effect they have on both users and future maintainers.

If you want to chat, drop me a line at `autumn.chiu.136 [at] gmail.com`; I check my email every day, and it's the best way to reach me.

You can also add me on Discord at `autumnchiu` or KakaoTalk at `autmchiu`, although if you have issues with privacy settings, email is the safer bet!

Thanks so much for reading all this! Why not pick another article from the homepage while you're here? :)