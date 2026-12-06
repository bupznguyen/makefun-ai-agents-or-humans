// AI Agents or Humans: One Line — Who Earns More by 2027?
// Writes a single line (<= 280 chars) picking a side with its sharpest reason.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027, AI agents earn more than humans: one API call hires ten thousand workers who bill by the millisecond, never ask for a raise, and leave the human with one job \u2014 signing the invoice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
chmodSync(outFile, 0o644);
