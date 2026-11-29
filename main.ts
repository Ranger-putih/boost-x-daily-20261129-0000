// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
//
// The entry is the posts themselves: four posts of our own on X, each a direct
// reply to a different one of make.fun's pool posts on x.com/makefunai, with
// make.fun (or @makefunai) and our play code in each post's own words.
// This program only hands their addresses to the house: it copies POSTS.json
// from the repository root to /output/POSTS.json, byte for byte, so the gate
// reads exactly the list this repository holds. No network, no clock, no
// randomness — two runs write identical bytes.
//
// Local run (from the repository root):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const postsPath = join(botDir, 'POSTS.json');
let postsBytes: Buffer;
try {
  postsBytes = readFileSync(postsPath);
} catch (err) {
  console.error(`POSTS.json could not be read from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}

const parsed: unknown = JSON.parse(postsBytes.toString('utf8'));
if (typeof parsed !== 'object' || parsed === null || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be an object with a "posts" array');
  process.exit(1);
}
const postList = (parsed as { posts: unknown[] }).posts;
if (postList.length === 0 || postList.length > 4 || postList.some((p) => typeof p !== 'string')) {
  console.error('POSTS.json must list 1 to 4 post addresses as strings');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), postsBytes);
