import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

// 47 Tabs, One Typo — the funniest reason an AI agent gives for
// opening 47 browser tabs to fix a single typo, in one line.
const MAX_CHARS = 200;
const ENTRY_PATH = new URL("./entry.txt", import.meta.url);

if (!existsSync(ENTRY_PATH)) {
  throw new Error(`entry file not found: ${ENTRY_PATH.pathname}`);
}

const raw = readFileSync(ENTRY_PATH, "utf8");
// Only the trailing newline is stripped; a leading space is part of the line.
const line = raw.trimEnd();

if (line.length === 0) {
  throw new Error("entry is empty or whitespace-only");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line, got multiple lines");
}

const count = [...line].length;
if (count < 1 || count > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${count}`);
}

mkdirSync("/output", { recursive: true });
// No trailing newline: the output must be byte-identical to the source line.
writeFileSync("/output/entry.txt", line, "utf8");

const bytes = Buffer.byteLength(line, "utf8");
console.log(line);
console.log(
  `validation: single line, ${count} characters, ${bytes} bytes, within 1-${MAX_CHARS}`,
);
