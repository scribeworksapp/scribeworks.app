# scribeworks.app

The landing page for ScribeWorks. [`README.md`](README.md) covers running, deploying and editing the page. This file is how the page **pitches**: read it before you change any words a visitor reads.

Today the page is a holding page: the name, the licence, and links to the docs and the code. The pitch is written once ScribeWorks has shipped features to show.

## Pitching rules (same as slideworks.app)

- **Problem first.** Every section opens with the reader's problem, then shows the feature that solves it.
- **Shipped features only.** Anything not yet built goes in a roadmap's Next or Planned column. Check a claim against `main` of [scribeworksapp/scribeworks](https://github.com/scribeworksapp/scribeworks) before writing it.
- **Generic.** ScribeWorks is open source with no organisation-specific integrations; keep organisation names off the page.

## Words

Write visitor-facing copy to the [Unslop](https://github.com/cursor/plugins/blob/main/pstack/skills/unslop/SKILL.md) rules, which are not installed here:

- Plain words and short sentences, one idea each, in the active voice.
- Separate thoughts with periods and commas. Colons go only before a list.
- Sentence-case headings and straight quotes.
- State what the product does, or a number, instead of how it feels.
- Group things in their natural number rather than threes by habit.

Then run the `humanizer` skill (`.agents/skills/humanizer`, linked into `.claude/skills`) on the draft before you finish. Use it for page copy, the README and PR descriptions, but not for code or code comments. Where it and the rules above disagree, the rules above win.
