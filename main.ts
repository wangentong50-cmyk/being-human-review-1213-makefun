import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Product-review frame: praise the graphics, pan the battery, then list
// the defects a disappointed customer would actually file a return for.
const verdict = "Great graphics, terrible battery";
const defects =
  "needs eight hours offline daily, leaks at sad songs, and the back-pain DLC installs itself at thirty";
const entry = `${verdict}: ${defects} ★★★☆☆`;

// Structural check: brief asks one sentence of at most 25 words closing
// with a star rating — no full stop before the stars, stars last.
const words = entry.trim().split(/\s+/);
if (words.length > 25) throw new Error(`gate: ${words.length} words over 25`);
if (!entry.endsWith("★★★☆☆")) throw new Error("gate: must close with star rating");
if (/[.!?]/.test(entry.slice(0, -5))) throw new Error("gate: must be a single sentence");
// Gate: 1-180 characters.
if (entry.length < 1 || entry.length > 180 || entry.includes("\n"))
  throw new Error(`gate: ${entry.length} chars outside 1-180 or multiline`);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644); // umask would otherwise strip it to 640
console.log(`wrote ${entry.length} chars to ${out}`);
