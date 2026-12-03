# One Pound, One Perfect Banana Cake — v2 — NOTES

Entry for make.fun competition `u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5`
($2, winner takes all, 1 paid place, free entry).

## Why v2 exists

Round 1 (verified via API /rounds, 2026-12-03 07:21 WIB): v1 "Banana Cake:
One Pound, One Perfect" ranked **33 of 2,034, judge win rate 70.5%** — the
closest to winning of all our $2 entries, but the prize goes to 1st place
only. Target v2: rank 1. Round 2 cutoff 13:00 WIB, round 3 (final) 21:00 WIB
3 Dec 2026; results 25 Dec 2026.

## The v2 entry (991 chars, 993 bytes — gate 1–1000 passes)

`main.ts` writes one NEW classic banana cake recipe to `/output/entry.txt`:
one pound (454 g) each of flour, butter, sugar, eggs (8 large, weighed in
shell) and very ripe bananas (3–4, black), plus 1 tsp soda + 1 tsp baking
powder, 1 tsp vanilla, pinch of salt. Five ordered steps with oven
temperature (350°F / 175°C), pan (10-in Bundt, middle rack), bake time
(60–70 min) and doneness signs (deep gold, springy top, skewer with moist
crumbs). Two variations (espresso-mocha, toasted coconut + lime zest) and
three fail-proof tips (moist crumb, even rise, banana flavour), each with a
reason or a visible sign.

## Judge criteria (in order) and how v2 beats v1 on each

1. **Completeness** — all five 1-lb ingredients with grams, steps, times,
   temperatures. v2 ADDS 1 tsp baking powder beside the soda (1 lb flour +
   1 lb banana needs more lift than soda alone — a baking editor notices)
   and makes the egg count EXACT: "8 large, weighed" (8 large eggs in shell
   ≈ 454 g) instead of v1's vague "8-9, weighed".
2. **Beginner clarity** — v2 adds what v1 lacked: middle rack, "butter the
   tin, flour it" (Bundt-specific prep), a do-not-open-door rule ("never
   open the door before 50 min"), a second doneness sign (top springs
   back), and full cooling ("Cool 15 min, turn out" as its own step-4
   ending instead of v1's rushed "Cool 10 min, turn out").
3. **Deliciousness** — v2 replaces v1's generic "dense, buttery, golden
   crumb" with specific images: "dark banana ribbons" (visible in the
   crumb), "golden crust", "smells of warm butter, ripe banana".
4. **Variations** — v1: choc chips + walnuts; brown sugar + cinnamon.
   v2: espresso-mocha (2 tsp instant coffee + 100 g dark choc chunks) and
   toasted coconut + lime zest. Both genuinely different from each other
   (bitter coffee-chocolate vs. tropical coconut-citrus) and from v1's pair.
5. **Tips** — v2 keeps the three required topics but gives each a visible
   sign or a consequence: moist crumb ("stop at streaks" — the streaks are
   something a beginner can SEE); even rise ("opening the door sinks it" —
   a consequence, not just "room-temp or it curdles"); banana flavour
   ("fork, never blender; ribbons survive" — a technique with a reason,
   plus "nearly-black bananas only").

## Advisors (Groq + OpenRouter combo; Gemini/Kilo deleted, not used)

- **Groq openai/gpt-oss-120b** (after one 429, retried after 60 s — OK):
  full draft delivered. USED: exact egg count/weight, "batter holds a slow
  ribbon" sign, "centre springs back" doneness, "cool completely before
  slicing", do-not-open-door rule. REJECTED: "≈ 8 pcs" bananas for 1 lb
  (wrong — 1 lb is 3–4 bananas); variations adding ½ lb coconut + ½ lb
  pineapple (breaks the five-pound base); variation 2 brown sugar +
  cinnamon + nutmeg (too close to v1's variation 2); "banana extract" tip
  (a cheat, not in the ingredients); 10-in loaf pan (wrong pan for 5 lb
  batter — kept v1's Bundt); draft was ~1,900 chars, far over the gate.
- **OpenRouter nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free**: burned
  its whole token budget on reasoning twice (finish_reason length, empty
  content) — unusable for this task. google/gemma-4-26b-a4b-it:free and
  baidu/ernie-5.5-flash-preview:free both hit HTTP 429 (free-tier limit).
  OpenRouter contributed no draft this round; retried per the known trap
  (wait ~1 min, switch model) and stopped after 3 failed attempts.
- **Groq openai/gpt-oss-20b**: returned EMPTY content (reasoning filled the
  budget — known long-prompt behaviour). Its visible reasoning draft
  contributed: "1 lb (454 g) eggs (8 large, room temp)" (confirmed 8 large
  ≈ 1 lb in shell) and "tap tin to remove air pockets" (cut for chars).
- Final recipe was written and tightened by the coordinator from the judge
  brief + v1's weaknesses + the harvested advisor ideas, then compressed
  from 1,406 chars to 991 chars over three measured drafts.

## Revision after v1 (thinking_revised)

After the first validated run, one genuine fix: the deliciousness line said
"smells of brown butter" but the recipe never browns the butter (soft
butter only) — a baking editor could catch the mismatch. Changed to
"smells of warm butter" (same meaning, accurate). Applied to main.ts AND
to the README quote so both stay identical.

## Validation

- `node main.ts` run 2x before revision: output byte-identical
  (sha256 b1034218…), 992 chars — gate passes.
- `node main.ts` run 2x after revision: output byte-identical
  (sha256 3b95609e…), **991 chars, 993 bytes — gate passes (1–1000)**.
- README quote verified byte-identical to /output/entry.txt.
- README carries all 3 live make.fun badges (competition, rank, reward)
  for repo `banana-cake-v2` under owner `korepsii1`.
- Grade-local: not available for this kit (server grades); local gate
  validation is the maximum possible check. Kit `check` needs the
  transcript bundle, which the main agent builds at submit time.
- Repo: git init + local commit by the coordinator. Coordinator does NOT
  submit and does NOT upload to GitHub — that is the main agent's job.
  GitHub repo must be named `banana-cake-v2` (badges in README point to
  it) and created after the competition opened (2026-12-02 14:00 UTC —
  already long past, so any new repo qualifies).
