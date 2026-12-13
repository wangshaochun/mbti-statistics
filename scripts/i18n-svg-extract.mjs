#!/usr/bin/env node
/**
 * Extract Japanese text nodes from blog SVGs and split them into translation batches.
 * Run with: node scripts/i18n-svg-extract.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const imageDir = path.join(root, 'public', 'images');
const outDir = path.join(root, 'scripts', 'svg-i18n');
const batchDir = path.join(outDir, 'batches');

const files = fs
  .readdirSync(imageDir)
  .filter((file) => /^blog-\d+\.svg$/.test(file))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

const strings = new Set();
const perFile = new Map();

for (const file of files) {
  const raw = fs.readFileSync(path.join(imageDir, file), 'utf8');
  const matches = [...raw.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)];
  const fileStrings = [];
  for (const match of matches) {
    const text = match[1].trim();
    if (!text || /<[^>]+>/.test(text)) continue;
    if (!/[\u3040-\u30ff\u4e00-\u9fff]/.test(text)) continue;
    strings.add(text);
    fileStrings.push(text);
  }
  perFile.set(file, fileStrings);
}

const all = [...strings];
const BATCH_SIZE = 260;
const batches = [];
for (let index = 0; index < all.length; index += BATCH_SIZE) {
  batches.push(all.slice(index, index + BATCH_SIZE));
}

fs.mkdirSync(batchDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, 'strings.json'),
  JSON.stringify({ count: all.length, strings: all }, null, 2) + '\n',
  'utf8'
);
fs.writeFileSync(
  path.join(outDir, 'files.json'),
  JSON.stringify(
    { fileCount: files.length, files: Object.fromEntries(perFile) },
    null,
    2
  ) + '\n',
  'utf8'
);

batches.forEach((batch, index) => {
  const file = path.join(batchDir, `batch-${index + 1}.json`);
  fs.writeFileSync(file, JSON.stringify({ strings: batch }, null, 2) + '\n', 'utf8');
});

console.log(`SVG files: ${files.length}`);
console.log(`Unique Japanese strings: ${all.length}`);
console.log(`Batches: ${batches.length} (${BATCH_SIZE} strings each)`);
console.log(`Output: ${outDir}`);
