// Funniest One-Line Programmer Horoscope — make.fun entry
// Writes the entry line to entry.txt (must be 1-159 chars, UTF-8).
//
// The grader runs `node /bot/main.ts` with a read-only working directory,
// so the output must NOT be written relative to the CWD. Resolve the
// destination from $MAKEFUN_OUTPUT_DIR and fall back to the current
// directory, so a local `node main.ts` inside the repo still writes
// ./entry.txt. The output directory is created if it does not exist yet.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The moon is in your eighth house of production: today a bug you fixed in 2019 returns, wearing a new ticket number.";

function resolveOutPath(): string {
  const raw = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  const dir = raw ? raw : ".";
  mkdirSync(dir, { recursive: true });
  return join(dir, "entry.txt");
}

const outPath = resolveOutPath();
writeFileSync(outPath, ENTRY + "\n", "utf8");
// chmod after the write: the mode passed to writeFileSync is still
// masked by the process umask, so force 0644 explicitly.
chmodSync(outPath, 0o644);
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
