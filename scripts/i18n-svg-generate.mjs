#!/usr/bin/env node
/**
 * Generate localized blog SVG images from Japanese source SVGs and translated captions.
 * Run with: node scripts/i18n-svg-generate.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const sourceDir = path.join(root, 'public', 'images');
const translationsDir = path.join(root, 'scripts', 'svg-i18n', 'translations');
const locales = ['en', 'ko', 'es', 'zh', 'ru'];
const SVG_WIDTH = 1200;

function loadTranslations(locale) {
  const dir = path.join(translationsDir, locale);
  if (!fs.existsSync(dir)) {
    throw new Error(`Missing translations directory: ${dir}`);
  }
  const files = fs
    .readdirSync(dir)
    .filter((file) => /^batch-\d+\.json$/.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const map = {};
  for (const file of files) {
    const data = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    const translations = data.translations ?? data;
    for (const [source, target] of Object.entries(translations)) {
      if (typeof target !== 'string' || !target.trim()) {
        throw new Error(`Empty translation for "${source}" in ${locale}/${file}`);
      }
      map[source] = target;
    }
  }
  return map;
}

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function textWidthUnits(value) {
  let units = 0;
  for (const char of value) {
    const code = char.codePointAt(0) ?? 0;
    if (
      (code >= 0x3040 && code <= 0x30ff) ||
      (code >= 0x3400 && code <= 0x9fff) ||
      (code >= 0xac00 && code <= 0xd7af) ||
      (code >= 0xf900 && code <= 0xfaff)
    ) {
      units += 1;
    } else if (char === ' ') {
      units += 0.32;
    } else if (/[A-Z0-9]/.test(char)) {
      units += 0.68;
    } else {
      units += 0.55;
    }
  }
  return units;
}

function getAttribute(attrs, name) {
  const match = attrs.match(new RegExp(`${name}="([^"]*)"`));
  return match ? match[1] : null;
}

function setAttribute(attrs, name, value) {
  const regex = new RegExp(`\\s${name}="[^"]*"`);
  if (regex.test(attrs)) {
    return attrs.replace(regex, ` ${name}="${value}"`);
  }
  return `${attrs} ${name}="${value}"`;
}

function removeAttribute(attrs, name) {
  return attrs.replace(new RegExp(`\\s${name}="[^"]*"`, 'g'), '');
}

function fontSizeFromAttrs(attrs) {
  const attr = getAttribute(attrs, 'font-size');
  if (attr) return Number.parseFloat(attr);
  const style = getAttribute(attrs, 'style') ?? '';
  const styleMatch = style.match(/font-size:\s*([\d.]+)px?/);
  if (styleMatch) return Number.parseFloat(styleMatch[1]);
  return 16;
}

function withFontSize(attrs, size) {
  const rounded = Math.max(10, Math.round(size * 10) / 10);
  if (getAttribute(attrs, 'font-size')) {
    return setAttribute(attrs, 'font-size', String(rounded));
  }
  const style = getAttribute(attrs, 'style');
  if (style && /font-size:/.test(style)) {
    const nextStyle = style.replace(/font-size:\s*[\d.]+px?/, `font-size:${rounded}px`);
    return setAttribute(attrs, 'style', nextStyle);
  }
  return setAttribute(attrs, 'font-size', String(rounded));
}

function maxTextWidth(attrs) {
  const x = Number.parseFloat(getAttribute(attrs, 'x') ?? '0');
  const anchor = getAttribute(attrs, 'text-anchor') ?? 'start';
  if (anchor === 'middle') return Math.max(120, Math.min(x, SVG_WIDTH - x) * 2 - 80);
  if (anchor === 'end') return Math.max(120, x - 60);
  return Math.max(120, SVG_WIDTH - x - 60);
}

function replaceTextNodes(svg, translations, locale, file) {
  let missing = 0;
  const output = svg.replace(/<text\b([^>]*)>([\s\S]*?)<\/text>/g, (match, attrs, content) => {
    const source = content.trim();
    if (!source || /<[^>]+>/.test(source)) return match;
    if (!/[\u3040-\u30ff\u4e00-\u9fff]/.test(source)) return match;

    const translation = translations[source];
    if (!translation) {
      missing += 1;
      return match;
    }

    let nextAttrs = removeAttribute(removeAttribute(attrs, 'textLength'), 'lengthAdjust');
    const originalSize = fontSizeFromAttrs(attrs);
    const units = textWidthUnits(translation);
    const allowedWidth = maxTextWidth(attrs);
    let nextSize = originalSize;

    if (units * nextSize > allowedWidth) {
      const scale = Math.max(0.55, allowedWidth / (units * nextSize));
      nextSize = originalSize * scale;
      nextAttrs = withFontSize(nextAttrs, nextSize);
    }

    // Extremely long captions still get a hard width cap (slight horizontal compression).
    if (units * nextSize > allowedWidth) {
      nextAttrs = setAttribute(nextAttrs, 'textLength', String(Math.round(allowedWidth)));
      nextAttrs = setAttribute(nextAttrs, 'lengthAdjust', 'spacingAndGlyphs');
    }

    return `<text${nextAttrs}>${escapeXml(translation)}</text>`;
  });

  if (missing > 0) {
    console.warn(`  ! ${locale}/${file}: ${missing} untranslated text node(s)`);
  }
  return output;
}

const sourceFiles = fs
  .readdirSync(sourceDir)
  .filter((file) => /^blog-\d+\.svg$/.test(file))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

for (const locale of locales) {
  const translations = loadTranslations(locale);
  const targetDir = path.join(sourceDir, locale);
  fs.mkdirSync(targetDir, { recursive: true });

  let generated = 0;
  for (const file of sourceFiles) {
    const svg = fs.readFileSync(path.join(sourceDir, file), 'utf8');
    let localized = replaceTextNodes(svg, translations, locale, file);
    // Source comments may contain Japanese names; they are not needed in localized copies.
    localized = localized.replace(/<!--[\s\S]*?-->/g, '');
    // Normalize punctuation and avoid double-escaped ampersands from translation data.
    localized = localized.replace(/&amp;amp;/g, '&amp;');
    if (locale === 'zh') localized = localized.replace(/・/g, '·');
    fs.writeFileSync(path.join(targetDir, file), localized, 'utf8');
    generated += 1;
  }
  console.log(`${locale}: ${generated} SVG files -> public/images/${locale}/`);
}
