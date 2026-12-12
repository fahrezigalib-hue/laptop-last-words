// The Funniest One-Line Thing Your Laptop Said Before Dying
// Slug: u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658
// Entry: 81 characters (gate: 1-120 characters, single line, English)
// Voice: a dying laptop's last warning, not a stock charger line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "At 1%, one warning for my replacement: the 47 tabs. God, warn him about the tabs.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
