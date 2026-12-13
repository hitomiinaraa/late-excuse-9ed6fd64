// A tiny courtroom drama, told flat, as if it were a flat tyre.
// The formality of testifying against the smallness of a goldfish
// does the heavy lifting, and the bowl at the end is the verdict.
// Nothing here needs explaining, which is exactly why it sounds true.
// A straight face turns an absurd errand into sworn testimony.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, I was testifying in my goldfish's divorce; she got the bowl.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
