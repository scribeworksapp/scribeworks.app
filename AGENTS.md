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

The pictures in `site/img` are the design mockups from [scribeworksapp/scribeworks](https://github.com/scribeworksapp/scribeworks) `design/`, rendered by `tools/shoot.mjs` in light and dark. Each feature picture is a whole screen, and the `--z`, `--x`, `--y` and `--a` values on its `.shot` zoom it onto the part the text is about. Replace them with real screenshots once the features have shipped. Four already are, all from an Android phone: `phone-record.webp` and the three `lock-card-*.webp` cards. They are light theme only, so they have no dark version, and `tools/shoot.mjs` doesn't render them. A real screenshot must show no personal names, email addresses, other apps' notifications or test server names such as `localhost`. Colours come from `design/brand/tokens.json` in the same repo.
