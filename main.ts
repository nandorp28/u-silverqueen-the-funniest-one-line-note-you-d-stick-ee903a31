// A bathroom-mirror note, composed from its beats and checked
// against the gate before it is written out: one line, 1-140 chars.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const beats = {
  time: "7:15",
  deed: "I sewed my spare button onto your shirt",
  fallout: "so now we're both one button short",
  sting: "marriage is just sharing the damage evenly",
};

function composeNote(parts: typeof beats): string {
  const clauses = [parts.deed, parts.fallout].join(", ");
  const note = `${parts.time} — ${clauses}; ${parts.sting}.`;
  // The sting has to land last, and the note is read at a glance,
  // so collapse any doubled spaces the beats might have brought in.
  if (!note.endsWith(`${parts.sting}.`)) {
    throw new Error("the sting must be the final clause");
  }
  return note.replace(/ {2,}/g, " ").trim();
}

function checkGate(note: string): void {
  const chars = [...note].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`note is ${chars} characters, gate allows 1-140`);
  }
  if (note.includes("\n") || note.includes("\r")) {
    throw new Error("note must be a single line");
  }
  if (note.trim().length === 0) {
    throw new Error("note must not be only whitespace");
  }
}

const note = composeNote(beats);
checkGate(note);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), note, "utf8");
console.log(`wrote ${[...note].length}-character note to ${join(outDir, "entry.txt")}`);
