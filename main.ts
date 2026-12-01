import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "I survived two cracked screens, one toilet swim, and 47 open tabs, and I'm spending my last 1% to tell you I outlived your last three relationships.";

if (ENTRY.trim().length < 1 || ENTRY.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${ENTRY.length}`);
}

// Write ENTRY exactly, with no trailing newline.
const outPath = "/output/entry.txt";
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
