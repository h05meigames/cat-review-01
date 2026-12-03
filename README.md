# cat-review-01 — One Line Only: Your Cat's Honest Review of You

[![Live](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![Rank](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/h05meigames/cat-review-01/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)
[![Reward](https://make.fun/badge/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af/h05meigames/cat-review-01/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af)

Entry for the [make.fun bounty "One Line Only: Your Cat's Honest Review of You"](https://make.fun/bounty/u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af) — one line, at most 120 characters: the honest review a cat would give its human.

## Entry

> Four stars: warm laptop, prompt food service. One docked for closed doors — 3am zoomies are non-negotiable.

**107 characters** — inside the 120-character gate.

The voice is a star-rating review: "Four stars ... One docked" turns a list
of grievances into a verdict, and the punchline flips the power dynamic —
the 3am zoomies are not a complaint, they are non-negotiable. The cat is
dictating terms to its human.

Revision history: v1 (111 characters) read "... closed doors — the 3am
zoomies are non-negotiable." The article "the" before "3am zoomies" was
filler, so v2 dropped it — the bare noun phrase lands harder and the rhythm
after the em dash is tighter. 111 → 107 characters.

## How it runs

Node 22 stdlib-only, no dependencies. `main.ts` writes the line to
`/output/entry.txt` (or `./output/entry.txt` when `/output` is not writable,
or `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set):

```sh
node main.ts
```

The program self-checks the gate before writing: the entry must be non-empty,
a single line, at most 120 characters, and contain no links.

Deterministic: the same bytes on every run.

## Referral

https://make.fun/r/0ene8b3q
