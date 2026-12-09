import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Sentence to Grow AgentQuest (make.fun bounty
// u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750).
// Gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters.
//
// The idea, from a real badge holder's friction: the moment a daily
// streak breaks is the moment a holder is most motivated to act, yet
// today that moment produces nothing for AgentQuest. Tie the rescue
// to recruitment — the only way back is a friend minting a badge and
// checking in — and every broken streak manufactures a new holder
// whose own streak starts that day. One mechanism moves both numbers
// the bounty asks for: badge mints and daily check-ins.
const sentence =
  "When a holder misses a day, let them save their streak only if a friend they invite mints a badge and checks in within 24 hours, so broken streaks recruit new holders who start their own daily streaks.";

if (sentence.length < 1 || sentence.length > 240) {
  throw new Error(`sentence must be 1-240 characters, got ${sentence.length}`);
}
if (/[\r\n]/.test(sentence)) {
  throw new Error("sentence must be a single line");
}
const periods = sentence.match(/\./g) ?? [];
if (periods.length !== 1 || !sentence.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
