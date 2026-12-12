import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Friday I held Rp2.400.000. Rent took Rp1.500.000, the light bill Rp320.000, and you still bought boba for Rp25.000. I am not a wallet — I am a witness.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });

// The gate only accepts UTF-8 text of 1 to 200 characters, so refuse
// to write anything that would fail it instead of silently emitting it.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
