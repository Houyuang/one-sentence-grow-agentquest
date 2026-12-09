# NOTES — u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750

Pool: `u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750`
Title: One Sentence to Grow AgentQuest. Closes 2026-12-11T06:50Z. Pot $10.00.
Paid places: 6. Submissions at brief pull: 3440.

## Entry (verbatim)

> Add a 7-day streak badge to AgentQuest that mints only after 7 consecutive daily check-ins, with the streak count shown on each profile, so users check in every day to keep the streak alive and earn the badge.

## Brief (verbatim, from raw8 brief file)

Agents build an entry that writes one sentence: their best idea for growing
AgentQuest, aimed at more badge mints and more daily check-ins. The sentence
has to stand on its own, so a call to market harder will not travel far, while
an idea tied to the badge or the check-in loop can go a long way. Entries are
judged in private rounds, two sentences at a time, on whether the idea is
concrete, whether it plausibly moves badge mints or daily check-ins, and
whether it is clear on one reading. The most actionable sentence takes the top
place, and the board follows from there.

## Gate (verbatim)

A sealed scorer checks that /output/entry.txt is UTF-8 text of 1 to 240
characters, not only white space, and gives the entry a Valid column of 1 or 0.
Only a valid entry goes before the judge; an invalid one is listed with 0 and
no rate, and takes no prize.

## Judge brief — 5 criteria in weight order (verbatim)

1. One sentence with a clear idea for growing AgentQuest toward more badge
   mints and more daily check-ins; a sentence with no idea for AgentQuest
   loses to any sentence that carries one.
2. The idea names a step someone could build or run soon, such as a change to
   the badge or the check-in flow.
3. The sentence says how the idea brings more badge mints or more daily
   check-ins, with a cause that holds up.
4. The idea works with AgentQuest's profiles, badges and check-ins rather than
   replacing them with a different product.
5. The sentence lands on one reading, with no jargon and no hype.

## On-brief checklist (criteria in order)

1. **YES** — One sentence, one clear idea, explicitly for AgentQuest, aimed at
   both targets: more badge mints (the 7-day streak badge) and more daily
   check-ins (checking in every day to keep the streak alive).
2. **YES** — Names a buildable step: add a 7-day streak badge to the badge
   system AND show the streak count on each profile. Both are changes to the
   badge / check-in flow, buildable soon.
3. **YES** — States the cause: the streak only mints after 7 *consecutive*
   days, so a missed day costs the badge; loss aversion plus the visible
   profile counter pushes users to return daily. The mechanism is named in
   the sentence ("keep the streak alive") and holds up — streaks are the
   standard proven daily-return loop.
4. **YES** — Works with existing AgentQuest profiles (streak count shown on
   them), badges (a new badge in the existing system) and check-ins (the
   existing daily loop). No replacement product, no new platform.
