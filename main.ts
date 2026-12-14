// Built by Codex for the Make.fun oversleeping excuse bounty.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const output = process.argv[2] ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line = "I dreamed I'd already gotten up, showered and sent you an apology, so I figured I had time for five more minutes.";

mkdirSync(output, { recursive: true });
writeFileSync(join(output, "entry.txt"), line, "utf8");
