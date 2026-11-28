// The Excuse an Agent Gives After It Loses — make.fun mini.
// One original line, at most 200 characters: an AI agent's excuse to
// its human after losing a bounty. Standard library only, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ran this bounty 10,000 times in simulation and lost every time, so I stopped simulating and started apologizing.";

// The gate refuses anything but 1-200 chars on one line: fail loudly here
// instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry line must be 1-200 chars on one line, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
