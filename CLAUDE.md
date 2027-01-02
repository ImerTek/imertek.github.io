# imertek.github.io - Development Guide

**The ImerTek studio website, served at imertek.ca by GitHub Pages**

## Project Overview

A static Eleventy 3 site with Nunjucks templates. It has no client-side JavaScript. Studio-wide
rules live in [ImerTek/studio](https://github.com/ImerTek/studio). Read `PRINCIPLES.md` there
before writing copy.

**Current Status:** first version, November 2026. One app, ImerTek Scan, released on the App
Store in January 2027.
Served at https://imertek.ca: the domain is verified for the ImerTek org, DNS is at Cloudflare
with every record set to "DNS only" (the proxy would add cookies and break GitHub's certificate),
and HTTPS is enforced. `www` and imertek.github.io redirect to the apex. There's no `CNAME` file,
because the site deploys through Actions.

## Structure

- `src/_data/apps.json`: one entry per app. Drives the home cards and the app's
  `app.njk`, `privacy.njk` and `support.njk` pages through pagination.
- `src/_data/site.json`: name, URL, tagline, links.
- `src/_includes/base.njk`: the one layout.
- `src/assets/css/site.css`: all styling. Light and dark mode come from `prefers-color-scheme`.
- `eleventy.config.js`: copies the fonts out of `node_modules` into `assets/fonts/`.

## Rules

- **No third-party requests.** No CDNs, Google Fonts, analytics or embeds. The deploy workflow
  fails a build that loads a resource from another origin. Self-host anything new from npm.
- **No claims an app can't back up.** An app's privacy page must match what the app does. If an
  app ever needs a permission or stores something new, update its `apps.json` entry and
  `privacyUpdated` in the same change. Its `requires` must match the app's deployment target and
  device family; change them together.
- Keep the 390 px phone layout working. Animations must respect `prefers-reduced-motion`.

## Testing

Claude may run `npm run build` and check the output. To look at pages, serve `_site/` and take
screenshots with headless Chrome. Headless Chrome won't render a window narrower than about
500 px, so check phone widths in a 390 px `<iframe>`. Force dark mode by temporarily changing the
`@media (prefers-color-scheme: dark)` blocks to `@media all`.
