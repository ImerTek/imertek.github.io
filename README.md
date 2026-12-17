# imertek.ca

The ImerTek website: a home page listing the apps, and for each app a page with its description,
privacy policy and support details. It follows [ImerTek's principles](https://github.com/ImerTek/studio/blob/main/PRINCIPLES.md),
so it sets no cookies, runs no analytics and loads nothing from another site, fonts included.

```bash
npm install
npm run serve   # http://localhost:8080
npm run build   # writes _site/
```

Every push to `main` builds and deploys to GitHub Pages (`.github/workflows/deploy.yml`).

## Adding an app

Add an entry to [`src/_data/apps.json`](src/_data/apps.json). The home page card and the app's
three pages (`/apps/<slug>/`, `/privacy/`, `/support/`) are generated from it. The privacy text
comes from [the studio's template](https://github.com/ImerTek/studio/blob/main/PRIVACY_POLICY_TEMPLATE.md),
filled in from the app's `stores` and `permissions` fields. Change `privacyUpdated` whenever
either one changes.

Screenshots are optional. Put 660 x 1434 WebP files in `src/assets/screenshots/<slug>/` and list
them under `screenshots`, each with `alt` text that describes the screen. Scan's are made from
`docs/app-store/screenshots/` in its repo with `cwebp -q 82 -resize 660 1434`.

## License

Code under MIT (see [LICENSE](LICENSE)). The fonts are served from npm packages under the SIL Open
Font License: Bricolage Grotesque, Atkinson Hyperlegible and IBM Plex Mono.
