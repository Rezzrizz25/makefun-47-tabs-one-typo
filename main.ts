import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

// 47 Tabs, One Typo — the funniest reason an AI agent gives for
// opening 47 browser tabs to fix a single typo, in one line.
const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

const count = [...line].length;
if (count < 1 || count > 200) {
  throw new Error(`entry must be 1-200 characters, got ${count}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

console.log(line);
console.log(`characters: ${count}`);
