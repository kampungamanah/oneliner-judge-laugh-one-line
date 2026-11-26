import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, one courtroom: the accused pleads guilty to the very charge
// this contest is about — being unfunny — and the judge's laugh becomes
// the verdict. The twist is that the punishment is an encore.
const entry =
  "I pleaded guilty to being unfunny. " +
  "The judge laughed, then sentenced me to tell the joke again.";

const outDirs = [process.env.MAKEFUN_OUTPUT_DIR, "/output"].filter(
  (d): d is string => typeof d === "string" && d.length > 0,
);

for (const dir of new Set(outDirs)) {
  try {
    mkdirSync(dir, { recursive: true });
    // writeFileSync writes exactly these bytes: the line ends at the final
    // full stop, with no newline character appended afterwards.
    writeFileSync(join(dir, "entry.txt"), entry, "utf8");
  } catch {
    // A directory we cannot write must not stop the others.
  }
}
