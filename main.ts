// Wi-Fi Password Punchline Sprint — entry program.
// Writes one single-line joke about Wi-Fi passwords to /output/entry.txt.
// The joke must stay 1-140 characters, one line, no trailing explanation.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I set our Wi-Fi password to my New Year's resolution \u2014 nobody's been online since January.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space, on a single line. Fail loudly here
// instead of shipping an entry the gate would refuse.
const chars = [...JOKE];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`entry is ${chars.length} characters, must be 1-140`);
}
if (JOKE.trim().length === 0 || JOKE.includes("\n")) {
  throw new Error("entry must be one non-blank line");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, JOKE, "utf8");
console.log(JOKE);
console.log(`(${chars.length} characters)`);
