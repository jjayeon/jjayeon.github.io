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

Discovering Astro was a blessing for me in particular. I previously used React to develop my personal site, since it was the hot tech at the time, but after gaining more experience and wisdom, I realized it's mismatched to what I wanted to accomplish. Most of React's strengths come from tight state control and data management across a labyrinthine frontend, which is great if you're building a complicated social media app, but overkill for rendering simple text pages and articles. Astro reduces my actual workload to writing individual Markdown files, with no (or few) worries about hooks, states, or props.

You could credibly ask why I didn't go fully old-school and write the entire website in classic HTML/CSS. That was an option, too! But I went with Astro because it supports a bunch of extras out of the box that I'd otherwise have to build or integrate myself. For example, converting Markdown into HTML is nontrivial (usually handled with something like `marked` or `markdown-it`), and if you want syntax highlighting (`shiki`), in-file frontmatter (like the title and summary at the top of this article), or reusable `<head>` and `<style>` components (which would require manual file-hacking), you'll quickly find that you're  rebuilding Astro's functionality from scratch. Put briefly: Astro hits the exact sweet spot between over-engineered frameworks like React and finicky low-level HTML, abstracting away annoying glue code without introducing bloated machinery that goes 90% unused.

Lastly, I can't emphasize enough that Astro integrates beautifully with GitHub's built-in CI/CD tooling. In fact, GitHub itself has upgraded the Github Pages system quite a bit. Once upon a time, GitHub would make an entire, separate branch called `gh-pages` (or sometimes `docs`), and build and deploy your whole site from it. It also didn't handle SSL certificates for you--if you wanted HTTPS, you had to obtain and renew credentials from Let's Encrypt yourself (or write a cron job to do it for you). Nowadays, a single GitHub Action can take care of everything: cloning your repo, building your site (with Astro!), uploading the artifacts to its own hosting system, and deploying its contents to your URL of choice, while also setting up HTTPS in the background. Between Astro's straightforward build process and GitHub's fancy new support for it, publishing your site is as easy as pushing to `main`.

That's the detailed description of all the tech we're using here and why. Next, let's dig into the structure of this website and repository, as well as the underlying reasoning.


## architecture



landing page -> projects structure

use of /projects/ endpoint over raw urls

individual MD files per article

ProjectLayout.astro has the CSS specifics for article pages

src/pages/projects/[id].astro handles both directory organization in one go

[id].astro looks weird as a filename, but basically tells astro "catch all requests that look like this"--basically internal file management, web routing, and blobbing combined (or something)