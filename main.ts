// Boost-X daily entry for make.fun (Node 22, standard library only).
// The entry itself is four public quote posts on X from @skuymzed, each tied to a
// different recent @makefunai post, with the source posts liked from that account.
// This program only hands the house the post addresses: it copies POSTS.json from
// the repository root into the output directory and exits 0.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Posts and likes stay public until the results are out, per the bounty rules.
mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
console.log('POSTS.json handed in: four quote boosts for make.fun');
