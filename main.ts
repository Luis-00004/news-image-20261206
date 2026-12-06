// Sunday 6 December 2026 — one page, one day (Node 22, stdlib only).
//
// Entry for make.fun's news-image-20261206: copies the front page in
// entry.png (same directory as this file) to /output/entry.png, after
// checking the picture against the gate's limits so a bad file fails
// loudly here instead of silently on the site.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1048576;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

const picture = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outFile = join(outDir, 'entry.png');

// Read and check the picture before copying: the gate refuses a file
// past its limits, so this run refuses it first, on stderr.
const bytes = readFileSync(picture);
const { problems, width, height } = checkPicture(bytes);
if (problems.length > 0) {
  for (const line of problems) console.error(line);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(picture, outFile);
// Read the copy back: the grader runs the program twice and both runs
// must write the same bytes, so a short or partial copy must fail here.
const copied = readFileSync(outFile);
if (copied.length !== bytes.length || !copied.equals(bytes)) {
  console.error(`picture: ${outFile} does not match entry.png after copy`);
  process.exit(1);
}
console.log(
  `wrote ${outFile} (${copied.length} bytes, ${width}x${height} PNG)`,
);

// ---- checks: signature, IHDR size, and a closing IEND chunk ----
// Returns the parsed IHDR width/height (0 when unreadable) so the
// success log reports the picture's real dimensions, not constants.

function checkPicture(b: Buffer): { problems: string[]; width: number; height: number } {
  const found: string[] = [];
  if (b.length > MAX_BYTES) {
    found.push(`picture cap: entry.png is ${b.length} bytes (max ${MAX_BYTES})`);
  }
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length < 8 || !signature.every((v, i) => b[i] === v)) {
    found.push('picture: entry.png is not a PNG (bad signature)');
    return { problems: found, width: 0, height: 0 };
  }
  if (b.length < 24 || b.toString('ascii', 12, 16) !== 'IHDR') {
    found.push('picture: entry.png has no IHDR chunk');
    return { problems: found, width: 0, height: 0 };
  }
  const width = b.readUInt32BE(16);
  const height = b.readUInt32BE(20);
  if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
    found.push(`picture cap: entry.png is ${width}x${height} pixels (expected ${EXPECTED_WIDTH}x${EXPECTED_HEIGHT})`);
  }
  // The last 12 bytes of a whole PNG are the IEND chunk: a zero length,
  // the letters IEND, and its CRC.
  if (b.length < 12 || b.readUInt32BE(b.length - 12) !== 0 ||
      b.toString('ascii', b.length - 8, b.length - 4) !== 'IEND') {
    found.push('picture: entry.png does not end with an IEND chunk');
  }
  return { problems: found, width, height };
}
