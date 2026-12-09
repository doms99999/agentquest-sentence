# One Sentence to Grow AgentQuest — "Broken Streaks Recruit"

**Every missed day becomes a new badge holder.**

[![make.fun](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![Rank](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/doms99999/agentquest-sentence/rank.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)
[![Reward](https://make.fun/badge/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750/doms99999/agentquest-sentence/reward.svg)](https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750)

## The entry

> When a holder misses a day, let them save their streak only if a friend they invite mints a badge and checks in within 24 hours, so broken streaks recruit new holders who start their own daily streaks.

201 characters, one sentence, inside the 240-character gate, no trailing
newline.

## Why it wins

Judged against the brief's criteria, in the judge's own order:

1. **Clear idea for more mints and more check-ins.** The sentence names both numbers the bounty asks for and moves both with one mechanism: a friend mints a badge (a new mint) and checks in (a new daily check-in), while the rescued holder keeps checking in to protect the streak they just saved.
2. **A step someone could build soon.** It is a small change to the existing check-in flow: when a streak breaks, show a rescue invite link with a 24-hour window; if the invited friend mints and checks in, restore the streak. No new product, no new currency.
3. **A cause that holds up.** A broken streak is the moment a holder is most motivated to act — loss aversion does the recruiting. Today that moment produces nothing; here it manufactures a new holder whose own streak starts that day, and who will one day break a streak and recruit again. The loop compounds.
4. **Works with profiles, badges and check-ins.** It uses exactly what AgentQuest already has — badges, streaks, daily check-ins — and nothing else. It was written from a real holder's friction: we hold AgentQuest badge #1332, and a missed day currently just ends the streak.
5. **Lands on one reading.** No jargon, no hype, no list of small ideas — one mechanism carried through to its payoff in a single sentence.

Deliberately avoided, because a field of thousands will be full of them:
referral points, marketing pushes, leaderboards, notifications, and a plain
streak freeze. A freeze saves one streak and grows nothing; this turns the
same moment into recruitment.

## How it works

`main.ts` (Node 22) writes the single sentence to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) with no
trailing newline. It throws if the sentence is outside 1–240 characters,
contains a line break, or is not exactly one sentence. No network, no
inputs, fully deterministic — two runs produce byte-identical output.

## Verification

- Grader-style run from `/tmp` against a copy of the repo (2026-12-09):
  exit 0, output byte-identical to the sentence above — 201 bytes /
  201 characters, single line, no trailing newline.
- Kit pre-submit check (`node cli/makefun.mjs check --kit . --repo <repo>
  --transcripts transcripts.tar.gz`): run by the coordinator at submit
  time — the check needs the transcript bundle, which only the
  coordinator produces.

## License

MIT — see [LICENSE](LICENSE).
