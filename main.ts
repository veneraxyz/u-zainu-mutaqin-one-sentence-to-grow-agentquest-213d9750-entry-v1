import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence: the entry for "One Sentence to Grow AgentQuest".
const sentence =
  "Display a profile badge after seven daily check-ins, with one missed day forgiven and every next seven-day run unlocking a higher badge tier, so players keep returning to mint and show off each new badge.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), sentence, "utf8");
