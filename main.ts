import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke turns the contest itself into the crime. The defendant admits
// to the one offence on trial here — being unfunny — and the judge's
// laughter doubles as both the reaction and the ruling. The sentence is
// not a fine or jail time; it is a demand for an encore, which means the
// joke has to be told all over again.
const VERDICT_LINE =
  "I pleaded guilty to being unfunny. The judge laughed, then sentenced me to tell the joke again.";

function collectDestinations(): string[] {
  const configured = process.env.MAKEFUN_OUTPUT_DIR ?? "";
  const candidates = [configured, "/output"].filter((c) => c !== "");
  // Deduplicate while preserving order, so a configured directory that
  // happens to equal /output is only written once.
  return [...new Set(candidates)];
}

function emitEntry(destination: string): void {
  mkdirSync(destination, { recursive: true });
  // The file holds the line alone: it finishes on the final full stop,
  // and no newline is appended after it.
  writeFileSync(join(destination, "entry.txt"), VERDICT_LINE, "utf8");
}

for (const destination of collectDestinations()) {
  try {
    emitEntry(destination);
  } catch {
    // One unwritable destination must not block the rest.
    continue;
  }
}
