// One-line excuse for forgetting to reply (make.fun entry).
// The joke: "after this one thing" escalates into raising a child —
// the delay is measured in years, and the final beat is the picture
// of Emma, now 9, saying hi herself.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I saw your text, thought 'I'll reply right after this one thing,' and that one thing was raising Emma — she's 9 now, and she says hi.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
