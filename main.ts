import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "Libre-inspired kitchen perfume, 30g bottle (original, not the proprietary formula): perfumer's alcohol 24.0g; lavender oil 1.2g, mandarin oil 0.6g, blackcurrant bud absolute 0.2g, petitgrain oil 0.4g; orange blossom absolute 0.5g, jasmine absolute 0.4g, extra lavender oil 0.3g; white musk accord 0.8g, vanilla absolute 0.7g, cedarwood oil 0.5g, ambergris accord 0.4g. Weigh with a 0.01g scale into a clean glass bottle: base first, heart second, top last, then alcohol; swirl 1 minute, cap, label with date, and macerate 14 days in a dark cupboard, shaking gently daily. Rest 48 hours; if cloudy, chill 2 hours and filter through coffee paper. Safety: patch-test 1 spray on inner elbow, wait 24 hours, stop if redness/itching appears; keep from eyes/flame.";
const maxChars = 800;
if (text.length < 1 || text.length > maxChars) throw new Error(`entry length ${text.length} outside 1-${maxChars}`);
const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, text + "\n");
chmodSync(entryPath, 0o644);
console.log(text);
