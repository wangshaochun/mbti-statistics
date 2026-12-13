#!/usr/bin/env node
/**
 * Localization coverage overview.
 * Run with: npm run i18n:status
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const locales = ['ja', 'en', 'ko', 'es', 'zh', 'ru'];
const targetLocales = locales.filter((locale) => locale !== 'ja');
const dataFiles = [
  'types',
  'careers',
  'comparisons',
  'compatibility_pairs',
  'careerCatalog',
  'statistics',
  'characters',
  'diagnostics',
  'faqs',
];

function countMarkdown(dir) {
  if (!fs.existsSync(dir)) return 0;
  return fs.readdirSync(dir).filter((file) => file.endsWith('.md')).length;
}

function countJapaneseKana(file) {
  if (!fs.existsSync(file)) return 0;
  const text = fs.readFileSync(file, 'utf8');
  return (text.match(/[\u3040-\u30ff]/g) || []).length;
}

function messageKeys(locale) {
  const file = path.join(root, 'src', 'i18n', 'messages', `${locale}.ts`);
  const text = fs.readFileSync(file, 'utf8');
  return new Set([...text.matchAll(/^ {2}'([^']+)':/gm)].map((match) => match[1]));
}

console.log('\nUI message keys');
const jaKeys = messageKeys('ja');
console.log(`  ja: ${jaKeys.size}`);
for (const locale of targetLocales) {
  const keys = messageKeys(locale);
  const missing = [...jaKeys].filter((key) => !keys.has(key));
  console.log(`  ${locale}: ${keys.size} (missing: ${missing.length})`);
}

console.log('\nData overrides (kana remaining)');
for (const locale of targetLocales) {
  const cells = dataFiles.map((name) => {
    const file = path.join(root, 'src', 'data', 'locales', `${name}.${locale}.ts`);
    const exists = fs.existsSync(file);
    const kana = countJapaneseKana(file);
    return `${exists ? name : 'MISSING ' + name}${kana ? `(${kana})` : ''}`;
  });
  console.log(`  ${locale}: ${cells.join(', ')}`);
}

console.log('\nBlog posts');
const jaBlogDir = path.join(root, 'src', 'content', 'blog');
const jaBlogIds = new Set(
  fs.readdirSync(jaBlogDir).filter((file) => file.endsWith('.md')).map((file) => file.replace(/\.md$/, ''))
);
for (const locale of locales) {
  const dir = path.join(root, 'src', 'content', 'blog', locale === 'ja' ? '' : locale);
  const count = countMarkdown(dir);
  const missing = locale === 'ja' || !fs.existsSync(dir)
    ? 0
    : [...jaBlogIds].filter(
        (id) => !fs.existsSync(path.join(dir, `${id}.md`))
      ).length;
  console.log(`  ${locale}: ${count}${missing ? ` (missing ${missing} of ja)` : ''}`);
}

console.log('\nBlog SVG images');
for (const locale of locales) {
  const dir = path.join(root, 'public', 'images', locale === 'ja' ? '' : locale);
  const count = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((file) => /^blog-\d+\.svg$/.test(file)).length
    : 0;
  console.log(`  ${locale}: ${count}`);
}

console.log('\nQuestion banks');
for (const locale of targetLocales) {
  const bank = locale === 'zh' ? 'cn' : locale;
  const available = ['93', '145', '200'].filter((version) =>
    fs.existsSync(path.join(root, 'public', 'question', `${version}_${bank}.json`))
  );
  console.log(`  ${locale} (${bank}): ${available.length ? available.join(', ') : 'none'}`);
}
