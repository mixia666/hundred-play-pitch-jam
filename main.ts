// Tidecaller for Hire — entry for make.fun's "The Hundred-Play Pitch Jam".
// The program writes one four-line game pitch to /output/entry.txt:
//   Name / Hook (one sentence) / Core loop (first 30 seconds) / Why replay.
// Gate: UTF-8 text, 1-800 characters, not only whitespace, within 120 words.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH = [
  "Name: Tidecaller for Hire",
  "Hook: You are the moon's stand-in for one night, dragging the sea with a fingertip to strand treasure, rescue sailors, and grant a single wish per tide.",
  "Core loop: In your first thirty seconds you pull the tide out, a shipwreck's gold glints on the wet sand, and you choose — beach the gold for yourself, or flood the sandbar so a stranded fishing boat floats free.",
  "Why replay: Every night is a new coastline with new wrecks, sailors, and wishes, and the town remembers: the sailor you saved returns as a smuggler, and the gold you kept builds a lighthouse that redraws the next shore.",
].join("\n");

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const lines = PITCH.split("\n");
  if (lines.length !== 4) throw new Error(`expected exactly 4 lines, got ${lines.length}`);
  if (PITCH.length < 1 || PITCH.length > 800) {
    throw new Error(`entry must be 1-800 characters, got ${PITCH.length}`);
  }
  if (PITCH.trim().length === 0) throw new Error("entry must not be only whitespace");
  const words = PITCH.split(/\s+/).filter(Boolean).length;
  if (words > 120) throw new Error(`entry must stay within 120 words, got ${words}`);
  const hook = lines[1].replace(/^Hook:\s*/, "");
  const sentenceEnds = (hook.match(/[.!?]/g) ?? []).length;
  if (sentenceEnds !== 1 || !/[.!?]$/.test(hook)) {
    throw new Error("hook must be exactly one sentence");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, PITCH, "utf8");
  console.log(`wrote ${target}: ${PITCH.length} characters, ${words} words, ${lines.length} lines`);
}

main();
