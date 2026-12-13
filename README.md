# scribeworks.app

This is the landing page for ScribeWorks. The app itself lives in [`scribeworksapp/scribeworks`](https://github.com/scribeworksapp/scribeworks), and the documentation in [`scribeworksapp/docs`](https://github.com/scribeworksapp/docs).

[`site/`](site/) is the website: plain HTML and CSS with no build step. `index.html` is the landing page and `privacy.html` is the privacy policy at `scribeworks.app/privacy`. `site.js` adds the copy buttons on the code boxes and plays the video in the page. The site sets no cookies and has no analytics. The video's player comes from YouTube and loads only after a click; without JavaScript it is a link. [`AGENTS.md`](AGENTS.md) sets out how the page pitches. Read it before you change any copy.

## Before it goes live

- Put the numeric App Store id in the App Store badge link in `site/index.html` (search for `APP_STORE_ID`). Nothing fills it in: the deploy workflow publishes `site/` as it is.
- Check the docs links (`/start/quickstart/` and `/start/configuration/`) against the docs site.
- Swap the drawn store badges for Apple's and Google's official badge artwork.

## Pictures

Most pictures in `site/img` come from the design mockups in the app repo. `phone-record.webp` and the `lock-card-*.webp` cards are screenshots from a real phone, and `tools/shoot.mjs` leaves them alone. To render the mockups again you need `playwright-core`, a Chromium binary and `cwebp`:

```sh
CHROME=<path to chrome-headless-shell> node tools/shoot.mjs <path to scribeworks>/design
```

## Run it locally

Open `site/index.html` in a browser, or serve the folder:

```sh
npx serve site
```

## Deploy

Merging to `main` publishes the site. [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) uploads `site/` to the Cloudflare Pages project `scribeworks`, which serves `scribeworks.app` and `www.scribeworks.app`. It runs when something under `site/` or the workflow changes, and you can start it by hand from the Actions tab.

The workflow needs two secrets, set on the repository or on the `scribeworksapp` organisation: `CLOUDFLARE_API_TOKEN`, a token with **Account → Cloudflare Pages: Edit**, and `CLOUDFLARE_ACCOUNT_ID`. Until both exist, the workflow skips the deploy step and leaves a notice, so the run still passes.

Every pull request that touches `site/` gets a preview. [`.github/workflows/preview.yml`](.github/workflows/preview.yml) publishes `site/` to the same Pages project on the branch `pr-<number>` and keeps one comment on the pull request with the link. Pull requests from forks get no secrets, so they get the artifact only.

To deploy by hand with the same token in your environment:

```sh
npx wrangler pages deploy site --project-name scribeworks --branch main
```
