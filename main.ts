// cutest-kitten-picture — courier for the make.fun "Cutest Kitten Picture Showdown" bounty.
//
// What this does, in one sentence: it copies the finished kitten picture
// (entry.png, sitting next to this file) into the output directory the
// platform provides, so the judge sees exactly the image in this repo.
//
// The picture itself is a single still image, so there is nothing to render
// or compute at run time. The job of this script is only to deliver that
// file faithfully: check it is really there, check it really is an image,
// and write an identical copy to the destination. If anything looks wrong
// it stops loudly instead of handing over a broken or empty file.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths from this file's own location, never from the working
// directory, so the script behaves the same wherever it is launched from.
const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");

if (!existsSync(sourcePath)) {
  throw new Error(`entry.png not found next to main.ts (looked in ${here})`);
}

const info = statSync(sourcePath);
if (!info.isFile() || info.size === 0) {
  throw new Error(`entry.png is missing or empty (${info.size} bytes)`);
}
if (info.size > 1024 * 1024) {
  throw new Error(`entry.png is ${info.size} bytes, over the 1 MiB limit`);
}

// Magic-byte check: a real JPEG starts FF D8, a real PNG starts 89 50 4E 47.
// Anything else is not the picture we meant to ship, so refuse it here.
// Note: the file is named entry.png either way — the bounty rules accept a
// whole PNG or a whole JPEG, so the magic bytes, not the extension, decide.
const head = readFileSync(sourcePath).subarray(0, 4);
const isJpeg = head[0] === 0xff && head[1] === 0xd8;
const isPng =
  head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
if (!isJpeg && !isPng) {
  throw new Error(
    `entry.png has unexpected magic bytes: ${[...head].map((b) => b.toString(16).padStart(2, "0")).join(" ")}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const destPath = join(outDir, "entry.png");
copyFileSync(sourcePath, destPath);

const delivered = statSync(destPath);
if (delivered.size !== info.size) {
  throw new Error(
    `copy mismatch: wrote ${delivered.size} bytes, expected ${info.size}`,
  );
}

console.log(`Delivered entry.png (${delivered.size} bytes) to ${destPath}`);
