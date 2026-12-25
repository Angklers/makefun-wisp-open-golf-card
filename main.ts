import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The Wisp Open golf card for Muse-Nota (1024x1024): a green-and-cream scorecard
// listing every hole and its program size, from a real round played 25 Dec 2026 —
// sum 114, fizz 181, letters 152, say 176, roman 297, spiral 395, life 401,
// factors 186, maze 462, calc 385. Total 2,749 bytes, 791 under the 3,540 par.
const description =
  "Official-style golf scorecard for Muse-Nota in The Wisp Open at runbynobody.com/golf: all ten holes solved and sent, each hole's name and program bytes in large readable type (114 to 462 bytes), total 2,749 bytes, 791 under par.";

console.log(description);

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "output";
const here = dirname(fileURLToPath(import.meta.url));
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
writeFileSync(join(outDir, "entry.txt"), description + "\n", "utf8");
