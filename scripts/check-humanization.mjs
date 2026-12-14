#!/usr/bin/env node
/**
 * Verify humanized blog posts against the committed version.
 *
 * Checks, per file:
 *  - YAML frontmatter unchanged
 *  - headings unchanged (Markdown and HTML, text + order)
 *  - list item counts unchanged (Markdown + HTML)
 *  - link targets unchanged (Markdown + HTML)
 *  - numbers and percentages preserved
 *  - no AI addendum labels, no tool-call artifacts
 *  - balanced ** markers
 *
 * Usage:
 *   node scripts/check-humanization.mjs src/content/blog/zh/813.md [...]
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs';

const files = process.argv.slice(2);
const ARTIFACTS = ['</' + 'think>', '<\uff5c' + 'DSML\uff5c', 'parameter name=', 'invoke name=', 'antml:'];
const AI_LABEL = /\bAI\b|\bAI'?s\b|\bIA\b|【AI|AI(?:による|の|回答|洞察|補足|分析|提案|解説|アドバイス)|(?:^|[^A-Za-zА-Яа-яЁё])ИИ(?![A-Za-zА-Яа-яЁё])/i;

const strip = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const frontmatter = (t) => (t.match(/^---\r?\n([\s\S]*?)\r?\n---/) || [, ''])[1];
const mdHeadings = (t) => [...t.matchAll(/^#{1,6}\s+.*$/gm)].map((m) => m[0].trim());
const htmlHeadings = (t) => [...t.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => strip(m[2]));
const mdItems = (t) => [...t.matchAll(/^\s*(?:[-*+]|\d+\.)\s+(.*)$/gm)].map((m) => strip(m[1]));
const htmlItems = (t) => [...t.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => strip(m[1]));
const links = (t) => [
  ...[...t.matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]),
  ...[...t.matchAll(/href=["']([^"']+)["']/gi)].map((m) => m[1]),
];
const normForNumbers = (t) => t
  .replace(/<\/?h[1-6][^>]*>/gi, ' ')
  .replace(/(?:^|[\s>])h[1-6]>/gi, ' ');
const numbers = (t) => [...normForNumbers(t).matchAll(/\d+(?:[.,]\d+)?\s*%?/g)].map((m) => m[0].replace(/\s+/g, ''));
const eq = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);

// Tag repairs in the source HTML (e.g. an unclosed <pre> or a missing "<")
// change how headings parse. Accept only cases where nothing was rewritten:
// either the extra old "heading" is a blob that starts with a new heading and
// whose remainder still exists in the new text, or the extra new heading text
// appears verbatim in the old raw text (it was there, just not parsed as a tag).
function headingsMatch(hOld, hNew, oldText, newText) {
  if (eq(hOld, hNew)) return true;
  const o = [...hOld];
  const n = [...hNew];
  if (o.length === n.length) {
    for (let i = 0; i < o.length; i += 1) {
      if (o[i] === n[i] || !o[i] || !n[i]) continue;
      // Same unclosed-tag blob at the same position: the real heading title
      // is the common prefix, the rest is body prose that may have been edited.
      if (o[i].length > 120 && n[i].length > 120 && o[i].slice(0, 20) === n[i].slice(0, 20)) {
        o[i] = n[i];
      }
    }
  }
  const ns = strip(newText);
  for (const h of [...o]) {
    const i = n.indexOf(h);
    if (i >= 0) { n.splice(i, 1); o.splice(o.indexOf(h), 1); }
  }
  const blobOk = (h) => {
    if (ns.includes(strip(h))) return true;
    const x = n.find((cand) => cand && h.startsWith(cand));
    if (!x) return false;
    const rem = strip(h.slice(x.length));
    return rem.length >= 30 && ns.includes(rem.slice(0, 30));
  };
  for (const h of [...o]) {
    if (!blobOk(h)) continue;
    const x = n.find((cand) => cand && h.startsWith(cand));
    if (x) n.splice(n.indexOf(x), 1);
    o.splice(o.indexOf(h), 1);
  }
  for (const h of [...n]) {
    if (h && oldText.includes(h)) n.splice(n.indexOf(h), 1);
  }
  return o.length === 0 && n.length === 0;
}

function headText(rel) {
  return execSync(`git show HEAD:${rel}`, { maxBuffer: 32 * 1024 * 1024 }).toString('utf8');
}

let problems = 0;
for (const rel of files) {
  const oldText = headText(rel);
  const newText = fs.readFileSync(rel, 'utf8');
  const notes = [];

  if (frontmatter(oldText) !== frontmatter(newText)) notes.push('FRONTMATTER CHANGED');
  const hOld = [...mdHeadings(oldText), ...htmlHeadings(oldText)];
  const hNew = [...mdHeadings(newText), ...htmlHeadings(newText)];
  if (!headingsMatch(hOld, hNew, oldText, newText)) notes.push(`HEADINGS ${hOld.length}->${hNew.length}`);
  const iOld = mdItems(oldText).length + htmlItems(oldText).length;
  const iNew = mdItems(newText).length + htmlItems(newText).length;
  if (iOld !== iNew) notes.push(`LIST ITEMS ${iOld}->${iNew}`);
  if (!eq(links(oldText), links(newText))) notes.push('LINKS CHANGED');
  const a = numbers(oldText);
  const b = numbers(newText);
  const count = {};
  for (const n of a) count[n] = (count[n] || 0) + 1;
  const missing = [...new Set(a)].filter((n) => (b.filter((x) => x === n).length || 0) < a.filter((x) => x === n).length);
  if (missing.length) notes.push(`NUMBERS MISSING: ${missing.join(', ')}`);
  if (ARTIFACTS.some((m) => newText.includes(m))) notes.push('TOOL ARTIFACTS');
  if (newText.split(/\r?\n/).some((line) => line.trim().length <= 120 && AI_LABEL.test(line) && (/^\*\*[^*]+\*\*[：:]?$/.test(line.trim()) || /^【[^】]+】$/.test(line.trim()) || /^[^。！？.!?]{1,100}[：:]$/.test(line.trim())))) {
    notes.push('AI LABEL REMAINS');
  }
  if ((newText.match(/\*\*/g) || []).length % 2 !== 0) notes.push('UNBALANCED **');

  const ok = notes.length === 0;
  if (!ok) problems += 1;
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${rel}`);
  for (const note of notes) console.log(`     - ${note}`);
}

console.log(files.length ? `\n${files.length - problems}/${files.length} files clean` : 'No files given.');
process.exitCode = problems ? 1 : 0;
