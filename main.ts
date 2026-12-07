// main.ts — entrypoint for the news-image-20261206 v2 entry.
//
// Copies entry.png (the 1024x1024 front page for Sunday 6 December 2026)
// into MAKEFUN_OUTPUT_DIR (or "/output" when unset) and validates the
// PNG before writing. Node stdlib only — no dependencies.
//
// Usage:
//   MAKEFUN_OUTPUT_DIR=/path/to/out node main.ts
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, "entry.png");
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;
const MAX_BYTES = 1024 * 1024;

function checkPicture(bytes: Buffer): {
  problems: string[];
  width: number;
  height: number;
} {
  const problems: string[] = [];
  let width = 0;
  let height = 0;
  if (bytes.length === 0) {
    problems.push("entry.png is empty");
    return { problems, width, height };
  }
  if (bytes.length >= MAX_BYTES) {
    problems.push(`entry.png is ${bytes.length} bytes (>= 1 MiB)`);
  }
  const pngSig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (!bytes.subarray(0, 8).equals(pngSig)) {
    problems.push("entry.png is not a PNG (bad signature)");
    return { problems, width, height };
  }
  if (bytes.length < 33 || bytes.toString("ascii", 12, 16) !== "IHDR") {
    problems.push("entry.png has no IHDR chunk");
    return { problems, width, height };
  }
  // Dimensions come from the IHDR header itself (offsets 16/20),
  // 0 when the signature/IHDR cannot be read.
  width = bytes.readUInt32BE(16);
  height = bytes.readUInt32BE(20);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    problems.push(
      `entry.png is ${width}x${height}, expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT}`,
    );
  }
  return { problems, width, height };
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const bytes = readFileSync(SRC);
  const { problems, width, height } = checkPicture(bytes);
  if (problems.length > 0) {
    for (const p of problems) console.error(`error: ${p}`);
    process.exit(1);
  }
  const outFile = resolve(outDir, "entry.png");
  const copied = readFileSync(SRC);
  writeFileSync(outFile, copied);
  const written = readFileSync(outFile);
  console.log(
    `wrote ${outFile} (${written.length} bytes, ${width}x${height} PNG)`,
  );
}

main();
