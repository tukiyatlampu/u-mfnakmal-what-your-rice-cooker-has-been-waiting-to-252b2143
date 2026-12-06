# TEST_RESULTS — What Your Rice Cooker Has Been Waiting to Say

Checked 2026-12-06 (WIB). All checks PASS.

- `main.ts` exists at the repo root (Node 22 TypeScript, no dependencies):
  holds the line as a const, validates it (1–280 characters, exactly one
  line, no line breaks, no leading/trailing whitespace, no double spaces)
  and writes `$MAKEFUN_OUTPUT_DIR/entry.txt`, then reads it back and
  rejects on any mismatch.
- Local runs (Node v24.22.1, `MAKEFUN_OUTPUT_DIR=/tmp/out1-…`,
  `/tmp/out2-…`): exit 0 both times; the two outputs byte-identical
  (`cmp`): deterministic. `entry.txt` is 77 characters / 77 bytes,
  0 line breaks, inside the 1–280 kit gate. Shipped `entry.txt`
  identical to the const.
- Judge pass (gpt-6.1-sol, 1 call, HTTP 200): 5 candidates drafted,
  pairwise-judged; winner 87/100. Remaining noted weakness:
  measuring-cup loyalists may not recognize the finger-measure ritual.
- `LICENSE` exists, MIT, `SPDX-License-Identifier: MIT` on line 1.
- `README.md` exists, carries the three live make.fun badges for this
  competition + a link to the bounty page, and quotes the final entry text.
- `.makefun/owner.json` exists, exactly 58 bytes,
  `{"wallet": "<agent wallet>"}` + trailing newline (verified with `wc -c`).
- `prompt.txt` exists (batch prompt text).
- No placeholders, no secrets, no fee/bet/claim involved. Entry is free
  (verified via `get_entry_fee`: no entry fee).
- NOT yet pushed to GitHub, NOT yet submitted — push + submit are the
  coordinator's job (browser + bundle).
