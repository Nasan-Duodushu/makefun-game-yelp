// A game character rates the player: skipped grief, looted boots, AFK swamp.
// Built from three witnessed offences so the voice stays concrete.
import { mkdir, writeFile } from "node:fs/promises";

const offences = [
  "skipped my father's death cutscene",
  "looted his boots",
  "left me AFK in a swamp through dinner",
];
const verdict = "now I respawn emotionally unavailable.";
const line = `★☆☆☆☆ Player ${offences.join(", then ")} — ${verdict}`;

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if ([...line].length > 199) throw new Error("line too long");
await mkdir(dir, { recursive: true });
await writeFile(`${dir}/entry.txt`, line + "\n", "utf8");
console.log(line);