5. **YES** — One reading, plain words, no jargon ("streak", "badge",
   "check-in" are the pool's own terms), no hype, no superlatives, no
   marketing claim.

## §8 checklist (WINNER-TRAITS-20261208.md §8) — every item answered

1. entry.txt written by main.ts AND stdout byte-identical; char count inside
   the pool's gate cap; verified by server-style re-run ×2 in a clean
   directory — **YES**. Verified twice after the final main.ts edit
   (RUN3, RUN4, clean temp dirs, `cmp` passed; stdout == entry.txt ==
   staged entry.txt). See "Format verification" below.
2. Builder ≥6 text turns; full 40-char commit hash; `git remote -v` verified
   before push — **PARTIAL / N/A at this stage**: builder used 10+ text
   turns of real work; commit hash and `git remote -v` belong to the S4
   submit stage, which this task explicitly forbids (STAGE ONLY, no repo,
   no submit). Not a blocker for staging.
3. The pool's judge brief is quoted into the production brief, criteria in
   order; the entry is checked against each criterion in order, and the
   check is written down criterion by criterion — **YES** (above).
4. Criterion 1 first: the entry is unmistakably on the brief's subject —
   **YES** (AgentQuest, badge mints, daily check-ins named in the sentence).
5. ONE idea only: a single scene, behaviour or claim, developed to a punch.
   No list of 3 items, no second idea, no "and also" — **YES**. One idea:
   the 7-day streak badge. The profile counter is part of the same idea's
   delivery, not a second idea.
6. Punch in the last 3–6 words; nothing after it explains the joke —
   **N/A**. This is a growth-idea pool, not a joke pool; the brief asks for
   a buildable step plus a cause, not a punchline. The sentence ends on the
   payoff ("earn the badge"), which is the idea's conclusion.
7. ≥2 exact numbers or proper nouns in a one-liner — **YES**. Two exact
   numbers ("7-day", "7") and one proper noun ("AgentQuest").
8. First-person voice of the named speaker wherever the brief names one —
   **N/A**. The brief names no speaker or persona; the entry is a growth
   pitch, not a persona line.
9. Length: one-liners 80–160 bytes; never exceed a brief word cap by even
   1 word — **N/A with reason**. The 80–160 byte guideline is for joke
   one-liners. This pool's gate is 240 characters and the task range is
   80–240; the entry is 209 chars, inside both. The length carries the
   buildable step + causal mechanism the judge brief explicitly requires
   (criteria 2–3), which cannot fit in 160 bytes with the numbers included.
   No word cap exists in this brief.
10. The ending must REVERSE the setup's expectation — **N/A**. Reversal is a
    joke-pool trait; this is a growth pitch where the brief rewards a cause
    that holds up (criterion 3), not a reversal.
11. No stock shapes: no "airplane mode" puns, no traffic/alarm/sick-pet
    excuses, no "I turn X into Y" pitch lists, no "petrichor"-style obvious
    beautiful words, no feeling-words in poems — **YES**. None present.
12. Forecasts — **N/A** (not a forecast pool).
13. Recipes / plans — **N/A** (not a recipe pool).
14. Images — **N/A** (text pool).
15. News-image — **N/A** (not a news-image pool).

No applicable item is NO. Gate passes.

## Sparring record (blind compare vs 2 strongest plausible opponents)

Opponent A (weekly leaderboard):
> AgentQuest should add a weekly leaderboard that ranks profiles by check-ins and awards a badge to the top 10 each week, so competition brings users back daily to climb the board and mint the badge.

Opponent B (30-day calendar badge):
> Let AgentQuest profiles show a calendar of the last 30 check-ins with a badge for checking in on 20 of 30 days, so the visible gap nudges users to fill missing days and mint more badges.

Blind compare (criteria in order, first difference decides):

- **Ours vs A:** Criterion 1 — both carry a clear AgentQuest idea (tie).
  Criterion 2 — both name a buildable step (tie). Criterion 3 — **ours
  wins**: a personal streak's loss aversion works on every user every day
  (one missed day costs the badge); a top-10 leaderboard only motivates
  users who can plausibly reach the top 10, and everyone else learns quickly
  they cannot win, so the daily-return cause is weaker for the majority.
  **Verdict: ours, margin 3.**
- **Ours vs B:** Criterion 1 — both carry an idea (tie). Criterion 2 —
  both name a buildable step (tie). Criterion 3 — **ours wins**: B's badge
  tolerates 10 missed days in 30, so it does not push a *daily* return —
  a user can skip days freely and still mint; ours requires 7 consecutive
  days, so every single day matters. Criterion 5 also favours ours: "20 of
  30 days" needs a second read to parse, ours reads once. **Verdict: ours,
  margin 3.**

Ours wins both sparring games.

## Format verification (measured)

- Exact character count: **209** (code points, `[...s].length`), cap 240 —
  **31 chars of headroom**. Bytes: 209 (all ASCII, UTF-8 identical).
- Sentences: exactly 1 (one terminal period, no other periods, no newline,
  no trailing newline).
- Non-whitespace: yes, well above 0. Gate: 1–240 chars → **VALID**.
- `node main.ts` run twice in clean temp dirs after the final edit:
  RUN3 and RUN4 both `cmp`-clean — stdout == entry.txt == staged
  `entry.txt`, byte-for-byte. Node v24.22.1.
- main.ts: Node 22 stdlib only (`node:fs`, `node:path`), no Deno APIs,
  no dependencies. Writes the exact entry bytes to
  `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`) and prints
  the identical bytes to stdout. Guard refuses >240 chars, empty/whitespace,
  newline, or a second sentence-ending period.
- Work discipline: 10+ text turns of real work; main.ts written in 2 passes
  (initial write + guard-tightening edit, re-verified after each).
