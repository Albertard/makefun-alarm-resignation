// Your Alarm Clock's Resignation Letter, In One Line
// Writes the resignation letter to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output), with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I resign, effective tonight: after 1,472 snoozes, I refuse to ring for someone who treats 7 a.m. as a suggestion. Please direct all future mornings to the coffee maker.";

function gate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 199) {
    throw new Error(
      `entry must be 1-199 characters, got ${chars.length}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
}

gate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
