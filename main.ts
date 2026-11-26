// The One-Line Cat Joke That Lands
// A single joke about cats: setup, turn, punchline, nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "My cat shoved my laptop off the table, stared at me, and meowed like I'd been the one using it wrong the whole time.";

if (line.length > 200) {
  throw new Error(`entry is ${line.length} chars, over the 200 limit`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
