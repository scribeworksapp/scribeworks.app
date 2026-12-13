# scribeworks.app

The landing page for ScribeWorks. [`README.md`](README.md) covers running, deploying and editing the page. This file is how the page **pitches**: read it before you change any words a visitor reads.

The page pitches the whole plan as built: v1 plus summaries, clean-up, speakers, model choice, sign-in and sharing, agents (MCP) and webhooks. It was written ahead of the code on SCR-12 and goes live when those features have shipped, so check each claim against `main` of the app before the site is published.

The order is the hero, the video, how it works, the features, privacy, self-host, sources, get the app. `site/privacy.html` is the privacy policy that both store listings link to. Keep it true to what the app does, and change its date when you change its meaning.

## Pitching rules (same as slideworks.app)

- **Problem first.** Every section opens with the reader's problem, then shows the feature that solves it.
- **Shipped features only.** Anything not yet built stays off the page, or goes in a "Later" row like the one under Sources. Check a claim against `main` of [scribeworksapp/scribeworks](https://github.com/scribeworksapp/scribeworks) before writing it.
- **Generic.** ScribeWorks is open source with no organisation-specific integrations; keep organisation names off the page.

## Words

Write visitor-facing copy to the [Unslop](https://github.com/cursor/plugins/blob/main/pstack/skills/unslop/SKILL.md) rules, which are not installed here:

- Plain words and short sentences, one idea each, in the active voice.
- Separate thoughts with periods and commas. Colons go only before a list.
- Sentence-case headings and straight quotes.
- State what the product does, or a number, instead of how it feels.
- Group things in their natural number rather than threes by habit.

Then run the `humanizer` skill (`.agents/skills/humanizer`, linked into `.claude/skills`) on the draft before you finish. Use it for page copy, the README and PR descriptions, but not for code or code comments. Where it and the rules above disagree, the rules above win.

## Pictures

The pictures in `site/img` are drawn from the running app, with made-up sample data, by the `landing` scenes in [scribeworksapp/scribeworks](https://github.com/scribeworksapp/scribeworks) (`src/ScribeWorks.Client/pictures/landing.pic.tsx` for the web, `src/ScribeWorks.Mobile/design-parity/pictures/landing.ts` for the phone). Each one has a light and a dark file, and the page picks one with `prefers-color-scheme`. `tools/webp.mjs` turns the drawn PNGs into WebP: 2000 px wide for the web, 600 px for the phone. A web picture is a whole page, and the `--z`, `--x`, `--y` and `--a` values on its `.shot` zoom it onto the part the text is about. Change a scene and the page reads differently, so redo those values and check them in a browser at 1280 and 390 wide, in both themes. Pictures must show only what is built on `main`, with no recorder brand, real names or company hosts, and alt text that says what is on screen. The three `lock-card-*.webp` cards are photos of a real Android lock screen, light only, and `tools/webp.mjs` leaves them alone. Before you reuse a card, check its words against `src/ScribeWorks.Mobile/modules/lock-card/android/` in the app repo.
