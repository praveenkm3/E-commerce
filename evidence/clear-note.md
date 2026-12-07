# /clear and re-grounding note

**Method.** Task A and Task B ran as two separate headless `claude -p` sessions in the same worktree,
without `--resume`, so Task B started with an empty conversation. This simulates `/clear`; it is not the
interactive `/clear` command. Prompts: `prompts/clear-taskA.txt`, `prompts/clear-taskB.txt`.
Answers: `outputs/clear-taskA.md`, `outputs/clear-taskB-after-clear.md`.

- **Task A** (read-only): explain how the cart total is calculated and displayed. The agent named
  `Cart.jsx`, `CartSlice.js` and `store.js`, noted the total is computed in the component, ignores
  `discountPercentage`, and is unformatted. No files modified.
- **Task B** (fresh session, started "Read CLAUDE.md, then ..."): add a test proving `decreaseQuantity`
  removes an item at quantity 0, then report checks.

## Lost
- Everything from Task A. Asked in Task B what the previous task was, the agent answered "I have no
  record of one". The Cart.jsx findings were not carried over.

## Restored
- Project rules, from CLAUDE.md: it added Vitest (the one allowed dependency), added the
  `"test": "vitest run"` script, wrote plain reducer tests with no React or Provider, put the test next
  to the slice, and ran lint, build and test and reported the actual results. My re-run confirmed lint
  clean, build passing and 2 of 2 tests passing.

## Caveat
Headless Claude Code loads CLAUDE.md automatically, so I cannot separate the effect of the explicit
"Read CLAUDE.md" instruction from auto-loading.
