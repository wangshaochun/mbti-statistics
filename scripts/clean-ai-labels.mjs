#!/usr/bin/env node
/**
 * Replace standalone AI addendum labels with neutral section labels.
 * Default is a dry run; pass --write to modify files.
 *
 * Usage:
 *   node scripts/clean-ai-labels.mjs
 *   node scripts/clean-ai-labels.mjs --write
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('src/content/blog');
const write = process.argv.includes('--write');

const replacements = {
  zh: '**补充：**',
  en: '**A few extra thoughts:**',
  es: '**Un apunte más:**',
  ko: '**조금 더 덧붙이면:**',
  ru: '**Ещё пара мыслей:**',
  ja: '**補足：**',
};

const bracketReplacements = {
  zh: '【补充】',
  en: '【A few extra thoughts】',
  es: '【Un apunte más】',
  ko: '【조금 더 덧붙이면】',
  ru: '【Ещё пара мыслей】',
  ja: '【補足】',
};

const metaWords = {
  ja: /回答|洞察|補足|解説|分析|提案|アドバイス|見解|考察|コメント|回答例|追加|理解|活用|説明|解釈|日本語/,
  en: /answer|insight|additional|supplementary|supplement|advice|perspective|analysis|commentary|take|note|suggested|explanation|understanding|response/i,
  es: /respuesta|perspectiva|análisis|analisis|comentario|nota|observación|observacion|explicación|explicacion|consejo|sugerencia|interpretación|interpretacion|complementaria|reflexi|aclarac|aportac|idea|propuesta/i,
  ko: /답변|인사이트|보충|분석|조언|설명|제안|관점|해석|추가|통찰|해설/,
  ru: /ответ|мнение|анализ|комментарий|дополн|поясн|совет|перспектив|взгляд|разбор|рекомендац|размышлен|наблюден/i,
  zh: /回答|洞察|补充|分析|建议|解读|说明|观点|看法|理解|应用|解说|解答/,
};

const hasAiToken = /\bAI\b|\bAI'?s\b|\bIA\b|【AI|AI(?:による|の|回答|洞察|補足|分析|提案|解説|アドバイス)|(?:^|[^A-Za-zА-Яа-яЁё])ИИ(?![A-Za-zА-Яа-яЁё])/i;

function languageOf(file) {
  const rel = path.relative(root, file).split(path.sep);
  return rel.length === 1 ? 'ja' : rel[0];
}

function isLabel(line, language) {
  const text = line.trim();
  if (text.length > 120) return false;
  if (!metaWords[language].test(text)) return false;
  if (!hasAiToken.test(text)) return false;
  return (
    /^\*\*[^*]+\*\*[：:]?$/.test(text) ||
    /^【[^】]+】$/.test(text) ||
    /^\[[^\]]+\]$/.test(text) ||
    /^[^。！？.!?]{1,100}[：:]$/.test(text)
  );
}

function cleanFile(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const frontmatter = raw.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n/);
  const head = frontmatter ? frontmatter[0] : '';
  const body = frontmatter ? raw.slice(head.length) : raw;
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const lines = body.split(/\r?\n/);
  const language = languageOf(file);
  let changed = 0;

  for (let i = 0; i < lines.length; i += 1) {
    if (!isLabel(lines[i], language)) continue;
    const original = lines[i].trim();
    const useBracket = original.startsWith('【');
    const next = useBracket
      ? bracketReplacements[language] || bracketReplacements.ja
      : replacements[language] || replacements.ja;
    if (lines[i] !== next) {
      lines[i] = next;
      changed += 1;
    }
  }

  if (!changed) return { file, language, changed: 0 };
  if (write) fs.writeFileSync(file, head + lines.join(eol), 'utf8');
  return { file, language, changed };
}

function walk(dir, results) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, results);
    else if (entry.name.endsWith('.md')) {
      const result = cleanFile(full);
      if (result.changed) results.push(result);
    }
  }
}

const results = [];
walk(root, results);

const byLanguage = {};
for (const result of results) {
  byLanguage[result.language] = (byLanguage[result.language] || 0) + 1;
}

console.log(write ? 'AI label cleanup applied.' : 'AI label cleanup dry run.');
console.log('files changed:', results.length);
console.log('by language:', byLanguage);
console.log('label lines:', results.reduce((sum, result) => sum + result.changed, 0));
if (!write) console.log('Run with --write to apply.');
