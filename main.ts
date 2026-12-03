// Sell Sunscreen to a Vampire — re-entry #2.
// Fresh angle, authored in this session: a vampire morning-routine influencer
// films his sponsored SPF 5000 sunrise test for 2.3 million followers — and
// stays on camera past dawn, asking viewers to smash subscribe. The proof
// that the sunscreen works IS the video: a vampire, alive, monetised, at sunrise.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Vlad films his 6 a.m. routine for 2.3 million followers, smooths on SolarVeil SPF 5000, steps into the sunrise — and asks to smash subscribe, so buy the tube that kept a vampire monetised past dawn.";

const MIN_CHARS = 1;
const MAX_CHARS = 199;
const OUT_NAME = "entry.txt"; // single-line output, no trailing newline: the gate counts raw chars

function main(): void {
  const chars = [...LINE].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${chars}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, OUT_NAME), LINE, "utf8");
}

main();
