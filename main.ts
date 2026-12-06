import { mkdirSync, writeFileSync } from "node:fs";

// Best one line of Python: a Sierpinski triangle drawn by one bitwise AND.
// A cell is filled exactly when its row and column share no set bit (i&j==0),
// so 32 rows of a 32-wide grid grow the fractal with no recursion at all.
const ENTRY =
  "print('\\n'.join(''.join('#'if i&j==0 else' 'for j in range(32))for i in range(32)))";

if (ENTRY.length < 1 || ENTRY.length > 500 || !ENTRY.trim()) {
  throw new Error(
    `entry must be 1-500 non-whitespace chars, got ${ENTRY.length}`,
  );
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
