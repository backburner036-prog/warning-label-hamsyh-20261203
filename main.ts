// Warning Label for Humans — make.fun entry
// Line (21 words, 117 chars): one clean turn in the last few words —
// buy a planner to get organised, then lose the planner, the pen,
// AND the entire week. Proxy gate winner (Dahl GLM-5.3-Flash, brief
// verbatim): round-robin mean 0.667, 2 wins — beat B (0.70) and D (0.80),
// tied A (0.50). Printed-label rhythm, true about people in general.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "WARNING: This human will buy a planner to finally get organised, then lose the planner, the pen, and the entire week.";

// Gate: entry must be 1–180 characters, at most 25 words, one line, not only whitespace.
const words = LINE.trim().split(/\s+/).length;
if (
  LINE.length < 1 ||
  LINE.length > 180 ||
  words > 25 ||
  LINE.includes("\n") ||
  !LINE.trim()
) {
  throw new Error(
    `line fails gate: ${LINE.length} chars, ${words} words`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
