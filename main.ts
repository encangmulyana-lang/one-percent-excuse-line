// Entry for make.fun "The One Percent Excuse" (u-pad1221-the-one-percent-excuse-81abf91a).
// Writes exactly one line: the excuse a laptop gives as it dies at one percent battery.
// Gate 1–200 chars: this line is 117. Deterministic: writes LINE byte-for-byte, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I stretched one percent into an hour out of pure spite, so consider this my two weeks' notice, effective immediately.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
