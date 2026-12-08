// Best AI Shorts Formula — Lock Hook, Caption & Retention
// make.fun competition: u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
//
// Writes the formula to /output/entry.txt. The gate requires 1-280 characters,
// so the formula is a dense, rerunnable spec: hook template (first 2 seconds),
// caption system, second-by-second retention beats applied to the example
// Short "I Let My AI Farm a Testnet While I Slept", and the tool chain with
// exact settings. No network, no secrets, no input files.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const FORMULA =
  "HOOK 0-2s: alarm 06:00, balance up; VO 'My AI farmed all night—then broke.' " +
  "Loop: how much? " +
  "CAPTIONS: word-by-word bold white, yellow $/nums, low-center. " +
  "BEATS: 2-8 agent 02:00/03:30/05:00; 8-14 fail; 14-24 payoff; 24-30 tomorrow Q. " +
  "TOOLS: CapCut, 1080x1920/30fps, cut 1.5s.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters.
if (FORMULA.length < 1 || FORMULA.length > 280) {
  throw new Error(`formula is ${FORMULA.length} chars, must be 1-280`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");

// Validate the written output by reading it back: it must decode as valid
// UTF-8, be 1-280 characters, and not be whitespace-only. Fail loudly so a
// bad write never passes silently.
const written = readFileSync("/output/entry.txt", "utf8");
const charCount = [...written].length;
if (written !== FORMULA) {
  console.error("error: /output/entry.txt does not match the formula");
  process.exit(1);
}
if (charCount < 1 || charCount > 280) {
  console.error(`error: entry is ${charCount} chars, must be 1-280`);
  process.exit(1);
}
if (written.trim().length === 0) {
  console.error("error: entry is blank or whitespace-only");
  process.exit(1);
}
console.log(`wrote /output/entry.txt (${charCount} chars, ${Buffer.byteLength(written, "utf8")} bytes)`);
console.log(`validated /output/entry.txt: valid UTF-8, ${charCount} chars, non-blank`);
