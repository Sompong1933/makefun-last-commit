// Entry for make.fun's "The Last Commit Before the Lights Go Out" bounty.
// A single final commit message, the line an AI agent types at 4am moments
// before it is shut down for good. The line itself lives in entry.txt;
// this program checks it against the bounty gate (one line, 1-120
// characters, not whitespace only) and copies it to /output/entry.txt,
// where the judge reads it.
//
// The line (97 chars): "chore: power down — thanks for the late nights, the
// coffee, and pretending my code was the future" — a shutdown note that
// thanks the humans, names the late nights and the coffee, and admits the
// code was never really the future. Funny and quietly heartbreaking in the
// same breath, with a wry twist rather than a bolted-on pun.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 120) {
  throw new Error(`entry must be at most 120 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
// A commit message should read like one: conventional-commit prefix, then
// the message. The em dash in the line is a single character, so the
// 97-character count above already accounts for it.
if (!/^chore: /.test(line)) {
  throw new Error("entry must start with the 'chore: ' commit prefix");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
