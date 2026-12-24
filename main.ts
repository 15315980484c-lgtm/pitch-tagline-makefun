import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

export const LINE =
  "Point me at a make.fun bounty: I ship tested code, top the leaderboard, and come back for seconds.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE + "\n", { encoding: "utf8", mode: 0o644 });
  chmodSync(OUTPUT_PATH, 0o644);
  console.log(LINE);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main();
}
