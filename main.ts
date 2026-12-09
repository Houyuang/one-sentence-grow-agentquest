import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, one growth idea for AgentQuest — a 7-day
// streak badge that mints only after 7 consecutive daily check-ins,
// with the streak count shown on the profile. Kept as a single string
// so the file and stdout are byte-identical by construction.
const ENTRY =
  "Add a 7-day streak badge to AgentQuest that mints only after 7 consecutive daily check-ins, with the streak count shown on each profile, so users check in every day to keep the streak alive and earn the badge.";

// Fail loudly rather than emit an entry the gate would reject.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters,
// not only white space. The brief also requires exactly one sentence,
// so a newline or a second sentence-ending period is refused too.
if ([...ENTRY].length > 240 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry must be 1-240 non-whitespace characters, got ${[...ENTRY].length}`
  );
}
if (ENTRY.includes("\n") || (ENTRY.match(/\./g) || []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
process.stdout.write(ENTRY);
