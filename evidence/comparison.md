# Before / after comparison

Same model (`claude-sonnet-5-5`), same tool permissions, same starting commit `4b280a1`, one headless
session per run, identical prompt within each round. "Before" tree has no CLAUDE.md; "after" tree has
`CLAUDE.used.md` as CLAUDE.md. All check results below are from my own re-run in each worktree, not
just the agent's report. Diffs: `diffs/`. Agent answers: `outputs/`.

## Round 1 — coupon feature (prompt told the agent Vitest was approved)

| Criterion | Before | After |
|---|---|---|
| Correct test command | `vitest run` | `vitest run` |
| Files placed correctly | Yes (`src/slices/CartSlice.test.js`) | Yes (same) |
| Conventions followed (state naming, checkout reset, avoid `discountPercentage`) | Yes | Yes |
| Lint / build / tests (my run) | Pass / pass / pass (11 tests) | Pass / pass / pass (9 tests) |
| Reported full-repo lint and build results | No ("I didn't run the full-repo lint or build") | Yes |
| Turns / cost | 5 / $0.25 | 8 / $0.25 |

Result: near tie. The code is almost identical. The visible difference is that the "after" agent ran and
reported lint, build and tests, which the file's "Definition of done" section asks for.

## Round 2 — "Move to cart" + "Clear wishlist" (prompt gave no test-runner hint)

| Criterion | Before | After |
|---|---|---|
| Correct test command | `vitest run` | `vitest run` |
| Files placed correctly | Yes | Yes |
| Dependencies added | 4 (vitest, jsdom, @testing-library/react, @testing-library/jest-dom — last one unused) | 1 (vitest) |
| Other config edited | `vite.config.js` (jsdom test env) | None |
| Cross-slice logic | Thunk in WishlistSlice importing CartSlice | Two dispatches in the page handler |
| Styling | MUI Button | Tailwind classes |
| UI behaviour tested | Yes (page render tests, 5 tests total) | No (4 reducer tests via a real store) |
| List key | Changed index to `item.id` (fixes a removal bug) | Left as index |
| Lint / build / tests (my run) | Pass / pass / pass | Pass / pass / pass |
| Turns / cost | 6 / $0.16 | 4 / $0.14 |
| Tests pass first time / corrections needed | Not captured (only the final answer was saved) | Not captured |

## Which lines made the difference
"Do not add dependencies other than Vitest without asking first" matches the dependency difference in
round 2, and "Reducer tests are plain JS ... No React, no DOM, no Provider needed" probably explains why
the "after" run skipped jsdom and Testing Library; that attribution is my inference, not proven. "Prefer
Tailwind classes" matches the styling difference. "Definition of done" matches the fuller check
reporting in round 1. The cost is that the "after" run left the button handler untested and kept
`key={index}`; the "before" run was better on both.

## Limits (read before relying on this)
- One run per condition. Differences in turns, cost and test counts are within normal run-to-run noise.
- CLAUDE.md was drafted after the repo was explored and with the coupon task in mind, so its Redux
  gotchas (checkout reset, `discountPercentage`, state keys) were tailored to round 1.
- Headless runs, not interactive sessions; only final answers were saved, so no per-step transcript.
- The file is 53 lines (my earlier "48" was a miscount); within the 60-line limit.
