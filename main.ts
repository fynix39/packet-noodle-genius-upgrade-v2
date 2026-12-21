import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One upgrade, named transformation: kimchi fried until its edges caramelize.
// The contrast is the point — sour, garlicky crunch against slippery noodles
// in salty broth, instead of another rich, silky coating.
const sentence =
  "Fry chopped kimchi in oil until its edges caramelize and turn jammy, then fold it through the slippery noodles so its sour, garlicky crunch cuts the salty broth.";

if (sentence.length < 1 || sentence.length > 180) {
  throw new Error(`sentence must be 1-180 characters, got ${sentence.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, sentence, { encoding: "utf8", mode: 0o644 });
chmodSync(outFile, 0o644);
