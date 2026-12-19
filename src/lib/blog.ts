import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { defaultLocale, locales, type Locale } from '../i18n/config';

export interface BlogPostMeta {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  publishDate: string; // ISO date string
  updatedDate?: string; // ISO date string, optional
  tags: string[];
  readTime: number;
  image?: string;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}

const BLOG_ROOT = path.join(process.cwd(), 'src', 'content', 'blog');

function blogDir(locale: Locale = defaultLocale): string {
  return locale === defaultLocale ? BLOG_ROOT : path.join(BLOG_ROOT, locale);
}

function listMarkdownFiles(locale: Locale): string[] {
  const dir = blogDir(locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.md'))
    .map((entry) => entry.name);
}

function normalizeIdFromFilename(filename: string) {
  return filename.replace(/\.md$/i, '');
}

function localizeImage(image: string | undefined, locale: Locale): string | undefined {
  if (!image?.startsWith('/images/')) return image;
  const exists = (candidate: string) => fs.existsSync(path.join(process.cwd(), 'public', candidate.slice(1)));
  if (locale !== defaultLocale) {
    const localized = image.replace('/images/', `/images/${locale}/`);
    if (exists(localized)) return localized;
  }
  return exists(image) ? image : undefined;
}

function localizeMeta(meta: BlogPostMeta, locale: Locale): BlogPostMeta {
  const { image, ...rest } = meta;
  const localizedImage = localizeImage(image, locale);
  return localizedImage ? { ...rest, image: localizedImage } : rest;
}

function parseFrontmatter(data: unknown, fallbackId: string): BlogPostMeta {
  if (!data || typeof data !== 'object') {
    throw new Error(`Invalid frontmatter for blog ${fallbackId}`);
  }

  const fm = data as Record<string, unknown>;

  const id = typeof fm.id === 'string' ? fm.id : fallbackId;
  const title = typeof fm.title === 'string' ? fm.title : '';
  // Excerpts are plain text in both cards and metadata, unlike the Markdown body.
  const excerpt = typeof fm.excerpt === 'string'
    ? fm.excerpt.replace(/\s+(?:\*\s+)+/g, ' ').replace(/\*{2,}|#{2,6}(?=\s)/g, '').replace(/\s+/g, ' ').trim()
    : '';
  const author = typeof fm.author === 'string' ? fm.author : '';
  const publishDate = typeof fm.publishDate === 'string' ? fm.publishDate : '';
  const updatedDate = typeof fm.updatedDate === 'string' ? fm.updatedDate : undefined;
  const readTime = typeof fm.readTime === 'number' ? fm.readTime : Number(fm.readTime);
  const image = typeof fm.image === 'string' ? fm.image : undefined;

  const tagsRaw = fm.tags;
  const tags = Array.isArray(tagsRaw)
    ? tagsRaw.filter((t): t is string => typeof t === 'string')
    : [];

  if (!id || !title || !excerpt || !author || !publishDate || !Number.isFinite(readTime)) {
    throw new Error(`Missing required frontmatter fields for blog ${fallbackId}`);
  }

  const base: BlogPostMeta = { id, title, excerpt, author, publishDate, tags, readTime };
  const withUpdated: BlogPostMeta = updatedDate ? { ...base, updatedDate } : base;
  return image ? { ...withUpdated, image } : withUpdated;
}

export function getAllBlogIds(locale: Locale = defaultLocale): string[] {
  return listMarkdownFiles(locale)
    .map((f) => normalizeIdFromFilename(f))
    .filter(Boolean);
}

export function getAllBlogMetas(locale: Locale = defaultLocale): BlogPostMeta[] {
  const dir = blogDir(locale);
  const files = listMarkdownFiles(locale);

  const metas = files.map((filename) => {
    const id = normalizeIdFromFilename(filename);
    const fullPath = path.join(dir, filename);
    const raw = fs.readFileSync(fullPath, 'utf8');
    const parsed = matter(raw);
    return localizeMeta(parseFrontmatter(parsed.data, id), locale);
  });

  return metas.sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());
}

export function getBlogById(id: string, locale: Locale = defaultLocale): BlogPost {
  const fullPath = path.join(blogDir(locale), `${id}.md`);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Blog post not found: ${locale}/${id}`);
  }
  const raw = fs.readFileSync(fullPath, 'utf8');
  const parsed = matter(raw);
  const meta = localizeMeta(parseFrontmatter(parsed.data, id), locale);

  return {
    ...meta,
    content: parsed.content,
  };
}

export function getPopularTags(locale: Locale = defaultLocale, limit = 18): string[] {
  const metas = getAllBlogMetas(locale);
  const counts = new Map<string, number>();

  for (const post of metas) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], locale))
    .slice(0, limit)
    .map(([tag]) => tag);
}

/** Which locales have a translation of this post. Used for hreflang and language switching. */
export function getBlogAvailableLocales(id: string): Locale[] {
  return locales.filter((locale) => fs.existsSync(path.join(blogDir(locale), `${id}.md`)));
}

export function hasBlogPost(id: string, locale: Locale = defaultLocale): boolean {
  return fs.existsSync(path.join(blogDir(locale), `${id}.md`));
}
